#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
把「原始题库/<科目>/*.docx」解析成「banks/<科目>.js」。

用法:
    python tools/build_banks.py                # 解析全部
    python tools/build_banks.py --only web     # 只解析某个科目(目录名包含 web)

题库 JS 采用浏览器全局注册的方式，本地双击 index.html 也能直接读取，
不依赖 fetch / 本地服务器。

题目字段（紧凑格式，便于手工维护）:
    single  单选题  { q, o: [选项...], a: "B" }
    multi   多选题  { q, o: [选项...], a: "ABC" }
    judge   判断题  { q, a: true }
    blank   填空题  { q, a: [["答案1", "备选1"], ["答案2"]] }
    short   简答题  { q, a: "参考答案（可用 ``` 包裹代码）" }
"""

import hashlib
import json
import os
import re
import sys
from xml.sax.saxutils import escape as xml_escape

try:
    import docx
    from docx.table import Table
    from docx.text.paragraph import Paragraph
except ImportError:
    sys.exit("缺少 python-docx：pip install python-docx")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(os.path.dirname(ROOT), "原始题库")
OUT_DIR = os.path.join(ROOT, "banks")
IMG_DIR = os.path.join(ROOT, "images")
IMG_EXT_RE = re.compile(r"^[a-z0-9]+-[0-9a-f]{10}\.(png|jpe?g|gif|webp|svg|bmp)$")

SECTION_RE = re.compile(r"^\s*[一二三四五六七八九十]+\s*[、.．]\s*(.+?)\s*$")
Q_RE = re.compile(r"^\s*(\d{1,3})\s*[、.．]\s*(.*)$")
OPT_RE = re.compile(r"^\s*([A-H])\s*[、.．]\s*(.*)$")
ANS_RE = re.compile(r"^\s*【\s*答\s*案\s*】\s*(.*)$")
REF_RE = re.compile(r"^\s*【\s*参考答案\s*】\s*(.*)$")
EXPL_RE = re.compile(r"^\s*【\s*解\s*析\s*】\s*(.*)$")
BLANK_RE = re.compile(r"_{2,}|＿{2,}")

TYPE_RULES = [
    ("单选", "single"),
    ("多选", "multi"),
    ("判断", "judge"),
    ("填空", "blank"),
    ("简答", "short"),
    ("问答", "short"),
    ("编程", "short"),
    ("代码", "short"),
    ("读程序", "short"),
]


def type_of(title):
    for key, value in TYPE_RULES:
        if key in title:
            return value
    return "short"


# 这些题型按简答题方式作答（type=short），但单独成库，不与简答题合并。
SPECIAL_SECTIONS = [
    ("程序分析", "analysis"),
    ("程序设计", "design"),
    ("名词解释", "term"),
    ("综合应用", "application"),
]


def section_of(title):
    """题库身份：决定合并到哪个 bank。普通题型用答案类型，特例题型单独成库。"""
    for keyword, key in SPECIAL_SECTIONS:
        if keyword in title:
            return key
    return type_of(title)


def _numbering_info(document):
    """读取 numbering.xml：numId -> (numFmt, lvlText, start)。"""
    info = {}
    try:
        numbering = document.part.numbering_part.element
    except Exception:
        return info
    val_attr = W_NS + "val"
    abstracts = {}
    for an in numbering.findall(W_NS + "abstractNum"):
        aid = an.get(W_NS + "abstractNumId")
        lvl = an.find(W_NS + "lvl")
        if aid is None or lvl is None:
            continue
        fmt = lvl.find(W_NS + "numFmt")
        text = lvl.find(W_NS + "lvlText")
        start = lvl.find(W_NS + "start")
        start_val = start.get(val_attr) if start is not None else None
        abstracts[aid] = (
            fmt.get(val_attr) if fmt is not None else "decimal",
            text.get(val_attr) if text is not None else "%1.",
            int(start_val) if start_val and start_val.isdigit() else 1,
        )
    for num in numbering.findall(W_NS + "num"):
        nid = num.get(W_NS + "numId")
        ref = num.find(W_NS + "abstractNumId")
        if nid is not None and ref is not None and ref.get(val_attr) in abstracts:
            info[nid] = abstracts[ref.get(val_attr)]
    return info


def iter_blocks(document, image_sink=None):
    """逐个产出正文块。indented 表示段落是否有左缩进（答案区里的编号行都缩进，
    题干顶格，用来区分「参考答案里的 1. 2. 编号」和真正的下一题题号）。"""
    numbers = _numbering_info(document)
    list_counters = {}
    for child in document.element.body.iterchildren():
        if child.tag.endswith("}p"):
            paragraph = Paragraph(child, document)
            text = rich_paragraph_text(child, image_sink)
            numpr = child.find(".//" + W_NS + "numPr")
            if numpr is not None:
                numid_el = numpr.find(W_NS + "numId")
                ilvl_el = numpr.find(W_NS + "ilvl")
                if numid_el is not None:
                    nid = numid_el.get(W_NS + "val")
                    lvl = ilvl_el.get(W_NS + "val") if ilvl_el is not None else "0"
                    fmt, lvl_text, start = numbers.get(nid, ("decimal", "%1.", 1))
                    key = (nid, lvl)
                    value = list_counters.get(key, start - 1) + 1
                    list_counters[key] = value
                    if fmt == "bullet":
                        prefix = "• "
                    elif fmt == "decimal":
                        prefix = lvl_text.replace("%1", str(value)) + " "
                    else:
                        prefix = ""
                    text = prefix + text
            yield "p", text, bool(paragraph.paragraph_format.left_indent)
        elif child.tag.endswith("}tbl"):
            table = Table(child, document)
            cells = []
            for row in table.rows:
                cells.append("\t".join(c.text for c in row.cells))
            yield "code", "\n".join(cells), False


M_NS = "{http://schemas.openxmlformats.org/officeDocument/2006/math}"
W_NS = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
R_NS = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
MATHML_OPEN = '<math xmlns="http://www.w3.org/1998/Math/MathML"'


def _local(tag):
    return tag.rsplit("}", 1)[-1] if isinstance(tag, str) else ""


def _drawing_rid(node):
    """从 w:drawing / w:pict 里取图片的关系 id（DrawingML 的 a:blip 或 VML 的 v:imagedata）。"""
    for el in node.iter():
        tag = _local(el.tag)
        if tag == "blip":
            rid = el.get(R_NS + "embed") or el.get(R_NS + "link")
            if rid:
                return rid
        elif tag == "imagedata":
            rid = el.get(R_NS + "id")
            if rid:
                return rid
    return None


def _image_token(node, image_sink):
    """图片节点转成正文里的图片标记，如 ![](images/ml-0123456789.png)。"""
    if not image_sink:
        return ""
    rid = _drawing_rid(node)
    if not rid:
        return ""
    src = image_sink(rid)
    return "\n![](%s)\n" % src if src else ""


def _prop(parent, name, default=None):
    """读取 OMML *Pr 下 <m:name m:val="..."/> 的值。"""
    if parent is None:
        return default
    node = parent.find(M_NS + name)
    if node is None:
        return default
    value = node.get(M_NS + "val")
    return default if value is None else value


def _cjk(ch):
    return "\u2e80" <= ch <= "\u9fff" or "\uf900" <= ch <= "\ufaff"


def _omml_run(el):
    """把一段公式文字（m:r）按字符类型转成 MathML 原子，保留斜体/正体语义。"""
    text = "".join(t.text or "" for t in el.findall(M_NS + "t"))
    if not text:
        return ""
    rpr = el.find(M_NS + "rPr")
    normal = rpr is not None and rpr.find(M_NS + "nor") is not None
    sty = _prop(rpr, "sty", "")

    out = []
    i = 0
    n = len(text)
    while i < n:
        ch = text[i]
        if ch.isspace():
            j = i
            while j < n and text[j].isspace():
                j += 1
            out.append('<mspace width="%gem"/>' % (0.25 * min(j - i, 4)))
            i = j
            continue

        if _cjk(ch):
            j = i
            while j < n and _cjk(text[j]):
                j += 1
            out.append("<mtext>%s</mtext>" % xml_escape(text[i:j]))
            i = j
            continue

        # 普通文字（m:nor）：整词保持正体，如 Ent、argmax、s.t.
        if normal:
            j = i
            while j < n and not text[j].isspace() and not _cjk(text[j]):
                j += 1
            word = text[i:j]
            if word.isalpha():
                out.append('<mi mathvariant="normal">%s</mi>' % xml_escape(word))
            else:
                out.append("<mtext>%s</mtext>" % xml_escape(word))
            i = j
            continue

        # 数字（含小数点，如 0.998）
        if ch.isdigit():
            j = i
            while j < n and (text[j].isdigit() or (text[j] == "." and j + 1 < n and text[j + 1].isdigit())):
                j += 1
            variant = ' mathvariant="bold"' if sty == "b" else ""
            out.append("<mn%s>%s</mn>" % (variant, xml_escape(text[i:j])))
            i = j
            continue

        # 拉丁 / 希腊字母
        if ch.isalpha() and ord(ch) < 0x2e80:
            j = i
            while j < n and text[j].isalpha() and ord(text[j]) < 0x2e80:
                j += 1
            word = text[i:j]
            if sty == "p":
                out.append('<mi mathvariant="normal">%s</mi>' % xml_escape(word))
            elif sty in ("b", "bi"):
                variant = "bold" if sty == "b" else "bold-italic"
                out.append('<mi mathvariant="%s">%s</mi>' % (variant, xml_escape(word)))
            else:
                # 默认数学斜体：逐字母拆开，避免多字母被当成函数名排成正体
                out.extend("<mi>%s</mi>" % xml_escape(c) for c in word)
            i = j
            continue

        # 运算符 / 标点；括号与竖线不参与纵向拉伸，否则会被同行 ∑/∏ 或分式撑大，
        # 且上下标内的同款符号与同行符号高度不一致（如 ‖w‖² 两侧竖线一长一短）。
        op = {"-": "\u2212"}.get(ch, ch)
        attr = ' stretchy="false"' if ch in "()[]{}|‖" else ""
        out.append("<mo%s>%s</mo>" % (attr, xml_escape(op)))
        i += 1

    return "".join(out)


def _omml_children(el, name=None):
    if name is not None:
        child = el.find(M_NS + name)
        if child is None:
            return ""
        return "".join(_omml_node(c) for c in child if not _local(c.tag).endswith("Pr"))
    return "".join(_omml_node(c) for c in el if not _local(c.tag).endswith("Pr"))


def _omml_node(el):
    """递归把 OMML 元素转成 MathML 片段（覆盖本题库用到的公式结构）。"""
    tag = _local(el.tag)

    if tag in ("oMath", "e", "num", "den", "sub", "sup", "lim", "fName"):
        return _omml_children(el)
    if tag == "r":
        return _omml_run(el)

    if tag == "f":
        return "<mfrac><mrow>%s</mrow><mrow>%s</mrow></mfrac>" % (
            _omml_children(el, "num"), _omml_children(el, "den"))
    if tag == "sSup":
        return "<msup><mrow>%s</mrow><mrow>%s</mrow></msup>" % (
            _omml_children(el, "e"), _omml_children(el, "sup"))
    if tag == "sSub":
        return "<msub><mrow>%s</mrow><mrow>%s</mrow></msub>" % (
            _omml_children(el, "e"), _omml_children(el, "sub"))
    if tag == "sSubSup":
        return "<msubsup><mrow>%s</mrow><mrow>%s</mrow><mrow>%s</mrow></msubsup>" % (
            _omml_children(el, "e"), _omml_children(el, "sub"), _omml_children(el, "sup"))
    if tag == "d":
        pr = el.find(M_NS + "dPr")
        beg = _prop(pr, "begChr", "(")
        end = _prop(pr, "endChr", ")")
        sep = _prop(pr, "sepChr", "|")
        inner = ('<mo separator="true">%s</mo>' % xml_escape(sep)).join(
            "<mrow>%s</mrow>" % "".join(_omml_node(c) for c in part if not _local(c.tag).endswith("Pr"))
            for part in el.findall(M_NS + "e")
        )
        # 只有内部含分式/上下限这类高元素时才让括号拉伸；普通括号保持常规字号
        stretch = "true" if any(t in inner for t in ("<mfrac>", "<munderover>", "<munder>")) else "false"
        left = '<mo stretchy="%s" fence="true" form="prefix">%s</mo>' % (stretch, xml_escape(beg)) if beg else ""
        right = '<mo stretchy="%s" fence="true" form="postfix">%s</mo>' % (stretch, xml_escape(end)) if end else ""
        return "<mrow>%s%s%s</mrow>" % (left, inner, right)
    if tag == "nary":
        pr = el.find(M_NS + "naryPr")
        op_chr = _prop(pr, "chr", "∫")
        loc = _prop(pr, "limLoc", "undOvr")
        sub_el = el.find(M_NS + "sub")
        sup_el = el.find(M_NS + "sup")
        sub_html = "".join(_omml_node(c) for c in sub_el if not _local(c.tag).endswith("Pr")) if sub_el is not None else ""
        sup_html = "".join(_omml_node(c) for c in sup_el if not _local(c.tag).endswith("Pr")) if sup_el is not None else ""
        op = '<mo largeop="true">%s</mo>' % xml_escape(op_chr)
        under = loc == "undOvr"
        if sub_html and sup_html:
            wrap = "munderover" if under else "msubsup"
            op = "<%s>%s<mrow>%s</mrow><mrow>%s</mrow></%s>" % (wrap, op, sub_html, sup_html, wrap)
        elif sub_html:
            wrap = "munder" if under else "msub"
            op = "<%s>%s<mrow>%s</mrow></%s>" % (wrap, op, sub_html, wrap)
        elif sup_html:
            wrap = "mover" if under else "msup"
            op = "<%s>%s<mrow>%s</mrow></%s>" % (wrap, op, sup_html, wrap)
        return "<mrow>%s<mrow>%s</mrow></mrow>" % (op, _omml_children(el, "e"))
    if tag == "limLow":
        return "<munder><mrow>%s</mrow><mrow>%s</mrow></munder>" % (
            _omml_children(el, "e"), _omml_children(el, "lim"))
    if tag == "limUpp":
        return "<mover><mrow>%s</mrow><mrow>%s</mrow></mover>" % (
            _omml_children(el, "e"), _omml_children(el, "lim"))
    if tag == "acc":
        pr = el.find(M_NS + "accPr")
        accent = _prop(pr, "chr", "\u02c6")
        return '<mover accent="true"><mrow>%s</mrow><mo>%s</mo></mover>' % (
            _omml_children(el, "e"), xml_escape(accent))

    return "".join(_omml_node(c) for c in el if not _local(c.tag).endswith("Pr"))


def omml_mathml(el, display):
    body = _omml_children(el)
    attr = ' display="block"' if display else ""
    return "%s%s>%s</math>" % (MATHML_OPEN, attr, body)


def rich_paragraph_text(p_el, image_sink=None):
    """按文档顺序拼出段落：普通文字 + 内联/独立公式（MathML）+ 图片标记。"""
    parts = []

    def walk(node):
        for child in node:
            tag = _local(child.tag)
            if tag == "r":
                for part in child:
                    ptag = _local(part.tag)
                    if ptag == "t":
                        if part.text:
                            parts.append(part.text)
                    elif ptag == "br":
                        parts.append("\n")
                    elif ptag == "tab":
                        parts.append("\t")
                    elif ptag in ("drawing", "pict"):
                        parts.append(_image_token(part, image_sink))
            elif tag == "oMathPara":
                maths = child.findall(M_NS + "oMath")
                if maths:
                    parts.append("\n")
                    for math in maths:
                        parts.append(omml_mathml(math, True))
                    parts.append("\n")
            elif tag == "oMath":
                parts.append(omml_mathml(child, False))
            elif tag in ("pPr", "rPr", "bookmarkStart", "bookmarkEnd", "proofErr",
                         "commentRangeStart", "commentRangeEnd"):
                continue
            elif tag == "tbl":
                continue
            elif tag in ("drawing", "pict"):
                parts.append(_image_token(child, image_sink))
            else:
                walk(child)

    walk(p_el)
    return "".join(parts)


def clean(text):
    return re.sub(r"[ \t\u3000]+", " ", text.replace("\u00a0", " ")).strip()


def keep_code(text):
    """代码块保留缩进，只清理行尾空白与首尾空行。"""
    lines = [line.replace("\u00a0", " ").rstrip() for line in text.split("\n")]
    while lines and not lines[0].strip():
        lines.pop(0)
    while lines and not lines[-1].strip():
        lines.pop()
    return "\n".join(lines)


def split_alternatives(value):
    value = value.strip()
    out = []

    def push(item):
        item = item.strip()
        if item and item not in out:
            out.append(item)

    push(value)
    match = re.match(r"^(.*?)[（(]([^）)]*)[）)](.*)$", value)
    if match:
        base = (match.group(1) + match.group(3)).strip()
        push(base)
        push(match.group(2))
    for piece in re.split(r"\s*[/|]\s*", value):
        push(piece)
    return [item for item in out if item]


def normalize_judge(answer):
    letters = re.findall(r"[A-H]", answer.upper())
    if letters:
        return letters[0] == "A"
    if "对" in answer or "正确" in answer or "是" in answer:
        return True
    if "错" in answer or "错误" in answer or "否" in answer:
        return False
    return True


def finalize(group, raw, warnings, where):
    """把中间结构转成紧凑题库字段。"""
    stem = "\n".join(raw["stem"]).strip()
    if not stem:
        warnings.append(f"{where}: 题目正文为空，已跳过")
        return None

    kind = group["type"]
    answer = (raw["answer"] or "").strip()
    item = {"q": stem}

    if kind == "single":
        letters = re.findall(r"[A-H]", answer.upper())
        if not letters:
            warnings.append(f"{where}: 单选题缺少答案 {answer!r}")
            return None
        index = ord(letters[0]) - 65
        if index >= len(raw["options"]):
            warnings.append(f"{where}: 单选题答案 {letters[0]} 超出选项范围")
            return None
        item["o"] = raw["options"]
        item["a"] = letters[0]

    elif kind == "multi":
        letters = re.findall(r"[A-H]", answer.upper())
        if not letters:
            warnings.append(f"{where}: 多选题缺少答案 {answer!r}")
            return None
        item["o"] = raw["options"]
        item["a"] = "".join(sorted(set(letters)))

    elif kind == "judge":
        item["a"] = normalize_judge(answer)

    elif kind == "blank":
        blanks = len(BLANK_RE.findall(stem))
        blanks = max(blanks, 1)
        parts = [p for p in re.split(r"\s*[、；;]\s*", answer) if p.strip()]
        if not parts:
            warnings.append(f"{where}: 填空题缺少答案")
            return None
        if len(parts) != blanks:
            if blanks == 1:
                parts = ["、".join(parts)]
            elif len(parts) < blanks:
                warnings.append(f"{where}: 填空 {blanks} 空，答案只有 {len(parts)} 段，已补齐")
                parts += [""] * (blanks - len(parts))
            else:
                warnings.append(f"{where}: 填空 {blanks} 空，答案有 {len(parts)} 段，已合并多余部分")
                parts = parts[: blanks - 1] + ["、".join(parts[blanks - 1:])]
        item["a"] = [split_alternatives(p) for p in parts]

    else:  # short
        lines = []
        for kind_, text in raw["ref"]:
            if kind_ == "code":
                lines.append("```\n" + text.strip("\n") + "\n```")
            else:
                lines.append(text.strip())
        item["a"] = "\n".join(line for line in lines if line).strip()
        if not item["a"]:
            warnings.append(f"{where}: 简答题没有参考答案")
            item["a"] = "（原题未提供参考答案）"

    explanation = "\n".join(part for part in raw.get("explain", []) if part).strip()
    if explanation:
        item["e"] = explanation

    return item


def save_image_part(document, rid, prefix, image_dir, used, warnings):
    """把 docx 里的图片导出到网站 images/ 目录，返回页面可用的相对路径。"""
    part = document.part.related_parts.get(rid)
    if part is None:
        warnings.append(f"图片关系 {rid} 找不到对应文件，已跳过")
        return None
    blob = part.blob
    ext = os.path.splitext(str(part.partname))[1].lower()
    if ext in (".emf", ".wmf", ".tif", ".tiff"):
        warnings.append(f"图片 {part.partname} 为 {ext} 格式，浏览器无法显示，建议在 Word 中另存为 PNG/JPEG")
        return None
    if ext not in (".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".bmp"):
        ext = ".png"
    name = "%s-%s%s" % (prefix, hashlib.sha1(blob).hexdigest()[:10], ext)
    os.makedirs(image_dir, exist_ok=True)
    target = os.path.join(image_dir, name)
    if not os.path.exists(target) or open(target, "rb").read() != blob:
        with open(target, "wb") as handle:
            handle.write(blob)
    used.add(name)
    return "images/" + name


def parse_document(path, warnings, image_dir=None, image_prefix="img", used_images=None):
    document = docx.Document(path)
    if image_dir is None:
        image_dir = IMG_DIR
    if used_images is None:
        used_images = set()

    def image_sink(rid):
        return save_image_part(document, rid, image_prefix, image_dir, used_images, warnings)

    groups = []
    group = None
    raw = None
    mode = None
    expect_no = 1
    expect_opt = "A"

    def close_question():
        nonlocal raw
        if group is not None and raw is not None:
            where = f"{os.path.basename(path)} §{group['title']} #{len(group['items']) + 1}"
            item = finalize(group, raw, warnings, where)
            if item:
                group["items"].append(item)
        raw = None

    for kind, text, indented in iter_blocks(document, image_sink):
        if kind == "code":
            text = keep_code(text)
        else:
            text = clean(text)
        if not text:
            continue

        # 「一、名词解释」这类标题不带「题」字，不能只靠「题」判断章节
        is_section = bool(SECTION_RE.match(text)) and len(text) <= 40 and (
            "题" in text or "名词解释" in text
        )
        if kind == "p" and is_section:
            close_question()
            title = re.sub(r"[（(].*?[）)]\s*$", "", text)
            title = title.split("、", 1)[-1].strip()
            group = {"type": type_of(title), "title": title, "items": []}
            groups.append(group)
            expect_no = 1
            expect_opt = "A"
            mode = None
            continue

        if raw is not None and kind == "p" and (ANS_RE.match(text) or REF_RE.match(text)):
            pass

        if kind == "p":
            ans = ANS_RE.match(text)
            ref = REF_RE.match(text)
            expl = EXPL_RE.match(text)
            if ans and raw is not None:
                if group is not None and group["type"] == "short":
                    # 主观题也可能用【答案】标记，整段都算参考答案
                    mode = "ref"
                    tail = ans.group(1).strip()
                    if tail:
                        raw["ref"].append(("p", tail))
                    continue
                raw["answer"] = ans.group(1).strip()
                mode = "done"
                continue
            if ref and raw is not None:
                mode = "ref"
                tail = ref.group(1).strip()
                if tail:
                    raw["ref"].append(("p", tail))
                continue
            if expl and raw is not None:
                mode = "explain"
                tail = expl.group(1).strip()
                if tail:
                    raw["explain"].append(tail)
                continue

        q = Q_RE.match(text) if kind == "p" else None
        if group is not None and q and not indented and int(q.group(1)) == expect_no and mode != "ref":
            close_question()
            raw = {"stem": [q.group(2).strip()], "options": [], "answer": "", "ref": [], "explain": []}
            mode = "stem"
            expect_no += 1
            expect_opt = "A"
            continue

        if mode == "explain":
            if raw is not None:
                if kind == "code":
                    raw["explain"].append("```\n" + text + "\n```")
                else:
                    raw["explain"].append(text)
            continue

        # 参考答案里的正文可能是「1. ...」这类编号（缩进），只有顶格的题号才算下一题
        if mode == "ref":
            q2 = Q_RE.match(text)
            if group is not None and q2 and not indented and int(q2.group(1)) == expect_no:
                close_question()
                raw = {"stem": [q2.group(2).strip()], "options": [], "answer": "", "ref": [], "explain": []}
                mode = "stem"
                expect_no += 1
                expect_opt = "A"
                continue
            if raw is not None:
                raw["ref"].append((kind, text))
            continue

        if raw is None:
            continue

        if kind == "code":
            raw["stem"].append("```\n" + text + "\n```")
            continue

        opt = OPT_RE.match(text)
        if opt and group["type"] in ("single", "multi") and opt.group(1) == expect_opt:
            raw["options"].append(opt.group(2).strip())
            expect_opt = chr(ord(expect_opt) + 1)
            continue

        if group["type"] == "judge" and opt:
            continue

        raw["stem"].append(text)

    close_question()
    return [g for g in groups if g["items"]]


def pretty(text):
    """中英文之间补一个空格，读起来更顺。"""
    text = re.sub(r"([\u4e00-\u9fff])([A-Za-z0-9(])", r"\1 \2", text)
    return re.sub(r"([A-Za-z0-9)])([\u4e00-\u9fff])", r"\1 \2", text)


def ascii_key(text, fallback):
    letters = re.findall(r"[A-Za-z]+", text)
    if letters:
        return "".join(letters).lower()
    return fallback


# 纯中文科目名没有英文字母可提取，显式指定稳定的英文 key。
SUBJECT_KEYS = {
    "机器学习": "ml",
}

# 首页科目顺序（按科目 key）；未列出的排在最后，按目录名排序。
SUBJECT_ORDER = ["android", "web", "ml"]


def subject_key(name):
    return SUBJECT_KEYS.get(name) or ascii_key(name, "subject")


def dump_string(value):
    return json.dumps(value, ensure_ascii=False)


def item_block(item):
    flat = "{ " + ", ".join(f"{k}: {dump_string(v) if isinstance(v, str) else dump_array(v)}" for k, v in item.items()) + " }"
    if len(flat) <= 116:
        return "            " + flat + ","
    lines = ["            {"]
    for key, value in item.items():
        rendered = dump_string(value) if isinstance(value, str) else dump_array(value)
        lines.append(f"              {key}: {rendered},")
    lines.append("            },")
    return "\n".join(lines)


def dump_array(value):
    if isinstance(value, list):
        return "[" + ", ".join(dump_array(v) for v in value) + "]"
    if isinstance(value, bool):
        return "true" if value else "false"
    if value is None:
        return "null"
    return dump_string(value)


TYPE_ORDER = ["single", "judge", "multi", "blank", "term", "short", "application", "analysis", "design"]


def merge_groups(groups, warnings, source):
    """把一份或多份试卷里的题目按题型合并，全部保留，不做去重。"""
    merged = {}

    for group in groups:
        kind = section_of(group["title"])
        slot = merged.get(kind)
        if slot is None:
            slot = {"type": group["type"], "title": group["title"], "items": []}
            merged[kind] = slot
        slot["items"].extend(group["items"])

    return merged


def build_subject(subject_dir, used_images=None):
    name = os.path.basename(subject_dir)
    warnings = []
    parsed = []
    files = sorted(f for f in os.listdir(subject_dir) if f.lower().endswith(".docx") and not f.startswith("~$"))
    key = subject_key(name)
    if used_images is None:
        used_images = set()

    for filename in files:
        groups = parse_document(os.path.join(subject_dir, filename), warnings,
                                image_dir=IMG_DIR, image_prefix=key, used_images=used_images)
        if groups:
            parsed.extend(groups)

    merged = merge_groups(parsed, warnings, name)

    order = TYPE_ORDER + [k for k in merged if k not in TYPE_ORDER]
    banks = []
    for index, kind in enumerate(order):
        slot = merged.get(kind)
        if not slot or not slot["items"]:
            continue
        title = slot["title"] or f"题库 {index + 1}"
        bank_id = f"{key}-{kind}"
        banks.append({
            "id": bank_id,
            "title": title,
            "groups": [{
                "id": bank_id,
                "type": slot["type"],
                "title": title,
                "items": slot["items"],
            }],
        })

    return key, pretty(name), banks, warnings


def render_subject(subject_key, subject_name, banks):
    total = sum(len(g["items"]) for b in banks for g in b["groups"])
    out = []
    out.append("/* " + "-" * 72)
    out.append(f"   {subject_name} · {len(banks)} 个题库 · {total} 题")
    out.append("   " + "-" * 72 + " */")
    out.append("")
    out.append("ExamLibrary.add({")
    out.append(f"  key: {dump_string(subject_key)},")
    out.append(f"  title: {dump_string(subject_name)},")
    out.append("  banks: [")
    for b in banks:
        count = sum(len(g["items"]) for g in b["groups"])
        out.append("    {")
        out.append(f"      id: {dump_string(b['id'])}, title: {dump_string(b['title'])}, count: {count},")
        out.append("      groups: [")
        for g in b["groups"]:
            out.append("        {")
            out.append(f"          id: {dump_string(g['id'])}, type: {dump_string(g['type'])},")
            out.append(f"          title: {dump_string(g['title'])}, count: {len(g['items'])},")
            out.append("          items: [")
            for item in g["items"]:
                out.append(item_block(item))
            out.append("          ]")
            out.append("        },")
        out.append("      ]")
        out.append("    },")
    out.append("  ]")
    out.append("});")
    out.append("")
    return out, total


