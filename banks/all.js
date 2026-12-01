/* ==========================================================================
   题库数据 · 1 个科目 / 5 个题库 / 101 题
   由 tools/build_banks.py 从「原始题库」自动生成，请勿手工编辑。
   更新方式：修改「原始题库」中的 docx，再运行 python tools/build_banks.py
   ========================================================================== */


/* ------------------------------------------------------------------------
   Web 系统开发与设计 · 5 个题库 · 101 题
   ------------------------------------------------------------------------ */

ExamLibrary.add({
  key: "web",
  title: "Web 系统开发与设计",
  banks: [
    {
      id: "web-single", title: "单选题", count: 28,
      groups: [
        {
          id: "web-single", type: "single",
          title: "单选题", count: 28,
          items: [
            { q: "在Servlet中，处理HTTP GET请求的方法是", o: ["doPut()", "doGet()", "doDelete()", "doPost()"], a: "B" },
            {
              q: "以下哪个注解用于将JSON格式的请求体绑定到Java对象",
              o: ["@PathVariable", "@ResponseBody", "@RequestParam", "@RequestBody"],
              a: "D",
            },
            {
              q: "Spring Boot启动类的核心注解是",
              o: ["@ComponentScan", "@SpringBootApplication", "@EnableWebMvc", "@Configuration"],
              a: "B",
            },
            { q: "以下哪个是Spring Boot的配置文件格式", o: [".properties", ".yml", "以上都是", ".yaml"], a: "C" },
            { q: "JSP页面最终会被Web容器翻译成", o: ["XML文件", "Java类（Servlet）", "JavaScript文件", "HTML文件"], a: "B" },
            { q: "在MyBatis中，用于防止SQL注入的参数占位符是", o: ["#{}", "@{}", "&{}", "${}"], a: "A" },
            {
              q: "在MyBatis-Plus中，继承哪个类可以获得基本的CRUD方法",
              o: ["CommonMapper", "ServiceMapper", "DefaultMapper", "BaseMapper"],
              a: "D",
            },
            { q: "Spring框架中，@Autowired注解的作用是", o: ["自动注入依赖", "自动生成SQL", "自动提交事务", "自动创建对象"], a: "A" },
            { q: "以下哪个是JSP的四大作用域之一", o: ["response", "session", "out", "cookie"], a: "B" },
            { q: "在Spring MVC中，@RequestMapping注解的作用是", o: ["设置日志级别", "映射HTTP请求到Controller方法", "定义数据库表结构", "配置数据源"], a: "B" },
            { q: "Spring Boot默认的内嵌Web容器是", o: ["Undertow", "Netty", "Jetty", "Tomcat"], a: "D" },
            { q: "MyBatis-Plus中，@TableName 注解的作用是", o: ["指定索引", "指定主键字段", "指定数据库表名", "指定字段类型"], a: "C" },
            { q: "以下哪个是JSP的内置对象", o: ["session", "request", "以上都是", "response"], a: "C" },
            { q: "在MyBatis中，动态SQL的 <if> 标签用于", o: ["条件判断", "定义SQL片段", "循环遍历集合", "排序"], a: "A" },
            { q: "在Spring MVC中，@PathVariable 注解的作用是", o: ["获取JSON请求体", "获取请求参数", "获取Cookie", "获取路径中的变量"], a: "D" },
            { q: "在Servlet中，处理HTTP POST请求的方法是", o: ["doGet()", "doHead()", "doDelete()", "doPost()"], a: "D" },
            { q: "在JSP中，使用EL表达式输出变量值的语法是", o: ["<%= var %>", "${var}", "#{var}", "@{var}"], a: "B" },
            { q: "以下哪个是Spring Boot中用于定义RESTful接口的注解", o: ["@Service", "@RestController", "@Controller", "@Repository"], a: "B" },
            { q: "在Spring Boot中，配置数据库连接信息的文件通常是", o: ["application.yml", "pom.xml", "logback.xml", "web.xml"], a: "A" },
            { q: "Spring中，@Transactional 注解用于", o: ["声明事务", "配置数据源", "映射请求", "依赖注入"], a: "A" },
            { q: "在Web应用中，Filter的主要作用是什么？", o: ["管理数据库连接", "实现业务逻辑", "处理用户请求和响应", "拦截请求并进行预处理或后处理"], a: "D" },
            { q: "以下哪个作用域的数据可以被同一会话中的多个请求共享", o: ["pageContext", "session", "request", "application"], a: "B" },
            { q: "以下哪种会话技术是在服务器端保存用户状态信息的？", o: ["Cookie", "隐藏表单域", "Session", "URL重写"], a: "C" },
            { q: "Spring中，@Component注解的作用是", o: ["配置数据库连接", "映射HTTP请求", "声明事务", "声明一个Spring管理的Bean"], a: "D" },
            { q: "Servlet的 init() 方法在什么时候被调用", o: ["Servlet第一次被加载时", "容器关闭时", "每次请求到达时", "从不调用"], a: "A" },
            { q: "在JSP中，用于循环遍历集合的JSTL标签是", o: ["<c:choose>", "<c:forEach>", "<c:if>", "<c:set>"], a: "B" },
            { q: "在MyBatis中，<select>标签中 resultType 属性的作用是", o: ["指定返回值类型", "指定数据库驱动", "指定传入参数类型", "指定SQL类型"], a: "A" },
            {
              q: "Spring Boot中，以下哪个注解用于开启自动配置",
              o: ["@EnableAutoConfiguration", "@EnableTransactionManagement", "@EnableScheduling", "@EnableWebMvc"],
              a: "A",
            },
          ]
        },
      ]
    },
    {
      id: "web-judge", title: "判断题", count: 27,
      groups: [
        {
          id: "web-judge", type: "judge",
          title: "判断题", count: 27,
          items: [
            { q: "请求转发（forward）会导致浏览器的地址栏URL发生变化。", a: false },
            { q: "数据库连接池可以提高数据库访问效率。", a: true },
            { q: "在Spring Boot中，静态资源默认存放在 src/main/resources/templates/ 目录下。", a: false },
            { q: "Spring Boot中 @Transactional 注解可以管理事务。", a: true },
            { q: "Session对象可以跨多个请求共享数据。", a: true },
            { q: "Spring的IoC容器可以管理对象的创建和销毁。", a: true },
            { q: "HttpSession会话对象的默认失效时间是30分钟，该时间可以通过web.xml中的标签进行配置。", a: true },
            { q: "@RestController 是 @Controller 和 @ResponseBody 的组合注解。", a: true },
            { q: "在MyBatis中，<select> 标签必须配置 resultType 或 resultMap。", a: true },
            { q: "Spring Boot项目必须部署到外置Tomcat才能运行。", a: false },
            { q: "Spring Boot中 @Autowired 可以自动注入Bean。", a: true },
            { q: "Spring Boot项目必须使用外置Tomcat才能运行。", a: false },
            { q: "Cookie存储在服务器端，Session存储在客户端。", a: false },
            { q: "Spring的AOP可以实现日志记录、权限控制等横切功能。", a: true },
            { q: "在Spring Boot中，Thymeleaf模板文件默认存放在 src/main/resources/static/ 目录下。", a: false },
            { q: "重定向（sendRedirect）会导致浏览器的地址栏URL发生变化。", a: true },
            { q: "MyBatis的Mapper接口不需要手动实现，由框架生成代理对象。", a: true },
            { q: "Spring的依赖注入（DI）可以降低类之间的耦合度。", a: true },
            { q: "在Web开发中，会话（Session）是存储在客户端的。", a: false },
            { q: "@GetMapping 是 @RequestMapping(method = RequestMethod.GET) 的简写。", a: true },
            { q: "application作用域的数据在同一会话中共享。", a: false },
            { q: "Spring Boot的静态资源默认支持从 classpath:/static/ 目录加载。", a: true },
            { q: "Servlet的 destroy() 方法在容器正常关闭时被调用。", a: true },
            { q: "Spring MVC中 @ResponseBody 可以返回JSON数据。", a: true },
            { q: "在JSP中，使用 <%! %> 可以编写java代码。", a: true },
            { q: "在MyBatis中，${} 可以防止SQL注入攻击。", a: false },
            { q: "在 application.yml 中，可以通过 server.port 修改启动端口。", a: true },
          ]
        },
      ]
    },
    {
      id: "web-multi", title: "多选题", count: 13,
      groups: [
        {
          id: "web-multi", type: "multi",
          title: "多选题", count: 13,
          items: [
            {
              q: "以下关于Spring Boot多环境配置的说法，正确的有",
              o: ["可以创建 application-prod.yml", "通过 spring.profiles.active 激活", "可以创建 application-dev.yml", "只能有一个配置文件"],
              a: "ABC",
            },
            {
              q: "关于Session的销毁方式，以下说法正确的有",
              o: ["服务器关闭后Session立即销毁", "Session超时后自动销毁", "关闭浏览器后Session立即销毁", "调用 session.invalidate() 手动销毁"],
              a: "ABD",
            },
            { q: "以下属于JSP内置对象的有", o: ["session", "application", "response", "request"], a: "ABCD" },
            {
              q: "关于MyBatis的Mapper接口开发，以下说法正确的有",
              o: ["Mapper接口方法可以重载", "Mapper接口不需要手动实现类", "XML中 namespace必须等于接口全限定名", "XML中 id 必须等于接口方法名"],
              a: "BCD",
            },
            {
              q: "关于请求转发（forward）和重定向（sendRedirect），以下说法正确的有",
              o: ["转发可以通过request传递数据", "重定向会产生两次请求", "转发是服务器内部行为，地址栏不变", "重定向可以通过request传递数据"],
              a: "ABC",
            },
            {
              q: "关于Cookie和Session，以下说法正确的有",
              o: ["Session存储在服务器端", "Session依赖Cookie传递JSESSIONID", "Cookie可以存储任意Java对象", "Cookie存储在客户端浏览器"],
              a: "ABD",
            },
            {
              q: "关于Servlet中 HttpServletRequest 对象，以下说法正确的有",
              o: ["getParameter() 用于获取请求参数", "getSession() 用于获取当前会话", "setAttribute() 用于存储请求级数据", "getRequestDispatcher() 用于获取请求转发器"],
              a: "ABCD",
            },
            {
              q: "关于Spring IoC（控制反转），以下说法正确的有",
              o: ["IoC只能通过XML配置实现", "IoC可以通过注解实现", "IoC可以降低类之间的耦合度", "IoC将对象的创建交给Spring容器管理"],
              a: "BCD",
            },
            {
              q: "以下关于MyBatis中 resultType 和 resultMap 的说法，正确的有",
              o: ["resultMap 适用于字段名与属性名不一致的情况", "resultType 可以处理一对多关联映射", "resultType 适用于字段名与属性名一致的情况", "resultMap 可以处理一对多关联映射"],
              a: "ACD",
            },
            {
              q: "以下关于Spring Boot的说法，正确的有",
              o: ["Spring Boot项目可以直接通过 java -jar 运行", "Spring Boot内嵌Tomcat容器", "Spring Boot可以简化XML配置", "Spring Boot必须部署到外置Tomcat"],
              a: "ABC",
            },
            {
              q: "关于JSP的四大作用域，以下说法正确的有",
              o: ["application作用范围仅当前会话有效", "pageContext作用范围最小，仅当前页面有效", "session作用范围是一个用户会话", "request作用范围是一次请求（含转发）"],
              a: "BCD",
            },
            {
              q: "以下关于 HttpServletRequest 对象的说法，正确的有",
              o: ["getRequestDispatcher() 用于获取请求转发器", "getParameter() 用于获取请求参数", "setAttribute() 用于存储请求级数据", "getSession() 用于获取当前会话"],
              a: "ABCD",
            },
            { q: "以下属于Spring常用注解的有", o: ["@Autowired", "@Component", "@Controller", "@Service"], a: "ABCD" },
          ]
        },
      ]
    },
    {
      id: "web-blank", title: "填空题", count: 12,
      groups: [
        {
          id: "web-blank", type: "blank",
          title: "填空题", count: 12,
          items: [
            { q: "在Spring MVC中，包含视图和模型（Model）的对象是______。", a: [["ModelAndView"]] },
            { q: "Servlet的doPost()方法中，获取请求参数的代码是 request.______(\"username\")。", a: [["getParameter"]] },
            { q: "JSTL的 <c:______> 标签用于遍历集合。", a: [["forEach"]] },
            { q: "在Servlet中，doGet()方法的两个参数类型分别是____和____。", a: [["HttpServletRequest"], ["HttpServletResponse"]] },
            { q: "MyBatis的Mapper XML文件中，<select>标签的 id 属性必须与Mapper接口中的______名一致。", a: [["方法"]] },
            { q: "在Spring MVC中，将Controller方法返回值直接写入HTTP响应体的注解是 @______。", a: [["ResponseBody"]] },
            { q: "在Spring MVC中，Model 对象用于在Controller和______之间传递数据。", a: [["视图（View）", "视图", "View"]] },
            {
              q: "在Servlet中，通过______对象的getSession()方法可以获取或创建Session对象。",
              a: [["HttpServletRequest（request）", "HttpServletRequest", "request"]],
            },
            { q: "MyBatis的Mapper接口中，方法名必须与XML中的______属性一致。", a: [["id"]] },
            { q: "Servlet中，HttpServletResponse 对象的 sendRedirect() 方法用于实现______（填转发/重定向）。", a: [["重定向"]] },
            { q: "JSTL中，<c:if> 标签的______属性用于指定判断条件。", a: [["test"]] },
            { q: "在Spring MVC中，使用 @______ 注解可以将Model中的数据自动填充到方法参数中。", a: [["ModelAttribute"]] },
          ]
        },
      ]
    },
    {
      id: "web-short", title: "简答题", count: 21,
      groups: [
        {
          id: "web-short", type: "short",
          title: "简答题", count: 21,
          items: [
            {
              q: "简述转发（forward）和重定向（sendRedirect）的两个主要区别。",
              a: "① 请求次数与地址栏：转发是服务器内部行为，只产生 1 次请求，浏览器地址栏 URL 不变；重定向会让浏览器发起新请求，一共 2 次请求，地址栏 URL 改变。\n② 数据传递：转发可以在 request 域中传递数据；重定向无法使用 request 传递数据。",
            },
            {
              q: "编写一个简单的Servlet（HelloServlet），要求：1. 使用 @WebServlet(\"/hello\") 注解配置映射路径；2. 在 doGet() 方法中接收一个名为 name 的请求参数；3. 如果 name 不为空，输出 \"Hello, [name]!\"；4. 如果 name 为空，输出 \"Hello, Guest!\"。",
              a: "```\nimport javax.servlet.ServletException;\nimport javax.servlet.annotation.WebServlet;\nimport javax.servlet.http.HttpServlet;\nimport javax.servlet.http.HttpServletRequest;\nimport javax.servlet.http.HttpServletResponse;\nimport java.io.IOException;\nimport java.io.PrintWriter;\n\n@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest request, HttpServletResponse response)\n            throws ServletException, IOException {\n        response.setContentType(\"text/html;charset=utf-8\");\n        String name = request.getParameter(\"name\");\n        PrintWriter out = response.getWriter();\n        if (name != null && !name.isEmpty()) {\n            out.print(\"Hello, \" + name + \"!\");\n        } else {\n            out.print(\"Hello, Guest!\");\n        }\n        out.close();\n    }\n}\n```",
            },
            {
              q: "请写出Spring Boot中3个常用的注解及其作用。",
              a: "① @SpringBootApplication：Spring Boot 启动类的核心注解，整合自动配置、组件扫描等功能，用于启动项目。\n② @RestController：标识当前类为控制器，方法返回值直接作为响应体返回（一般返回 JSON），等价于 @Controller + @ResponseBody。\n③ @Autowired：自动完成依赖注入，从 IoC 容器中匹配并注入对应的 Bean。",
            },
            {
              q: "简述Spring MVC中 @Controller 和 @RestController 的区别。",
              a: "@Controller：普通控制器注解，方法返回值默认作为视图名称，交由视图解析器跳转页面；若要返回 JSON 数据，需要额外添加 @ResponseBody 注解。\n@RestController：是 @Controller + @ResponseBody 的复合注解，方法返回值直接作为 HTTP 响应体返回，不会进行视图跳转，多用于开发 REST 接口。",
            },
            {
              q: "简述Servlet的生命周期包含哪几个阶段，每个阶段对应哪个方法。",
              a: "① 初始化阶段：调用 init() 方法，Servlet 实例创建后执行，仅执行一次。\n② 服务阶段：调用 service() 方法，接收并处理用户请求，每次请求都会触发，内部会根据请求方式调用 doGet/doPost。\n③ 销毁阶段：调用 destroy() 方法，容器卸载 Servlet、关闭服务前执行，仅执行一次。",
            },
            {
              q: "基于Spring + MyBatis，实现一个“根据ID查询用户”的DAO层方法。要求：1. 写出 UserMapper.xml 中 <select> 标签的配置（含 id、parameterType、resultType）；2. 写出对应的 Mapper 接口方法声明；3. 说明 #{} 在此处的作用。",
              a: "（1）UserMapper.xml 配置：\n```\n<select id=\"selectUserById\" parameterType=\"Integer\" resultType=\"User\">\n    select id, username from user where id = #{id}\n</select>\n```\n（2）Mapper 接口方法声明：\n```\nUser selectUserById(Integer id);\n```\n（3）#{} 的作用：预编译占位符，底层使用 PreparedStatement，参数以占位符形式传入，可以防止 SQL 注入。",
            },
            {
              q: "简述JSP中 request 和 session 两个内置对象的区别（至少2点）。",
              a: "① 生命周期不同：request 对象在一次请求响应完成后就销毁；session 对象对应一次用户会话，可跨多次请求，会话超时或被手动销毁时才失效。\n② 数据共享范围不同：request 中保存的数据仅在当前这一次请求内有效；session 保存的数据可以在同一个用户的多次请求之间共享。",
            },
            {
              q: "描述数据库连接池的三大优势及基本原理。",
              a: "基本原理：系统初始化时预先创建一定数量的数据库连接放入池中；应用需要连接时从池中获取，使用完毕后归还池中复用，不再每次新建、销毁连接；池可配置最大连接数、空闲回收与超时时间等。\n三大优势：\n① 提升访问性能：连接可复用，避免频繁创建和销毁连接的开销，响应更快。\n② 控制资源占用：统一管理连接数量，防止连接过多耗尽数据库资源。\n③ 便于统一管理与维护：可集中配置、监控连接状态和进行故障处理。",
            },
            {
              q: "请简述Spring Boot相比传统SSM框架的优势（至少写出4点），并解释“约定优于配置”的核心思想。",
              a: "优势：\n① 自动配置：根据引入的依赖自动装配 Bean，省去大量 XML 配置。\n② 内嵌 Web 容器（Tomcat/Jetty/Undertow），可直接 java -jar 运行，无需单独部署外置容器。\n③ 起步依赖（Starter）：按场景聚合依赖与版本，避免版本冲突。\n④ 提供 Actuator 等生产级监控与运维指标，开箱即用、快速搭建项目。\n约定优于配置：框架对常见场景提供默认约定（如静态资源目录、模板目录、包扫描位置等），开发者遵循约定即可，无需再显式配置；只有需要偏离默认约定时才自定义配置，从而减少配置工作量。",
            },
            {
              q: "简述Cookie和Session的区别（至少2点）。",
              a: "① 存储位置：Cookie 存储在客户端浏览器；Session 存储在服务器端。\n② 数据类型：Cookie 只能存储字符串；Session 可存储任意 Java 对象。\n③ 安全性：Session 在服务器端更安全；Cookie 在客户端可被查看、篡改。\n④ 依赖关系：Session 通常依赖 Cookie 传递 JSESSIONID 标识会话。",
            },
            {
              q: "简述Spring Boot相比传统SSM框架的两个主要优势。",
              a: "① 自动配置与起步依赖，大幅简化 XML 配置和依赖管理，开箱即用。\n② 内嵌 Web 容器，可打包成可执行 jar 直接运行，部署更简单。",
            },
            {
              q: "请写出Spring MVC中接收前端参数的3种方式（用注解说明）。",
              a: "① @RequestParam：获取查询参数/表单参数，如 @RequestParam(\"name\") String name。\n② @PathVariable：获取 URL 路径中的变量，如 @GetMapping(\"/user/{id}\") 中 @PathVariable Integer id。\n③ @RequestBody：接收 JSON 格式请求体并绑定到 Java 对象，如 @RequestBody User user。",
            },
            {
              q: "基于Spring + MyBatis，实现一个“新增用户”的DAO层方法。要求：1. 写出 UserMapper.xml 中 <insert> 标签的配置；2. 写出对应的Mapper接口方法声明；3. 说明 useGeneratedKeys=\"true\" 的作用。",
              a: "（1）UserMapper.xml 配置：\n```\n<insert id=\"insertUser\" parameterType=\"User\"\n        useGeneratedKeys=\"true\" keyProperty=\"id\">\n    insert into user(username, password) values(#{username}, #{password})\n</insert>\n```\n（2）Mapper 接口方法声明：\n```\nint insertUser(User user);\n```\n（3）useGeneratedKeys=\"true\" 的作用：开启使用数据库自动生成的主键，插入成功后将自增主键回填到传入对象 keyProperty 指定的属性（如 id）中。",
            },
            {
              q: "编写一个用户登录的Servlet（LoginServlet），要求：1. 使用 @WebServlet(\"/login\") 注解配置映射路径；2. 在 doPost() 方法中接收 username 和 password 参数；3. 校验用户名是否为 \"admin\"、密码是否为 \"123\"；4. 验证成功时，将用户名存入 session，并重定向到 /welcome.jsp；5. 验证失败时，通过请求转发到 /login.jsp，并携带错误信息“用户名或密码错误”。",
              a: "```\nimport javax.servlet.ServletException;\nimport javax.servlet.annotation.WebServlet;\nimport javax.servlet.http.HttpServlet;\nimport javax.servlet.http.HttpServletRequest;\nimport javax.servlet.http.HttpServletResponse;\nimport javax.servlet.http.HttpSession;\nimport java.io.IOException;\n\n@WebServlet(\"/login\")\npublic class LoginServlet extends HttpServlet {\n    @Override\n    protected void doPost(HttpServletRequest request, HttpServletResponse response)\n            throws ServletException, IOException {\n        request.setCharacterEncoding(\"utf-8\");\n        String username = request.getParameter(\"username\");\n        String password = request.getParameter(\"password\");\n        if (\"admin\".equals(username) && \"123\".equals(password)) {\n            HttpSession session = request.getSession();\n            session.setAttribute(\"username\", username);\n            response.sendRedirect(\"/welcome.jsp\");\n        } else {\n            request.setAttribute(\"msg\", \"用户名或密码错误\");\n            request.getRequestDispatcher(\"/login.jsp\").forward(request, response);\n        }\n    }\n}\n```",
            },
            {
              q: "简述MyBatis中Mapper接口开发的基本步骤（至少3步）。",
              a: "① 编写 Mapper 接口（如 UserMapper），定义数据访问方法，方法名与 XML 中 SQL 语句的 id 对应。\n② 编写对应的 Mapper XML 映射文件，namespace 绑定接口全限定名，配置 SQL 语句（select/insert/update/delete）。\n③ 在配置中扫描 Mapper 接口与 XML（如 @MapperScan 或 mybatis.mapper-locations）。\n④ 业务层通过 @Autowired 注入 Mapper 接口，由 MyBatis 生成代理对象执行 SQL。",
            },
            {
              q: "编写一个Servlet（LogoutServlet），实现用户退出登录功能。要求：1. 使用 @WebServlet(\"/logout\") 注解；2. 在 doGet() 方法中获取当前 session；3. 如果 session 不为空，调用 invalidate() 方法销毁 session；4. 重定向到登录页面 /login.jsp。",
              a: "```\nimport javax.servlet.ServletException;\nimport javax.servlet.annotation.WebServlet;\nimport javax.servlet.http.HttpServlet;\nimport javax.servlet.http.HttpServletRequest;\nimport javax.servlet.http.HttpServletResponse;\nimport javax.servlet.http.HttpSession;\nimport java.io.IOException;\n\n@WebServlet(\"/logout\")\npublic class LogoutServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest request, HttpServletResponse response)\n            throws ServletException, IOException {\n        HttpSession session = request.getSession(false);\n        if (session != null) {\n            session.invalidate();\n        }\n        response.sendRedirect(\"/login.jsp\");\n    }\n}\n```",
            },
            {
              q: "请写出Spring Boot中 application.yml 配置文件的3个常见配置项及其作用。",
              a: "① server.port：配置内嵌 Web 容器的启动端口，如 server.port: 8080。\n② spring.datasource：配置数据库连接信息（url、username、password、driver-class-name）。\n③ spring.profiles.active：激活指定的环境配置（如 dev / prod）。",
            },
            {
              q: "简述Spring IoC（控制反转）的核心思想，并说明 @Autowired 的作用。",
              a: "IoC（控制反转）：对象的创建、依赖和生命周期不再由程序主动 new 管理，而是反转交给 Spring 容器统一管理；容器负责创建 Bean 并注入到需要的地方，从而降低类之间的耦合度。\n@Autowired：用于自动完成依赖注入，按类型从 Spring 容器中匹配并注入对应的 Bean。",
            },
            {
              q: "基于Spring + MyBatis，实现一个“删除用户”的DAO层方法。要求：1. 写出 UserMapper.xml 中 <delete> 标签的配置；2. 写出对应的Mapper接口方法声明；3. 说明该接口方法在Service层如何被调用。",
              a: "（1）UserMapper.xml 配置：\n```\n<delete id=\"deleteUserById\" parameterType=\"Integer\">\n    delete from user where id = #{id}\n</delete>\n```\n（2）Mapper 接口方法声明：\n```\nint deleteUserById(Integer id);\n```\n（3）Service 层调用：在 Service 类中通过 @Autowired 注入 UserMapper，方法内调用 mapper.deleteUserById(id) 执行删除，返回受影响行数。\n```\n@Service\npublic class UserServiceImpl implements UserService {\n    @Autowired\n    private UserMapper userMapper;\n\n    @Override\n    public int deleteUser(Integer id) {\n        return userMapper.deleteUserById(id);\n    }\n}\n```",
            },
            {
              q: "简述什么是MVC设计模式。",
              a: "MVC（Model-View-Controller）是一种分层设计模式，将应用分为三层：Model（模型）封装业务数据与业务逻辑；View（视图）负责数据展示与页面渲染；Controller（控制器）接收请求、调用模型处理业务、选择视图返回结果。三层职责分离，便于维护、扩展和分工协作。",
            },
            {
              q: "简述Servlet中forward与redirect的区别。",
              a: "① 本质与请求次数：forward 是服务器内部转发，只产生 1 次请求，浏览器地址栏 URL 不变；redirect（sendRedirect）是重定向，浏览器发起新请求，共 2 次请求，地址栏 URL 改变。\n② 数据传递：forward 可通过 request 域传递数据；redirect 无法使用 request 传递数据（可借助 session 或 URL 带参）。\n③ 行为方向：forward 由服务器内部完成跳转；redirect 由服务器通知浏览器重新发起请求。",
            },
          ]
        },
      ]
    },
  ]
});