def main():
    if not os.path.isdir(SRC_DIR):
        sys.exit(f"找不到原始题库目录: {SRC_DIR}")
    os.makedirs(OUT_DIR, exist_ok=True)

    subjects = sorted(
        (
            d for d in os.listdir(SRC_DIR)
            if os.path.isdir(os.path.join(SRC_DIR, d))
        ),
        key=lambda d: (
            SUBJECT_ORDER.index(subject_key(d)) if subject_key(d) in SUBJECT_ORDER else len(SUBJECT_ORDER),
            d,
        ),
    )
    if not subjects:
        sys.exit("原始题库中没有科目目录")

    warnings = []
    blocks = []
    report = []
    total_all = 0
    bank_all = 0
    used_images = set()

    for subject in subjects:
        key, name, banks, subject_warnings = build_subject(os.path.join(SRC_DIR, subject), used_images)
        warnings.extend(subject_warnings)
        if not banks:
            warnings.append(f"{subject}: 未解析出任何题目")
            continue
        lines, total = render_subject(key, name, banks)
        blocks.extend(lines)
        total_all += total
        bank_all += len(banks)
        report.append((name, banks, total))

    if not blocks:
        sys.exit("没有解析出任何题目")

    header = [
        "/* " + "=" * 74,
        f"   题库数据 · {len(report)} 个科目 / {bank_all} 个题库 / {total_all} 题",
        "   由 tools/build_banks.py 从「原始题库」自动生成，请勿手工编辑。",
        "   更新方式：修改「原始题库」中的 docx，再运行 python tools/build_banks.py",
        "   " + "=" * 74 + " */",
        "",
        "",
    ]

    target = os.path.join(OUT_DIR, "all.js")
    with open(target, "w", encoding="utf-8", newline="\n") as handle:
        handle.write("\n".join(header + blocks))

    # 清理 images/ 里已不再被题库引用的旧图片（只删本脚本生成的文件，其余文件不动）
    removed = []
    if os.path.isdir(IMG_DIR):
        for fname in sorted(os.listdir(IMG_DIR)):
            if fname in used_images or not IMG_EXT_RE.match(fname):
                continue
            os.remove(os.path.join(IMG_DIR, fname))
            removed.append(fname)

    for name, banks, total in report:
        detail = "、".join(f"{b['title']} {sum(len(g['items']) for g in b['groups'])}题" for b in banks)
        print(f"[OK] {name}  ({detail}，共 {total} 题)")
    print(f"\n生成 banks/all.js：{total_all} 题")
    if used_images:
        print(f"同步图片：images/ 共 {len(used_images)} 张")
    for fname in removed:
        print("  已移除未引用的旧图片:", fname)

    if warnings:
        print("\n[提示]")
        for warning in warnings:
            print("  -", warning)


if __name__ == "__main__":
    main()
