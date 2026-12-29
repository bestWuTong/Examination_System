/* ==========================================================================
   题库数据 · 3 个科目 / 15 个题库 / 307 题
   由 tools/build_banks.py 从「原始题库」自动生成，请勿手工编辑。
   更新方式：修改「原始题库」中的 docx，再运行 python tools/build_banks.py
   ========================================================================== */


/* ------------------------------------------------------------------------
   移动端系统开发（Android） · 5 个题库 · 96 题
   ------------------------------------------------------------------------ */

ExamLibrary.add({
  key: "android",
  title: "移动端系统开发（Android）",
  banks: [
    {
      id: "android-single", title: "单选题", count: 45,
      groups: [
        {
          id: "android-single", type: "single",
          title: "单选题", count: 45,
          items: [
            {
              q: "Android 四大组件不包括下面哪一项",
              o: ["Activity", "Service", "BroadcastReceiver", "Window"],
              a: "D",
              e: "Android 四大组件为 Activity、Service、BroadcastReceiver、ContentProvider，Window 是窗口的抽象类，属于界面容器的基础设施，不属于组件。",
            },
            {
              q: "Activity 的生命周期中，界面对用户可见、但还不能交互的方法是",
              o: ["onCreate()", "onStart()", "onResume()", "onPause()"],
              a: "B",
              e: "onCreate 完成初始化，onStart 时 Activity 已可见但尚未获得焦点，只有 onResume 之后才能接收用户交互。",
            },
            {
              q: "在 AndroidManifest.xml 中声明 Activity 使用的标签是",
              o: ["<activity>", "<service>", "<receiver>", "<provider>"],
              a: "A",
              e: "AndroidManifest.xml 中用 <activity> 注册 Activity，对应的其他标签是 <service>、<receiver>、<provider>。",
            },
            {
              q: "wrap_content的含义是",
              o: ["填满父容器", "控件大小包裹自身内容", "固定尺寸", "比例分配"],
              a: "B",
              e: "wrap_content 表示控件尺寸由自身内容决定；fill_parent（match_parent）才是填满父容器。",
            },
            {
              q: "下面适合存储少量配置信息、记住密码的存储方案是",
              o: ["SharedPreferences", "SQLite", "文件存储", "网络存储"],
              a: "A",
              e: "SharedPreferences 以键值对形式保存数据，适合少量配置项，如用户名、开关状态；SQLite 适合大量结构化数据。",
            },
            {
              q: "下列不属于危险权限，无需动态申请的是",
              o: ["READ_CALL_LOG", "CAMERA", "INTERNET", "READ_EXTERNAL_STORAGE"],
              a: "C",
              e: "INTERNET 属于普通权限，安装时即授予；CAMERA、READ_CALL_LOG、READ_EXTERNAL_STORAGE 属于危险权限，需要运行时申请。",
            },
            {
              q: "Activity 生命周期中，获得焦点、可以和用户交互的回调是",
              o: ["onStart()", "onResume()", "onPause()", "onStop()"],
              a: "B",
              e: "onResume 表示 Activity 位于前台并获得焦点，可以与用户交互；onStart 只是可见，onPause 是失去焦点。",
            },
            {
              q: "AndroidManifest.xml不能完成下面哪一项工作",
              o: ["注册四大组件", "声明权限", "指定入口 Activity", "编写 UI 布局代码"],
              a: "D",
              e: "清单文件负责组件注册、权限声明、入口 Activity、应用图标等配置，UI 布局代码写在 layout 资源里。",
            },
            {
              q: "Android 中用于组件跳转、携带数据的核心类是",
              o: ["Intent", "Handler", "SQLite", "SharedPreferences"],
              a: "A",
              e: "Intent 用于启动组件并携带数据，Handler 处理线程消息，SQLite、SharedPreferences 是存储方案。",
            },
            {
              q: "下列控件中，用于显示单行文本输入框的是",
              o: ["TextView", "EditText", "Button", "ImageView"],
              a: "B",
              e: "EditText 是可编辑的文本输入控件；TextView 只负责文本展示，Button、ImageView 分别是按钮和图片控件。",
            },
            {
              q: "Android 布局中，能够按照相对位置摆放控件的是",
              o: ["LinearLayout", "RelativeLayout", "TableLayout", "FrameLayout"],
              a: "B",
              e: "RelativeLayout 通过相对位置摆放控件；LinearLayout 按方向顺序排列，TableLayout 为表格排列，FrameLayout 为层叠排列。",
            },
            {
              q: "下列哪一个权限是访问互联网网络请求所必需的",
              o: ["android.permission.INTERNET", "android.permission.CALL_PHONE", "android.permission.READ_EXTERNAL_STORAGE", "android.permission.CAMERA"],
              a: "A",
              e: "发起网络请求必须先申请 android.permission.INTERNET，其余三项分别对应打电话、读取外部存储和相机。",
            },
            {
              q: "Android要求UI控件更新只能在",
              o: ["子线程", "主线程（UI线程）", "Binder 线程", "工作线程"],
              a: "B",
              e: "View 体系不是线程安全的，子线程直接更新会抛 CalledFromWrongThreadException，因此 UI 更新只在主线程进行。",
            },
            {
              q: "隐式Intent依靠（ ）匹配目标组件。",
              o: ["类名Class", "Bundle", "action、category、data", "Handler"],
              a: "C",
              e: "隐式 Intent 不指定具体类名，依靠 action、category、data 与目标组件的 IntentFilter 匹配。",
            },
            {
              q: "SQLite数据库适合",
              o: ["少量配置信息", "大量结构化数据，支持增删改查", "存储单张图片", "临时字符串"],
              a: "B",
              e: "SQLite 是轻量级关系型数据库，适合大量结构化数据的增删改查；少量配置用 SharedPreferences 更合适。",
            },
            {
              q: "ANR（应用无响应）主要原因是",
              o: ["语法报错", "权限未注册", "ID 引用错误", "主线程执行耗时操作发生阻塞"],
              a: "D",
              e: "ANR 指主线程被耗时操作阻塞超过系统阈值（输入事件约 5 秒、广播约 10 秒）后弹出的无响应提示。",
            },
            {
              q: "Android四大组件不包含下面哪一项",
              o: ["BroadcastReceiver", "Service", "ImageView", "Activity"],
              a: "C",
              e: "ImageView 是显示图片的控件，Activity、Service、BroadcastReceiver 才是四大组件。",
            },
            {
              q: "LinearLayout布局中layout_weight属性作用是",
              o: ["设置权重，按比例分配剩余空间", "设置对齐方式", "设置方向", "设置内边距"],
              a: "A",
              e: "layout_weight 用于在 LinearLayout 中按权重分配剩余空间，配合 width 或 height 为 0dp 使用。",
            },
            {
              q: "在子线程中不能直接更新 UI，Android 推荐用来跨线程通信更新界面的是",
              o: ["Handler", "Thread", "Runnable", "AsyncTask（已废弃）"],
              a: "A",
              e: "Handler 通过 Message/MessageQueue/Looper 把子线程的执行结果切回主线程，由主线程更新界面。",
            },
            {
              q: "SQLite 数据库中，用于开启事务的方法是",
              o: ["execSQL()", "query()", "close()", "beginTransaction()"],
              a: "D",
              e: "beginTransaction() 开启事务，执行完调用 setTransactionSuccessful() 并 endTransaction() 提交。",
            },
            {
              q: "ContentProvider 的主要作用是",
              o: ["跨应用共享数据", "播放音频", "网络请求", "动画渲染"],
              a: "A",
              e: "ContentProvider 用于跨应用共享数据，对外以 Uri 形式暴露，配合 ContentResolver 访问。",
            },
            {
              q: "Activity生命周期中，失去焦点、仍然可见的回调是",
              o: ["onResume()", "onPause()", "onStop()", "onDestroy()"],
              a: "B",
              e: "onPause 时 Activity 失去焦点但仍部分可见；onStop 时才完全不可见。",
            },
            {
              q: "下列哪一项不属于AndroidManifest.xml的作用",
              o: ["设置应用图标、应用名称", "注册广播接收者", "编写业务逻辑Java代码", "声明权限"],
              a: "C",
              e: "业务逻辑代码写在 Activity、Service 等类中；清单文件只做声明与配置。",
            },
            {
              q: "下列属于危险权限，需要运行时动态申请的是",
              o: ["INTERNET", "ACCESS_NETWORK_STATE", "READ_CONTACTS", "CHANGE_WIFI_STATE"],
              a: "C",
              e: "READ_CONTACTS 涉及用户隐私，属于危险权限；INTERNET、ACCESS_NETWORK_STATE、CHANGE_WIFI_STATE 为普通权限。",
            },
            {
              q: "Android新版中，获取Activity返回结果推荐使用",
              o: ["ActivityResultContracts", "startActivityForResult", "startService", "sendBroadcast"],
              a: "A",
              e: "ActivityResultContracts 通过 registerForActivityResult 注册回调，比已废弃的 startActivityForResult 更安全。",
            },
            {
              q: "用于封装数据，在 Intent 中传递的容器类是",
              o: ["Bundle", "Toast", "SQLite", "View"],
              a: "A",
              e: "Bundle 以键值对形式封装数据，通过 intent.putExtras(bundle) 传递，接收端用 getExtras() 取出。",
            },
            {
              q: "可以在后台长时间执行任务、没有界面的组件是",
              o: ["EditText", "Activity", "Button", "Service"],
              a: "D",
              e: "Service 在后台运行且没有可视化界面；EditText、Button 是控件，Activity 有界面。",
            },
            {
              q: "推荐用于复杂界面、减少布局嵌套的布局是",
              o: ["ConstraintLayout", "LinearLayout", "FrameLayout", "TableLayout"],
              a: "A",
              e: "ConstraintLayout 用约束关系定位子控件，可大幅减少布局嵌套层级，适合复杂界面。",
            },
            {
              q: "Service 组件的特点是",
              o: ["自带UI界面", "用于页面跳转", "只能接收广播", "后台运行，无可视化界面"],
              a: "D",
              e: "Service 的特点是在后台运行、无界面，常用于播放音乐、下载等任务，默认运行在主线程。",
            },
            {
              q: "子线程中想要更新UI，不可以直接操作控件，常用方案配合",
              o: ["SQLite", "Handler", "Bundle", "Intent"],
              a: "B",
              e: "子线程更新 UI 需借助 Handler 或 runOnUiThread，把结果切回主线程后再操作控件。",
            },
            {
              q: "FrameLayout布局特点是",
              o: ["水平垂直顺序排列", "控件层叠摆放，后添加的覆盖前面", "依靠约束定位", "表格形式排列"],
              a: "B",
              e: "FrameLayout 中子控件按添加顺序层叠，后添加的覆盖在前面的控件之上。",
            },
            {
              q: "布局属性 match_parent 的含义是",
              o: ["包裹内容", "填满父容器", "固定大小", "按权重分配"],
              a: "B",
              e: "match_parent 表示控件的宽或高填满父容器的可用空间，wrap_content 才是包裹内容。",
            },
            {
              q: "SharedPreferences的数据存储形式是",
              o: ["key-value键值对", "二维数据表", "二进制文件", "JSON数组"],
              a: "A",
              e: "SharedPreferences 以键值对形式保存在 XML 文件中，适合少量简单配置。",
            },
            {
              q: "发送广播时，可以用来发送有序广播的方法是",
              o: ["sendBroadcast()", "sendStickyBroadcast()", "sendOrderedBroadcast()", "postBroadcast()"],
              a: "C",
              e: "sendOrderedBroadcast() 发送有序广播，接收者按优先级依次接收并可中止传递；sendBroadcast() 为普通广播。",
            },
            {
              q: "下面关于 Service 说法正确的是",
              o: ["Service 是运行在独立进程，一定不在主线程", "Service 默认运行在主线程，不能直接做耗时操作", "Service 有界面，可直接展示给用户", "启动 Service 后一定可以自动销毁"],
              a: "B",
              e: "Service 默认运行在主线程，直接做耗时操作会导致 ANR，需要另开子线程处理。",
            },
            {
              q: "资源文件 strings.xml 存放的是",
              o: ["图片资源", "布局文件", "字符串文本资源", "动画资源"],
              a: "C",
              e: "res/values/strings.xml 保存字符串资源，图片在 drawable，布局在 layout，动画在 anim。",
            },
            {
              q: "发送隐式Intent打开浏览器访问网页，需要设置哪个属性",
              o: ["action=Intent.ACTION_CALL", "action=Intent.ACTION_SEND", "action=Intent.ACTION_BOOT_COMPLETED", "action=Intent.ACTION_VIEW"],
              a: "D",
              e: "ACTION_VIEW 配合 Uri.parse(\"http://...\") 可调起浏览器打开网页；ACTION_CALL 用于拨号，ACTION_SEND 用于分享。",
            },
            {
              q: "SQLite中用来创建数据表、查询数据的语言是",
              o: ["Json", "XML", "Java", "SQL"],
              a: "D",
              e: "SQLite 使用 SQL 语句建表和查询，通过 execSQL() 执行建表、插入、更新等语句，query() 执行查询。",
            },
            { q: "Toast组件的作用是", o: ["弹出短暂提示消息", "页面跳转", "持久化存储", "网络请求"], a: "A", e: "Toast 用于弹出短暂提示，显示一段时间后自动消失，不占用焦点。" },
            {
              q: "下面哪一个操作可以放在主线程安全执行",
              o: ["读取100MB大文件", "网络请求", "TextView文本赋值", "批量数据库查询"],
              a: "C",
              e: "TextView 的 setText 是轻量 UI 操作，可在主线程执行；读大文件、网络请求、批量数据库查询都会阻塞主线程。",
            },
            {
              q: "下面不属于Android四大组件的是",
              o: ["Activity", "Service", "EditText", "BroadcastReceiver"],
              a: "C",
              e: "EditText 是输入控件，不属于四大组件；Activity、Service、BroadcastReceiver 均为组件。",
            },
            {
              q: "LinearLayout中用来设置子元素水平/垂直排列的属性是",
              o: ["orientation", "gravity", "layout_gravity", "constraint_layout"],
              a: "A",
              e: "orientation 设置 LinearLayout 子元素的排列方向（horizontal 或 vertical），gravity 设置对齐方式。",
            },
            {
              q: "BitmapFactory 主要用于",
              o: ["解析加载图片", "网络请求", "数据库查询", "广播注册"],
              a: "A",
              e: "BitmapFactory 提供 decodeFile、decodeStream 等方法，把图片文件或流解析为 Bitmap 对象。",
            },
            {
              q: "Android 中，ANR 指的是",
              o: ["程序崩溃", "权限拒绝", "应用无响应", "签名错误"],
              a: "C",
              e: "ANR 全称 Application Not Responding，即应用无响应，通常由主线程阻塞引起。",
            },
            {
              q: "打包生成 Android 安装包，后缀为 App Bundle 的是",
              o: [".apk", ".aab", ".jar", ".dex"],
              a: "B",
              e: "App Bundle 的后缀是 .aab，用于上传 Google Play；.apk 是传统安装包，.jar 是 Java 归档包，.dex 是字节码文件。",
            },
          ]
        },
      ]
    },
    {
      id: "android-judge", title: "判断题", count: 30,
      groups: [
        {
          id: "android-judge", type: "judge",
          title: "判断题", count: 30,
          items: [
            { q: "Bundle可以存放基本类型、字符串，配合Intent传递数据。", a: true, e: "Bundle 内部是键值对容器，支持基本类型、String 及其数组，可放入 Intent 随组件跳转传递。" },
            {
              q: "Activity 的 onDestroy() 方法一定都会被系统调用。",
              a: false,
              e: "onDestroy 只在 Activity 正常销毁时调用，若进程被系统直接杀死则不会执行，所以不能把必须执行的逻辑放在这里。",
            },
            {
              q: "LinearLayout 可以设置水平或者垂直方向排列控件。",
              a: true,
              e: "LinearLayout 通过 android:orientation 指定 horizontal 或 vertical 排列子控件。",
            },
            {
              q: "可以在子线程直接调用 TextView.setText() 更新界面。",
              a: false,
              e: "UI 控件只能在主线程更新，子线程调用 setText 会抛出 CalledFromWrongThreadException。",
            },
            {
              q: "onPause()执行完毕后，Activity已经销毁释放内存。",
              a: false,
              e: "onPause 只是失去焦点，Activity 实例仍然存在；即使 onStop 之后也未被销毁，只有 onDestroy 才释放资源。",
            },
            { q: "SharedPreferences适合存储上万条商品记录这类大量结构化数据。", a: false, e: "SharedPreferences 适合少量键值配置，上万条商品记录应使用 SQLite 等数据库存储。" },
            { q: "网络请求属于耗时操作，应当放到子线程执行，避免 ANR。", a: true, e: "网络请求属于耗时操作，放在主线程会阻塞 UI 导致 ANR，应放到子线程或使用异步框架执行。" },
            {
              q: "Android 动态权限（危险权限）需要在代码中申请，不能只在清单文件声明。",
              a: true,
              e: "危险权限除在清单声明外，还必须在运行时通过 requestPermissions 动态申请并处理用户的授权结果。",
            },
            {
              q: "ContentProvider 使用 Uri 来标识要访问的数据。",
              a: true,
              e: "ContentProvider 对外以 content:// 形式的 Uri 标识数据，配合 ContentResolver 增删改查。",
            },
            { q: "允许直接在子线程修改 TextView 文字。", a: false, e: "子线程直接操作 UI 会抛异常，必须切回主线程更新控件。" },
            { q: "onRestart()在Activity从停止状态重新变为可见时调用。", a: true, e: "Activity 从停止状态重新启动时先调用 onRestart，再依次走 onStart、onResume。" },
            { q: "Activity的onStart()代表界面已经对用户可见，但还不能交互。", a: true, e: "onStart 时界面已可见但未获得焦点，进入 onResume 后才可交互。" },
            { q: "显式Intent适合拨号、打开网页这类调用系统程序场景。", a: false, e: "拨号、打开网页这类调用系统程序的场景应使用隐式 Intent，显式 Intent 指定类名，用于应用内部跳转。" },
            { q: "wrap_content代表控件尺寸自适应自身内容。", a: true, e: "wrap_content 表示控件尺寸由内容自适应决定。" },
            { q: "显式Intent指定目标Class，多用于本应用内部页面跳转。", a: true, e: "显式 Intent 指定目标类，常用于同一应用内的页面跳转。" },
            { q: "Service销毁时会调用onDestroy()释放资源。", a: true, e: "Service 销毁时回调 onDestroy，用于释放线程、监听器等资源。" },
            { q: "SQLite支持增删改查、事务，适合大量结构化数据。", a: true, e: "SQLite 支持增删改查和事务，适合大量结构化数据。" },
            { q: "BroadcastReceiver 接收广播只能静态注册，不能动态注册。", a: false, e: "广播接收者既可静态注册（清单文件声明），也可动态注册（代码中 registerReceiver）。" },
            { q: "SQLite 是轻量级关系型数据库，不需要单独启动数据库服务。", a: true, e: "SQLite 是进程内的轻量级数据库引擎，不需要单独启动数据库服务。" },
            { q: "可以在子线程直接修改UI控件。", a: false, e: "UI 更新只能在主线程进行，子线程修改控件会抛异常。" },
            { q: "危险权限除了清单声明，代码中还需要动态申请并判断用户授权。", a: true, e: "危险权限既要在清单声明，也要在运行时动态申请，并根据授权结果决定后续逻辑。" },
            { q: "Intent不可以同时携带多个基础类型数据。", a: false, e: "Intent 可通过多次 putExtra 或放入 Bundle 的方式同时携带多个基础类型数据。" },
            { q: "BroadcastReceiver既可以接收系统广播，也可以接收自定义广播。", a: true, e: "BroadcastReceiver 既能接收系统广播，也能接收应用自定义广播。" },
            { q: "ConstraintLayout依靠约束定位控件，降低布局嵌套层级。", a: true, e: "ConstraintLayout 通过约束关系定位控件，可减少布局嵌套层级，提升绘制效率。" },
            { q: "FrameLayout中子控件默认左上角对齐，互相叠加。", a: true, e: "FrameLayout 中子控件默认按左上角对齐并层层叠加。" },
            { q: "SharedPreferences会在App卸载时自动清除保存的数据。", a: true, e: "SharedPreferences 保存在应用私有目录，卸载应用时随应用数据一起被清除。" },
            { q: "BroadcastReceiver一旦注册，一定可以接收到所有系统广播。", a: false, e: "部分系统广播（如屏幕开关、电量变化）只能动态注册；静态注册也需 action 匹配且有相应权限限制。" },
            { q: "Handler 的 Message 可以携带简单数据，通过 what 区分消息类型。", a: true, e: "Message 可用 what 标识消息类型，用 arg1、arg2、obj 携带简单数据。" },
            { q: "Service 开启之后默认可以和用户交互，自带页面。", a: false, e: "Service 没有界面，不能与用户直接交互，需要界面时应配合 Notification 或 Activity。" },
            { q: "所有权限只需要在清单文件静态声明，不需要动态申请。", a: false, e: "危险权限必须在运行时动态申请，仅在清单声明时系统会拒绝相关操作。" },
          ]
        },
      ]
    },
    {
      id: "android-short", title: "简答题", count: 12,
      groups: [
        {
          id: "android-short", type: "short",
          title: "简答题", count: 12,
          items: [
            {
              q: "写出Activity七个生命周期回调方法，并简述onPause、onStop、onDestroy的作用。",
              a: "onCreate、onStart、onResume、onPause、onStop、onRestart、onDestroy\nonPause：失去焦点，界面可见；onStop：界面不可见，实例仍在内存；onDestroy：Activity 销毁，释放资源。",
            },
            {
              q: "简述 Activity 的完整生命周期的七个回调方法及其基本作用。",
              a: "onCreate：创建，初始化；onStart：可见；onResume：可交互；\nonPause：失去焦点；onStop：不可见；onRestart：重新启动；onDestroy：销毁回收",
            },
            {
              q: "什么是ANR？为什么网络请求、大文件读取不能放在UI主线程？",
              a: "ANR：Application Not Responding 应用无响应。主线程负责 UI 刷新；耗时操作阻塞主线程，用户无法交互，系统弹出 ANR。",
            },
            {
              q: "简述 Android 中静态注册广播和动态注册广播的区别。",
              a: "静态注册：在 AndroidManifest 中声明，App 未启动也可接收广播；灵活性差，部分广播限制静态接收。 动态注册：代码中 registerReceiver，跟随组件生命周期，组件销毁要反注册；灵活，App 运行时接收。",
            },
            {
              q: "简述显式Intent与隐式Intent的区别和适用场景。",
              a: "显式 Intent：指定目标 Class，本 App 内跳转；隐式 Intent：action/category/data 匹配，调用系统功能、跨应用。",
            },
            { q: "简述SharedPreferences、文件存储、SQLite三种本地持久化方案以及适用场景。", a: "SP：少量配置键值；文件：文本、二进制文件；SQLite：大量结构化数据，支持复杂查询。" },
            {
              q: "简述Activity从打开、按下Home键回到桌面，再切回来，最后关闭页面，依次触发的生命周期方法。",
              a: "打开：onCreate→onStart→onResume；按 Home：onPause→onStop；切回来：onRestart→onStart→onResume；关闭：onPause→onStop→onDestroy",
            },
            {
              q: "简述 Handler 消息机制的组成以及简单工作流程。",
              a: "组成：Handler、Message、MessageQueue、Looper。 流程：子线程发 Message 给 Handler → 消息入队 → Looper 循环取出消息 → Handler 回调 handleMessage 在主线程处理。",
            },
            { q: "简述Intent的作用，以及显式Intent和隐式Intent的使用区别。", a: "Intent：页面跳转、组件通信、携带数据。显式指定 Class 用于内部跳转；隐式靠 action 匹配，调用系统功能。" },
            {
              q: "简述 Android 中 Service 的两种启动方式（startService、bindService）以及各自特点。",
              a: "startService：启动后后台长期运行，调用者和 Service 解绑后仍然运行；bindService：绑定方式，调用者销毁，Service 一般跟着销毁，可以进行通信。",
            },
            { q: "什么是主线程？为什么Android设计规则要求UI操作只能在主线程？", a: "主线程即 UI 线程，App 启动默认线程；UI 控件不是线程安全，多线程并发修改会引发异常，所以统一规定只能主线程更新 UI。" },
            {
              q: "说明 Android 危险权限为什么需要动态申请，以及大致申请流程。",
              a: "目的：保护用户隐私，防止应用私自获取敏感信息； 流程：判断是否已经拥有权限 → 没有则调用 requestPermissions 申请 → 在回调 onRequestPermissionsResult 接收授权结果。",
            },
          ]
        },
      ]
    },
    {
      id: "android-analysis", title: "程序分析题", count: 3,
      groups: [
        {
          id: "android-analysis", type: "short",
          title: "程序分析题", count: 3,
          items: [
            {
              q: "有一段 Android 代码需求：点击按钮，开启子线程使用 HttpURLConnection 请求网络 JSON 天气数据，拿到数据后更新页面上的 TextView 展示天气信息。\n问题：\n（1）直接在子线程里调用 TextView.setText() 会出现什么问题？（3 分）\n（2）请说明正确实现该需求的思路，包含权限、线程、UI 更新要点。（7 分）",
              a: "（1）报错：子线程不能更新 UI，抛出 CalledFromWrongThreadException 异常。\n（2）要点：清单添加 INTERNET 权限；网络请求放到子线程；拿到结果后通过 Handler 切换回主线程；主线程执行 setText 更新 TextView；增加异常捕获，处理网络异常。",
            },
            {
              q: "阅读Java代码：\n```\nIntent intent= new Intent(MainActivity.this, StudentActivity.class);\nBundle bundle = new Bundle();\nbundle.putString(\"stuName\",\"王浩\");\nbundle.putInt(\"stuAge\",19);\nintent.putExtras(bundle);\nstartActivity(intent);\n```\n①说明代码功能（4 分）\n②写出StudentActivity中接收这两个参数的Java代码（6 分）",
              a: "（1）MainActivity 使用显式 Intent 跳转 StudentActivity，Bundle 传递 stuName 字符串、stuAge 整型。\n（2）\n```\nIntent intent = getIntent();\nif(intent != null){\n    Bundle b = intent.getExtras();\n    if(b != null){\n        String name = b.getString(\"stuName\");\n        int age = b.getInt(\"stuAge\");\n    }\n}\n```",
            },
            {
              q: "阅读代码：\n```\nIntent intent = new Intent(MainActivity.this, BookActivity.class);\nBundle bundle = new Bundle();\nbundle.putString(\"bookName\",\"Android开发入门\");\nbundle.putFloat(\"price\",49.9f);\nintent.putExtra(bundle);\nstartActivity(intent);\n```\n①简述代码功能（4 分）\n②写出BookActivity中接收bookName、price的Java代码（6 分）",
              a: "（1）MainActivity 跳转到 BookActivity，直接通过 putExtra 传递 bookName 字符串、price 浮点型。\n（2）\n```\nIntent intent = getIntent();\nif(intent != null){\n    Bundle b = intent.getExtras();\n    if(b != null){\n        String name = b.getString(\"bookName\");\n        float price = b.getFloat(\"price\");\n    }\n}\n```",
            },
          ]
        },
      ]
    },
    {
      id: "android-design", title: "程序设计题", count: 6,
      groups: [
        {
          id: "android-design", type: "short",
          title: "程序设计题", count: 6,
          items: [
            {
              q: "需求：制作登录页面。包含控件：用户名（EditText）、密码（EditText）、登录（Button）。\n逻辑：点击“登录”时，获取输入；如果用户名或密码为空，弹出Toast提示；如果都不为空，则跳转到 HomeActivity。\n要求：①需要哪些基础控件；②简述实现思路；③写出按钮点击核心Java代码。",
              a: "① 控件：EditText 用户名、EditText 密码、Button 登录，外层布局 LinearLayout/ConstraintLayout\n② 思路：布局编写 → findViewById 绑定控件 → 设置点击监听 → 获取文本 trim → 判断空 → Toast 或者跳转\n③\n```\nbtnLogin.setOnClickListener(v->{\n    String name = etName.getText().toString().trim();\n    String pwd = etPwd.getText().toString().trim();\n    if(name.isEmpty()||pwd.isEmpty()){\n        Toast.makeText(this,\"用户名或密码不能为空\",Toast.LENGTH_SHORT).show();\n    }else{\n        startActivity(new Intent(this,HomeActivity.class));\n    }\n});\n```",
            },
            {
              q: "请设计一个简易天气查询 App（Java Android），描述整体方案：组件选择、权限配置、网络请求方案、线程通信方案、JSON 解析方案，同时说明开发中需要规避的风险（ANR、主线程更新 UI、网络权限）。",
              a: "组件：一个 Activity + 布局放按钮、文本；权限：INTERNET；\n网络：HttpURLConnection GET 请求；\n线程：新开子线程请求网络，Handler 切主线程；\n解析：Gson 解析返回 JSON；\n风险：耗时网络不放主线程防 ANR；子线程不更新 UI；适配网络异常。",
            },
            {
              q: "需求：注册页面，包含用户名（EditText）、密码（EditText）、确认密码（EditText）、注册（Button）。\n校验规则：如果用户名、密码为空，Toast提示相应信息；\n如果密码和确认密码不一致，Toast提示相应信息；\n校验全部通过跳转到LoginActivity。\n要求：①需要哪些控件；②简述实现思路；③写出按钮点击核心代码。",
              a: "① 控件：3 个 EditText（用户名、密码、确认密码）、Button 注册\n② 思路：布局绑定控件；点击获取文本；依次判空、判断密码相等；校验通过跳转。\n③\n```\nbtnReg.setOnClickListener(v->{\n    String user = etUser.getText().toString().trim();\n    String p1 = etPwd.getText().toString().trim();\n    String p2 = etPwd2.getText().toString().trim();\n    if(user.isEmpty()||p1.isEmpty()||p2.isEmpty()){\n        Toast.makeText(this,\"信息不能为空\",Toast.LENGTH_SHORT).show();\n    }else if(!p1.equals(p2)){\n        Toast.makeText(this,\"两次密码不一致\",Toast.LENGTH_SHORT).show();\n    }else{\n        startActivity(new Intent(this,LoginActivity.class));\n    }\n});\n```",
            },
            {
              q: "需求：开发一个简单计数功能，界面有一个TextView显示计数数字，两个 Button：“+”按钮、“清零”按钮。点击“+”按钮，数字 + 1；点击“清零”按钮，数字归零。\n要求：①需要哪些控件；②简述实现思路；③写出两个按钮点击事件核心代码。",
              a: "① 控件：TextView、Button（+1）、Button（清零）\n② 思路：定义成员变量 count；加号点击 count++ 赋值给 TextView；清零点击 count=0 赋值。\n③\n```\nprivate int count = 0;\nbtnAdd.setOnClickListener(v->{\n    count++;\n    tvCount.setText(count+\"\");\n});\nbtnClear.setOnClickListener(v->{\n    count = 0;\n    tvCount.setText(count+\"\");\n});\n```",
            },
            {
              q: "需求：使用SharedPreferences实现“记住用户名”功能。打开登录页时，如果之前保存过用户名，自动回显到用户名输入框；登录成功后，保存本次输入的用户名。\n要求：①简述SharedPreferences读写的核心思路；②写出保存用户名、读取用户名的关键代码片段。",
              a: "① 思路：获取 SharedPreferences 对象，Editor 编辑对象；putString 保存；getString 读取；apply 提交。打开页面读取回显；登录成功保存。\n②\n```\n//保存\nSharedPreferences sp = getSharedPreferences(\"user\",MODE_PRIVATE);\nSharedPreferences.Editor editor = sp.edit();\neditor.putString(\"username\",name);\neditor.apply();\n//读取\nString uname = sp.getString(\"username\",\"\");\netName.setText(uname);\n```",
            },
            {
              q: "对比 Android 三种数据存储方式：SharedPreferences、SQLite 数据库、ContentProvider，分别说明各自适用场景、优缺点。",
              a: "SharedPreferences：键值对，适合少量简单配置；优点简单，缺点不适合大量结构化数据；\nSQLite：关系数据库，适合大量结构化数据、复杂查询；支持事务；开销更大；\nContentProvider：跨应用数据共享；封装数据，对外提供统一 Uri 访问；适合不同 App 之间数据交换，本身不是存储，是访问中间层。",
            },
          ]
        },
      ]
    },
  ]
});

/* ------------------------------------------------------------------------
   Web 系统开发与设计 · 5 个题库 · 157 题
   ------------------------------------------------------------------------ */

ExamLibrary.add({
  key: "web",
  title: "Web 系统开发与设计",
  banks: [
    {
      id: "web-single", title: "单选题", count: 45,
      groups: [
        {
          id: "web-single", type: "single",
          title: "单选题", count: 45,
          items: [
            {
              q: "在Servlet中，处理HTTP GET请求的方法是",
              o: ["doPut()", "doGet()", "doDelete()", "doPost()"],
              a: "B",
              e: "Servlet 针对不同 HTTP 方法提供对应处理方法，GET 请求由 doGet() 处理，POST 由 doPost() 处理，PUT 由 doPut() 处理，DELETE 由 doDelete() 处理。",
            },
            {
              q: "以下哪个注解用于将JSON格式的请求体绑定到Java对象",
              o: ["@PathVariable", "@ResponseBody", "@RequestParam", "@RequestBody"],
              a: "D",
              e: "@RequestBody 用于把请求体（如 JSON）反序列化为 Java 对象；@ResponseBody 是把方法返回值写入响应体，@RequestParam 取请求参数，@PathVariable 取路径变量。",
            },
            {
              q: "Spring Boot启动类的核心注解是",
              o: ["@ComponentScan", "@SpringBootApplication", "@EnableWebMvc", "@Configuration"],
              a: "B",
              e: "@SpringBootApplication 是组合注解，由 @SpringBootConfiguration、@EnableAutoConfiguration 和 @ComponentScan 组成，是启动类的核心注解。",
            },
            {
              q: "以下哪个是Spring Boot的配置文件格式",
              o: [".properties", ".yml", "以上都是", ".yaml"],
              a: "C",
              e: "Spring Boot 同时支持 .properties、.yml 和 .yaml 三种配置文件格式，因此选“以上都是”。",
            },
            {
              q: "JSP页面最终会被Web容器翻译成",
              o: ["XML文件", "Java类（Servlet）", "JavaScript文件", "HTML文件"],
              a: "B",
              e: "JSP 页面在第一次被访问时会被 Web 容器翻译成 Java 源文件（即 Servlet），再编译为 class 由容器执行。",
            },
            {
              q: "在MyBatis中，用于防止SQL注入的参数占位符是",
              o: ["#{}", "@{}", "&{}", "${}"],
              a: "A",
              e: "#{} 是预编译占位符，底层使用 PreparedStatement，参数按占位符传入，可有效防止 SQL 注入；${} 是字符串拼接，存在注入风险。",
            },
            {
              q: "在MyBatis-Plus中，继承哪个类可以获得基本的CRUD方法",
              o: ["CommonMapper", "ServiceMapper", "DefaultMapper", "BaseMapper"],
              a: "D",
              e: "MyBatis-Plus 中继承 BaseMapper<T> 即可获得 selectById、insert、updateById、deleteById 等基础 CRUD 方法。",
            },
            {
              q: "Spring框架中，@Autowired注解的作用是",
              o: ["自动注入依赖", "自动生成SQL", "自动提交事务", "自动创建对象"],
              a: "A",
              e: "@Autowired 用于自动注入依赖，按类型从 Spring 容器中匹配并注入对应的 Bean；它不负责生成 SQL、事务提交或创建对象。",
            },
            {
              q: "以下哪个是JSP的四大作用域之一",
              o: ["response", "session", "out", "cookie"],
              a: "B",
              e: "JSP 四大作用域为 page、request、session、application；response 和 out 属于内置对象，但不是作用域。",
            },
            {
              q: "在Spring MVC中，@RequestMapping注解的作用是",
              o: ["设置日志级别", "映射HTTP请求到Controller方法", "定义数据库表结构", "配置数据源"],
              a: "B",
              e: "@RequestMapping 用于建立请求路径与 Controller 处理方法的映射关系，可指定 path、method 等属性。",
            },
            {
              q: "Spring Boot默认的内嵌Web容器是",
              o: ["Undertow", "Netty", "Jetty", "Tomcat"],
              a: "D",
              e: "Spring Boot 的 spring-boot-starter-web 默认内嵌 Tomcat 作为 Web 容器，也可替换为 Jetty 或 Undertow。",
            },
            {
              q: "MyBatis-Plus中，@TableName 注解的作用是",
              o: ["指定索引", "指定主键字段", "指定数据库表名", "指定字段类型"],
              a: "C",
              e: "@TableName 用于指定实体类对应的数据库表名；指定主键字段用 @TableId，指定字段名用 @TableField。",
            },
            {
              q: "以下哪个是JSP的内置对象",
              o: ["session", "request", "以上都是", "response"],
              a: "C",
              e: "session、request、response 都是 JSP 内置对象，因此选“以上都是”。",
            },
            {
              q: "在MyBatis中，动态SQL的 <if> 标签用于",
              o: ["条件判断", "定义SQL片段", "循环遍历集合", "排序"],
              a: "A",
              e: "<if> 用于条件判断，满足条件时才拼接该段 SQL；<foreach> 用于循环遍历集合，<sql> 用于定义可复用 SQL 片段。",
            },
            {
              q: "在Spring MVC中，@PathVariable 注解的作用是",
              o: ["获取JSON请求体", "获取请求参数", "获取Cookie", "获取路径中的变量"],
              a: "D",
              e: "@PathVariable 用于获取 URL 路径中占位符对应的变量值，如 /user/{id} 中的 id。",
            },
            {
              q: "在Servlet中，处理HTTP POST请求的方法是",
              o: ["doGet()", "doHead()", "doDelete()", "doPost()"],
              a: "D",
              e: "POST 请求由 doPost() 处理；doGet() 处理 GET，doHead() 处理 HEAD，doDelete() 处理 DELETE。",
            },
            {
              q: "在JSP中，使用EL表达式输出变量值的语法是",
              o: ["<%= var %>", "${var}", "#{var}", "@{var}"],
              a: "B",
              e: "EL 表达式语法为 ${var}，用于在 JSP 中输出变量值；<%= %> 是脚本表达式，不是 EL。",
            },
            {
              q: "以下哪个是Spring Boot中用于定义RESTful接口的注解",
              o: ["@Service", "@RestController", "@Controller", "@Repository"],
              a: "B",
              e: "@RestController 用于定义 RESTful 接口，方法返回值直接作为响应体（通常为 JSON）。",
            },
            {
              q: "在Spring Boot中，配置数据库连接信息的文件通常是",
              o: ["application.yml", "pom.xml", "logback.xml", "web.xml"],
              a: "A",
              e: "数据库连接信息（url、username、password、driver）通常配置在 application.yml 或 application.properties；pom.xml 管依赖，logback.xml 管日志。",
            },
            {
              q: "Spring中，@Transactional 注解用于",
              o: ["声明事务", "配置数据源", "映射请求", "依赖注入"],
              a: "A",
              e: "@Transactional 用于声明事务，可指定 rollbackFor、propagation 等属性。",
            },
            {
              q: "在Web应用中，Filter的主要作用是什么？",
              o: ["管理数据库连接", "实现业务逻辑", "处理用户请求和响应", "拦截请求并进行预处理或后处理"],
              a: "D",
              e: "Filter 位于请求到达 Servlet 之前、响应返回客户端之前，可对请求和响应做预处理或后处理，如编码设置、登录校验、日志记录。",
            },
            {
              q: "以下哪个作用域的数据可以被同一会话中的多个请求共享",
              o: ["pageContext", "session", "request", "application"],
              a: "B",
              e: "session 作用域覆盖一次用户会话，同一会话内的多个请求可以共享其中的数据。",
            },
            {
              q: "以下哪种会话技术是在服务器端保存用户状态信息的？",
              o: ["Cookie", "隐藏表单域", "Session", "URL重写"],
              a: "C",
              e: "Session 把用户状态保存在服务器端，客户端只保存 JSESSIONID；Cookie、隐藏表单域、URL 重写都属于客户端保存状态的方式。",
            },
            {
              q: "Spring中，@Component注解的作用是",
              o: ["配置数据库连接", "映射HTTP请求", "声明事务", "声明一个Spring管理的Bean"],
              a: "D",
              e: "@Component 用于把普通类声明为 Spring 管理的 Bean，@Controller、@Service、@Repository 是其细分注解。",
            },
            {
              q: "Servlet的 init() 方法在什么时候被调用",
              o: ["Servlet第一次被加载时", "容器关闭时", "每次请求到达时", "从不调用"],
              a: "A",
              e: "init() 在 Servlet 第一次被加载（实例化之后）时调用一次，用于初始化；destroy() 在容器关闭时调用。",
            },
            {
              q: "在JSP中，用于循环遍历集合的JSTL标签是",
              o: ["<c:choose>", "<c:forEach>", "<c:if>", "<c:set>"],
              a: "B",
              e: "<c:forEach> 用于循环遍历集合；<c:choose> 多分支选择，<c:if> 条件判断，<c:set> 设置变量。",
            },
            {
              q: "在MyBatis中，<select>标签中 resultType 属性的作用是",
              o: ["指定返回值类型", "指定数据库驱动", "指定传入参数类型", "指定SQL类型"],
              a: "A",
              e: "resultType 指定查询结果的映射类型（返回值的类型）；参数类型由 parameterType 指定。",
            },
            {
              q: "Spring Boot中，以下哪个注解用于开启自动配置",
              o: ["@EnableAutoConfiguration", "@EnableTransactionManagement", "@EnableScheduling", "@EnableWebMvc"],
              a: "A",
              e: "@EnableAutoConfiguration 用于开启 Spring Boot 自动配置，@SpringBootApplication 已包含该注解。",
            },
            {
              q: "Spring中，@Service 注解通常标注在",
              o: ["Service实现类上", "实体类上", "Controller类上", "Mapper接口上"],
              a: "A",
              e: "@Service 标注在业务层 Service 实现类上，声明其为 Spring 管理的业务 Bean；Controller 用 @Controller，Mapper 接口用 @Mapper，实体类一般不加该注解。",
            },
            {
              q: "关于Spring IoC（控制反转），以下说法错误的是",
              o: ["IoC只能通过XML配置实现", "IoC可以通过注解实现", "IoC可以降低类之间的耦合度", "IoC将对象的创建交给Spring容器管理"],
              a: "A",
              e: "IoC 既可以通过 XML 配置，也可以通过注解（@Component 等）和 Java 配置类实现，并非只能用 XML；B、C、D 均为 IoC 的正确表述。",
            },
            {
              q: "在Spring MVC中，@ResponseBody 注解的作用是",
              o: ["返回JSON数据", "重定向到另一个URL", "转发到另一个页面", "返回页面视图"],
              a: "A",
              e: "@ResponseBody 将方法返回值直接写入响应体，配合消息转换器可返回 JSON 数据；返回页面视图由视图解析器处理，重定向/转发通过视图名或 RedirectView 实现。",
            },
            {
              q: "在Servlet中，doPost() 方法接收的第一个参数类型是",
              o: ["ServletContext", "HttpServletResponse", "HttpSession", "HttpServletRequest"],
              a: "D",
              e: "doGet/doPost 的签名为 (HttpServletRequest request, HttpServletResponse response)，第一个参数是请求对象 HttpServletRequest。",
            },
            {
              q: "Cookie默认存储在",
              o: ["数据库", "客户端浏览器", "服务器端", "内存中"],
              a: "B",
              e: "Cookie 由服务器生成、保存在客户端浏览器中，随请求回传服务器；Session 才是存储在服务器端的会话技术。",
            },
            {
              q: "在JSP中，使用 <jsp:forward> 标签可以实现",
              o: ["页面包含", "页面转发", "页面刷新", "页面重定向"],
              a: "B",
              e: "<jsp:forward> 实现服务器端页面转发（forward）；页面包含用 <jsp:include>，页面重定向是 sendRedirect。",
            },
            {
              q: "在MyBatis中，<insert> 标签中 useGeneratedKeys=\"true\" 的作用是",
              o: ["自动获取数据库生成的主键", "使用自定义主键", "设置主键默认值", "禁用主键"],
              a: "A",
              e: "useGeneratedKeys=\"true\" 配合 keyProperty，可把数据库自增生成的主键回填到插入对象的对应属性上。",
            },
            {
              q: "以下关于Spring Boot配置文件 application.yml 的说法，错误的是",
              o: ["支持层级结构", "支持多环境配置", "可以配置 server.port 修改端口", "不支持自定义属性"],
              a: "D",
              e: "application.yml 支持层级结构、多环境配置和 server.port 端口配置；也支持自定义属性，可通过 @Value 或 @ConfigurationProperties 读取，故 D 错。",
            },
            {
              q: "关于请求转发（forward）和重定向（sendRedirect），以下说法错误的是",
              o: ["重定向可以通过request传递数据", "重定向会产生两次请求", "转发可以通过request传递数据", "转发是服务器内部行为，地址栏不变"],
              a: "A",
              e: "重定向是浏览器发起的新请求，两次请求之间 request 域不共享，不能通过 request 传递数据；转发是服务器内部行为，可通过 request 传数据、地址栏不变。",
            },
            {
              q: "在JSP中，<c:if> 标签的test属性用于",
              o: ["指定判断条件", "指定循环次数", "指定变量名", "指定输出格式"],
              a: "A",
              e: "<c:if test=\"条件\"> 中的 test 属性用于指定判断表达式，条件成立时才执行标签体内容；指定循环次数用 <c:forEach> 的 begin/end，指定变量名用 var。",
            },
            {
              q: "Session对象的默认超时时间通常为",
              o: ["30分钟", "15分钟", "60分钟", "永不过期"],
              a: "A",
              e: "HttpSession 的默认失效时间由 Web 容器设定，通常为 30 分钟，可通过 web.xml 或 server.servlet.session.timeout 修改。",
            },
            {
              q: "Spring中，@Repository 注解通常标注在",
              o: ["DAO/Mapper类上", "实体类上", "Controller类上", "Service类上"],
              a: "A",
              e: "@Repository 标注在持久层（DAO/Mapper）实现类上，用于声明数据访问层 Bean，并能把数据库异常转换为 Spring 的 DataAccessException；控制器用 @Controller，业务层用 @Service，实体类一般不加注解。",
            },
            {
              q: "在Spring MVC中，@GetMapping 是以下哪个注解的组合",
              o: ["@RequestMapping + GET方法", "@ResponseBody + GET方法", "@RequestMapping + POST方法", "@PostMapping + GET方法"],
              a: "A",
              e: "@GetMapping 等价于 @RequestMapping(method = RequestMethod.GET)，是只处理 GET 请求的快捷组合注解；@PostMapping 则对应 POST 方法。",
            },
            {
              q: "Spring Boot中，内嵌Servlet容器默认的端口号是",
              o: ["3306", "8080", "8081", "80"],
              a: "B",
              e: "Spring Boot 内嵌 Tomcat 默认端口为 8080，可通过 application.yml 中的 server.port 修改；3306 是 MySQL 默认端口，80 是 HTTP 默认端口。",
            },
            {
              q: "在MyBatis中，<delete> 标签的id属性必须与Mapper接口中的（ ）一致",
              o: ["包名", "类名", "方法名", "变量名"],
              a: "C",
              e: "XML 中语句的 id 必须与 Mapper 接口中对应的方法名一致，MyBatis 依靠 namespace + id 找到接口方法并绑定 SQL。",
            },
            {
              q: "以下关于Session和Cookie的说法，正确的是",
              o: ["Session依赖于Cookie来传递JSESSIONID", "Cookie只能存储英文字符，不能存储中文", "Cookie存储在服务器端，Session存储在客户端", "关闭浏览器后，Cookie立即被销毁"],
              a: "A",
              e: "Session 由服务器创建，会话标识 JSESSIONID 默认通过 Cookie 在客户端与服务器之间传递；Cookie 可存储中文（需编码），Cookie 存客户端、Session 存服务器端，故 B、C 错；只有未设置 Max-Age 的会话级 Cookie 才随浏览器关闭而失效，D 表述不成立。",
            },
            {
              q: "在Java Web开发中，Servlet的主要作用是什么？",
              o: ["实现前端页面的动态效果", "用于部署Web应用到服务器", "负责处理客户端的HTTP请求并生成响应", "用于数据库连接和事务管理"],
              a: "C",
              e: "Servlet 运行在服务器端，负责接收客户端 HTTP 请求、调用业务逻辑处理并生成响应；页面动态效果由前端技术实现，部署由容器负责，数据库访问由 DAO/ORM 框架负责。",
            },
          ]
        },
      ]
    },
    {
      id: "web-judge", title: "判断题", count: 40,
      groups: [
        {
          id: "web-judge", type: "judge",
          title: "判断题", count: 40,
          items: [
            {
              q: "请求转发（forward）会导致浏览器的地址栏URL发生变化。",
              a: false,
              e: "请求转发（forward）是服务器内部行为，只产生一次请求，浏览器地址栏 URL 不会变化；会导致地址栏变化的是重定向。",
            },
            { q: "数据库连接池可以提高数据库访问效率。", a: true, e: "连接池预先创建并复用连接，避免频繁创建、销毁连接的开销，从而提升数据库访问效率。" },
            {
              q: "在Spring Boot中，静态资源默认存放在 src/main/resources/templates/ 目录下。",
              a: false,
              e: "templates 是模板文件（如 Thymeleaf）的默认目录；静态资源默认从 classpath:/static/、/public/、/resources/ 等目录加载。",
            },
            { q: "Spring Boot中 @Transactional 注解可以管理事务。", a: true, e: "@Transactional 是声明式事务注解，可基于 AOP 为方法或类统一管理事务的提交与回滚。" },
            { q: "Session对象可以跨多个请求共享数据。", a: true, e: "Session 代表一次用户会话，在同一次会话内的多次请求之间可以共享数据。" },
            { q: "Spring的IoC容器可以管理对象的创建和销毁。", a: true, e: "IoC 容器负责 Bean 的实例化、依赖注入、初始化以及容器关闭时的销毁，实现了对象生命周期的统一管理。" },
            {
              q: "HttpSession会话对象的默认失效时间是30分钟，该时间可以通过web.xml中的标签进行配置。",
              a: true,
              e: "HttpSession 的默认失效时间由 Web 容器设定，通常为 30 分钟，开发者可以通过 web.xml 中的标签（单位为分钟）修改会话的失效时间。",
            },
            {
              q: "@RestController 是 @Controller 和 @ResponseBody 的组合注解。",
              a: true,
              e: "@RestController 等于 @Controller 加 @ResponseBody，方法返回值直接写入响应体。",
            },
            {
              q: "在MyBatis中，<select> 标签必须配置 resultType 或 resultMap。",
              a: true,
              e: "<select> 必须指定结果映射方式，即 resultType 或 resultMap，否则 MyBatis 无法把结果集映射为 Java 对象。",
            },
            {
              q: "Spring Boot项目必须部署到外置Tomcat才能运行。",
              a: false,
              e: "Spring Boot 内嵌 Tomcat 等 Web 容器，打包后可直接通过 java -jar 运行，无需部署到外置 Tomcat。",
            },
            { q: "Spring Boot中 @Autowired 可以自动注入Bean。", a: true, e: "@Autowired 可自动注入 Spring 容器中的 Bean，实现依赖注入。" },
            { q: "Cookie存储在服务器端，Session存储在客户端。", a: false, e: "Cookie 存储在客户端浏览器，Session 存储在服务器端，题干说法正好相反。" },
            { q: "Spring的AOP可以实现日志记录、权限控制等横切功能。", a: true, e: "AOP 可把日志、权限校验等横切关注点抽取为切面，织入目标方法前后。" },
            {
              q: "在Spring Boot中，Thymeleaf模板文件默认存放在 src/main/resources/static/ 目录下。",
              a: false,
              e: "Thymeleaf 模板默认放在 src/main/resources/templates/，static 目录用于存放静态资源。",
            },
            { q: "重定向（sendRedirect）会导致浏览器的地址栏URL发生变化。", a: true, e: "重定向让浏览器重新发起请求，地址栏会变为重定向的目标地址。" },
            { q: "MyBatis的Mapper接口不需要手动实现，由框架生成代理对象。", a: true, e: "MyBatis 通过 JDK 动态代理为 Mapper 接口生成代理对象，无需手写实现类。" },
            { q: "Spring的依赖注入（DI）可以降低类之间的耦合度。", a: true, e: "依赖注入把对象的依赖由容器注入，而不是在类内部直接创建，从而降低耦合度。" },
            { q: "在Web开发中，会话（Session）是存储在客户端的。", a: false, e: "Session 保存在服务器端，客户端仅通过 JSESSIONID 标识会话。" },
            {
              q: "@GetMapping 是 @RequestMapping(method = RequestMethod.GET) 的简写。",
              a: true,
              e: "@GetMapping 是 @RequestMapping(method = RequestMethod.GET) 的组合注解简写，@PostMapping 等同理。",
            },
            { q: "application作用域的数据在同一会话中共享。", a: false, e: "application 作用域对整个 Web 应用有效，生命周期随应用启动到关闭，并非仅同一会话内共享。" },
            {
              q: "Spring Boot的静态资源默认支持从 classpath:/static/ 目录加载。",
              a: true,
              e: "Spring Boot 默认从 classpath:/static/、/public/、/resources/ 等目录加载静态资源。",
            },
            { q: "Servlet的 destroy() 方法在容器正常关闭时被调用。", a: true, e: "容器正常关闭、卸载 Servlet 时会调用 destroy() 一次，用于释放资源。" },
            { q: "Spring MVC中 @ResponseBody 可以返回JSON数据。", a: true, e: "@ResponseBody 将方法返回值直接写入响应体，配合消息转换器可返回 JSON 数据。" },
            {
              q: "在JSP中，使用 <%! %> 可以编写java代码。",
              a: true,
              e: "<%! %> 是 JSP 声明脚本，用于声明类的成员变量和方法，属于 Java 代码；<%= %> 是输出表达式，<% %> 是普通脚本片段。",
            },
            { q: "在MyBatis中，${} 可以防止SQL注入攻击。", a: false, e: "${} 是字符串拼接，不经过预编译，无法防止 SQL 注入；防注入应使用 #{}。" },
            { q: "在 application.yml 中，可以通过 server.port 修改启动端口。", a: true, e: "server.port 用于指定内嵌容器的启动端口，如 server.port: 8080。" },
            { q: "Spring MVC中 Model 对象可以在Controller和视图间传递数据。", a: true, e: "Model 用于封装要传给视图的数据，Controller 写入 Model，视图渲染时取出展示。" },
            { q: "application作用域的数据在整个应用运行期间有效。", a: true, e: "application 作用域随应用启动到关闭，整个 Web 应用共享其中的数据。" },
            { q: "request作用域的数据在一次请求（含转发）中有效。", a: true, e: "request 域覆盖一次请求，转发在服务器内部完成，仍属同一请求，数据可共享；重定向则失效。" },
            {
              q: "Spring Boot内嵌的Tomcat可以通过配置文件修改端口号。",
              a: true,
              e: "在 application.yml/properties 中配置 server.port 即可修改内嵌 Tomcat 的端口。",
            },
            {
              q: "在MyBatis中，<foreach> 标签用于循环遍历集合。",
              a: true,
              e: "<foreach> 用于遍历集合或数组，常用于 in 条件批量操作，可配置 collection、item、separator 等属性。",
            },
            { q: "application.yml 中不支持自定义属性的配置。", a: false, e: "yml 支持自定义属性，通过 @Value 或 @ConfigurationProperties 即可读取。" },
            {
              q: "在MyBatis中，resultMap 用于处理实体类属性与表字段不一致的情况。",
              a: true,
              e: "resultMap 通过 <result>/<id> 映射，可解决属性名与列名不一致、复杂对象关联等问题。",
            },
            {
              q: "MyBatis-Plus的 BaseMapper 提供了 insert()、deleteById() 等基本方法。",
              a: true,
              e: "BaseMapper 内置 insert、deleteById、updateById、selectById、selectList 等通用 CRUD 方法。",
            },
            {
              q: "@Autowired 注解默认按照类型进行自动装配，配合 @Qualifier 可以按名称装配。",
              a: true,
              e: "@Autowired 默认按类型装配，当同类型存在多个 Bean 时可配合 @Qualifier 按名称指定，该表述正确。",
            },
            { q: "数据库连接池的作用是减少频繁创建和销毁数据库连接的开销，提高系统性能。", a: true, e: "连接池预先创建并复用连接，避免每次请求都新建、销毁连接，从而降低开销、提升性能。" },
            {
              q: "Filter过滤器只能在请求到达Servlet之前对请求进行拦截处理，无法对响应进行处理。",
              a: false,
              e: "Filter 在请求到达 Servlet 之前和响应返回客户端之前都可拦截，既能预处理请求，也能后处理响应（如编码设置、日志记录）。",
            },
            {
              q: "重定向（sendRedirect）会产生两次请求，且地址栏会发生变化。",
              a: true,
              e: "重定向由服务器返回 302 让浏览器重新发起请求，共两次请求，地址栏 URL 随之改变；转发才是服务器内部行为、地址栏不变。",
            },
            {
              q: "@SpringBootApplication 注解包含了 @Configuration、@EnableAutoConfiguration 和 @ComponentScan 三个子注解。",
              a: true,
              e: "@SpringBootApplication 是组合注解，包含 @SpringBootConfiguration（内含 @Configuration）、@EnableAutoConfiguration、@ComponentScan。",
            },
            { q: "JSP页面最终会被Web容器翻译成HTML文件。", a: false, e: "JSP 最终被翻译成 Java 类（Servlet）再编译执行，输出给浏览器的才是 HTML 文本；翻译对象不是 HTML 文件。" },
          ]
        },
      ]
    },
    {
      id: "web-multi", title: "多选题", count: 22,
      groups: [
        {
          id: "web-multi", type: "multi",
          title: "多选题", count: 22,
          items: [
            {
              q: "以下关于Spring Boot多环境配置的说法，正确的有",
              o: ["可以创建 application-prod.yml", "通过 spring.profiles.active 激活", "可以创建 application-dev.yml", "只能有一个配置文件"],
              a: "ABC",
              e: "可通过 application-dev.yml、application-prod.yml 等多个 profile 配置文件区分环境，并用 spring.profiles.active 激活指定环境；配置文件可以存在多个，故 D 错。",
            },
            {
              q: "关于Session的销毁方式，以下说法正确的有",
              o: ["服务器关闭后Session立即销毁", "Session超时后自动销毁", "关闭浏览器后Session立即销毁", "调用 session.invalidate() 手动销毁"],
              a: "ABD",
              e: "服务器关闭、会话超时、调用 session.invalidate() 都会销毁 Session；仅关闭浏览器不会立即销毁服务端 Session（仅可能导致客户端 JSESSIONID 丢失），故 C 错。",
            },
            {
              q: "以下属于JSP内置对象的有",
              o: ["session", "application", "response", "request"],
              a: "ABCD",
              e: "JSP 九大内置对象包括 request、response、session、application、out、page、pageContext、config、exception，四项均为内置对象。",
            },
            {
              q: "关于MyBatis的Mapper接口开发，以下说法正确的有",
              o: ["Mapper接口方法可以重载", "Mapper接口不需要手动实现类", "XML中 namespace必须等于接口全限定名", "XML中 id 必须等于接口方法名"],
              a: "BCD",
              e: "Mapper 接口由 MyBatis 通过 JDK 动态代理生成实现类，无需手动实现；XML 的 namespace 必须等于接口全限定名，id 必须等于方法名。接口方法不能重载，因为 id 与方法名一一对应，故 A 错。",
            },
            {
              q: "关于请求转发（forward）和重定向（sendRedirect），以下说法正确的有",
              o: ["转发可以通过request传递数据", "重定向会产生两次请求", "转发是服务器内部行为，地址栏不变", "重定向可以通过request传递数据"],
              a: "ABC",
              e: "转发只产生一次请求，可通过 request 域传递数据，地址栏不变；重定向产生两次请求，地址栏改变，且无法通过 request 传数据，故 D 错。",
            },
            {
              q: "关于Cookie和Session，以下说法正确的有",
              o: ["Session存储在服务器端", "Session依赖Cookie传递JSESSIONID", "Cookie可以存储任意Java对象", "Cookie存储在客户端浏览器"],
              a: "ABD",
              e: "Session 存服务器端、依赖 Cookie 传 JSESSIONID、Cookie 存客户端，三项正确；Cookie 只能保存字符串，不能存任意 Java 对象，故 C 错。",
            },
            {
              q: "关于Servlet中 HttpServletRequest 对象，以下说法正确的有",
              o: ["getParameter() 用于获取请求参数", "getSession() 用于获取当前会话", "setAttribute() 用于存储请求级数据", "getRequestDispatcher() 用于获取请求转发器"],
              a: "ABCD",
              e: "getParameter 取参数、getSession 取会话、setAttribute 存请求级数据、getRequestDispatcher 获取转发器，四项均正确。",
            },
            {
              q: "关于Spring IoC（控制反转），以下说法正确的有",
              o: ["IoC只能通过XML配置实现", "IoC可以通过注解实现", "IoC可以降低类之间的耦合度", "IoC将对象的创建交给Spring容器管理"],
              a: "BCD",
              e: "IoC 支持 XML 配置和注解两种方式，能降低耦合度，并把对象创建交给容器，故 A 错其余正确。",
            },
            {
              q: "以下关于MyBatis中 resultType 和 resultMap 的说法，正确的有",
              o: ["resultMap 适用于字段名与属性名不一致的情况", "resultType 可以处理一对多关联映射", "resultType 适用于字段名与属性名一致的情况", "resultMap 可以处理一对多关联映射"],
              a: "ACD",
              e: "resultMap 可处理字段名与属性名不一致及一对多、多对一等关联映射；resultType 只适用于字段名与属性名一致的情况，无法处理关联映射，故 B 错。",
            },
            {
              q: "以下关于Spring Boot的说法，正确的有",
              o: ["Spring Boot项目可以直接通过 java -jar 运行", "Spring Boot内嵌Tomcat容器", "Spring Boot可以简化XML配置", "Spring Boot必须部署到外置Tomcat"],
              a: "ABC",
              e: "Spring Boot 支持 java -jar 直接运行、内嵌 Tomcat、简化 XML 配置，三项正确；D 项与内嵌容器的事实矛盾。",
            },
            {
              q: "关于JSP的四大作用域，以下说法正确的有",
              o: ["application作用范围仅当前会话有效", "pageContext作用范围最小，仅当前页面有效", "session作用范围是一个用户会话", "request作用范围是一次请求（含转发）"],
              a: "BCD",
              e: "pageContext 范围最小仅当前页面，session 覆盖一次会话，request 覆盖一次请求（含转发）；application 是整个 Web 应用共享，不是单个会话，故 A 错。",
            },
            {
              q: "以下属于Spring常用注解的有",
              o: ["@Autowired", "@Component", "@Controller", "@Service"],
              a: "ABCD",
              e: "@Autowired、@Component、@Controller、@Service 都是 Spring 常用注解，分别用于依赖注入与组件声明。",
            },
            {
              q: "关于MyBatis中 #{} 和 ${} 的区别，以下说法正确的有",
              o: ["${} 是字符串拼接，存在SQL注入风险", "${} 适用于传入表名、列名", "#{} 适用于传入参数值", "#{} 采用预编译机制，防止SQL注入"],
              a: "ABCD",
              e: "#{} 是预编译占位符，以 ? 传参防注入，适合传入参数值；${} 是字符串拼接，有注入风险，但动态表名、列名、排序字段等场景只能用 ${}。四项均正确。",
            },
            {
              q: "在Servlet中，获取请求参数可以使用哪些方法？",
              o: ["request.getParameterValues(String name)", "request.getParameter(String name)", "request.getParameterMap()", "request.getAttribute(String name)"],
              a: "ABC",
              e: "getParameter 取单值、getParameterValues 取多值、getParameterMap 取全部参数；getAttribute 读取的是请求域属性（setAttribute 存入），不是请求参数。",
            },
            {
              q: "以下关于Spring MVC核心组件的说法，正确的有",
              o: ["HandlerAdapter 负责执行处理器", "ViewResolver 负责解析视图", "DispatcherServlet 是前端控制器", "HandlerMapping 负责查找处理器"],
              a: "ABCD",
              e: "DispatcherServlet 统一接收请求，HandlerMapping 按映射找到处理器，HandlerAdapter 调用处理器，ViewResolver 解析视图，四项描述均正确。",
            },
            {
              q: "关于 @Autowired 注解，以下说法正确的有",
              o: ["配合 @Qualifier 可以按名称注入", "可以标注在属性、构造方法、setter方法上", "默认按类型自动注入", "只能标注在属性上"],
              a: "ABC",
              e: "@Autowired 默认按类型注入，配合 @Qualifier 可按名称注入；可标注在属性、构造方法、setter 方法上，并非只能标属性，故 D 错。",
            },
            {
              q: "关于Servlet的doGet()和doPost()方法，下列说法正确的有哪些？",
              o: ["doGet()请求的参数会显示在URL中", "doPost()方法用于处理POST请求", "doPost()请求的参数大小没有限制", "doGet()方法用于处理GET请求"],
              a: "ABD",
              e: "GET 请求参数附在 URL 后、由 doGet 处理；POST 请求由 doPost 处理，参数放在请求体中；POST 参数大小同样受容器/服务器限制，并非无限制，故 C 错。",
            },
            {
              q: "以下属于Spring MVC接收请求参数的注解有",
              o: ["@ResponseBody", "@RequestParam", "@RequestBody", "@PathVariable"],
              a: "BCD",
              e: "@RequestParam 取请求参数、@RequestBody 取请求体、@PathVariable 取路径变量，均用于接收请求数据；@ResponseBody 是把返回值写入响应体，属于输出，不是接收参数。",
            },
            {
              q: "以下关于@RequestMapping注解的说法，正确的有",
              o: ["可以指定请求方法（GET/POST等）", "可以标注在类上", "可以标注在方法上", "只能处理GET请求"],
              a: "ABC",
              e: "@RequestMapping 可通过 method 属性限定请求方法，既可标注在类上定义路径前缀，也可标注在方法上定义具体映射；它不限于 GET，可处理多种请求方法，故 D 错。",
            },
            {
              q: "关于@SpringBootApplication注解，以下说法正确的有",
              o: ["包含@EnableAutoConfiguration", "包含@Configuration", "是组合注解", "包含@ComponentScan"],
              a: "ABCD",
              e: "@SpringBootApplication 是组合注解，由 @SpringBootConfiguration（内含 @Configuration）、@EnableAutoConfiguration、@ComponentScan 三个注解组成，四项均正确。",
            },
            {
              q: "关于JSP中的EL表达式${}，以下说法正确的有",
              o: ["可以调用对象的getter方法", "可以直接输出变量的值", "支持算术运算和逻辑运算", "EL表达式可以替代所有Java脚本"],
              a: "ABC",
              e: "EL 可通过 ${user.name} 访问属性（实际调用 getter）、直接输出变量值、支持算术与逻辑运算；但它不能代替 Java 脚本，复杂逻辑仍需脚本片段或标签库，故 D 错。",
            },
            {
              q: "以下属于Spring MVC处理流程步骤的有",
              o: ["HandlerAdapter执行Controller", "HandlerMapping查找Controller", "请求到达DispatcherServlet", "ViewResolver解析视图"],
              a: "ABCD",
              e: "典型流程：请求到达 DispatcherServlet → HandlerMapping 查找处理器 → HandlerAdapter 调用 Controller → 返回 ModelAndView → ViewResolver 解析视图并渲染响应，四项均为流程步骤。",
            },
          ]
        },
      ]
    },
    {
      id: "web-blank", title: "填空题", count: 18,
      groups: [
        {
          id: "web-blank", type: "blank",
          title: "填空题", count: 18,
          items: [
            {
              q: "在Spring MVC中，包含视图和模型（Model）的对象是______。",
              a: [["ModelAndView"]],
              e: "ModelAndView 同时持有视图名称（View）和模型数据（Model），是 Spring MVC 中控制器返回视图与数据的载体。",
            },
            {
              q: "Servlet的doPost()方法中，获取请求参数的代码是 request.______(\"username\")。",
              a: [["getParameter"]],
              e: "request.getParameter(\"username\") 用于获取指定名称的请求参数值，返回字符串。",
            },
            { q: "JSTL的 <c:______> 标签用于遍历集合。", a: [["forEach"]], e: "<c:forEach> 用于遍历集合或数组；<c:if> 做条件判断，<c:choose> 做多分支选择。" },
            {
              q: "在Servlet中，doGet()方法的两个参数类型分别是____和____。",
              a: [["HttpServletRequest"], ["HttpServletResponse"]],
              e: "doGet 方法签名为 doGet(HttpServletRequest request, HttpServletResponse response)，分别代表请求对象和响应对象。",
            },
            {
              q: "MyBatis的Mapper XML文件中，<select>标签的 id 属性必须与Mapper接口中的______名一致。",
              a: [["方法"]],
              e: "Mapper XML 中 <select> 的 id 必须与接口方法名一致，MyBatis 才能把方法与 SQL 绑定。",
            },
            {
              q: "在Spring MVC中，将Controller方法返回值直接写入HTTP响应体的注解是 @______。",
              a: [["ResponseBody"]],
              e: "@ResponseBody 表示方法返回值直接写入 HTTP 响应体（如 JSON、文本），不进行视图跳转。",
            },
            {
              q: "在Spring MVC中，Model 对象用于在Controller和______之间传递数据。",
              a: [["View"]],
              e: "Model 用于在 Controller 中封装数据并传给 View（视图）渲染，也可通过 addAttribute 添加属性。",
            },
            {
              q: "在Servlet中，通过______对象的getSession()方法可以获取或创建Session对象。",
              a: [["request"]],
              e: "在Servlet中，HttpServletRequest对象提供了getSession()方法，用于获取当前请求关联的Session对象。若Session不存在，参数为true时会创建新Session（默认），参数为false时返回null。",
            },
            {
              q: "MyBatis的Mapper接口中，方法名必须与XML中的______属性一致。",
              a: [["id"]],
              e: "XML 中语句的 id 必须等于 Mapper 接口的方法名，namespace 对应接口全限定名。",
            },
            {
              q: "Servlet中，HttpServletResponse 对象的 sendRedirect() 方法用于实现______（填转发/重定向）。",
              a: [["重定向"]],
              e: "sendRedirect() 实现重定向，浏览器会重新发起请求且地址栏改变；转发用 request.getRequestDispatcher().forward()。",
            },
            { q: "JSTL中，<c:if> 标签的______属性用于指定判断条件。", a: [["test"]], e: "<c:if test=\"条件\"> 用于条件判断，条件成立时才执行标签体内容。" },
            {
              q: "在Spring MVC中，使用 @______ 注解可以将Model中的数据自动填充到方法参数中。",
              a: [["ModelAttribute"]],
              e: "@ModelAttribute 可把 Model 中的属性绑定到方法参数，实现数据自动填充。",
            },
            {
              q: "MyBatis中，<mapper> 标签的 namespace 属性必须等于______的全限定名。",
              a: [["Mapper接口"]],
              e: "namespace 绑定 Mapper 接口的全限定名，MyBatis 据此找到对应接口并生成代理对象。",
            },
            {
              q: "在Spring MVC中，@______注解可以标注在类或方法上，用于设置请求映射的路径前缀。",
              a: [["RequestMapping"]],
              e: "@RequestMapping 标注在类上定义路径前缀，方法上定义具体映射路径。",
            },
            {
              q: "在Servlet中，处理GET请求的方法名是______，处理POST请求的方法名是______。",
              a: [["doGet"], ["doPost"]],
              e: "Servlet 中 doGet() 处理 GET 请求，doPost() 处理 POST 请求。",
            },
            {
              q: "JSTL中，<c:choose> 标签配合 <c:when> 和 <c:______> 实现多条件判断。",
              a: [["otherwise"]],
              e: "<c:choose> 内用 <c:when> 做条件分支，全部条件不满足时由 <c:otherwise> 兜底。",
            },
            {
              q: "在Servlet中，HttpServletRequest对象的getParameter()方法用于获取______参数。",
              a: [["请求"]],
              e: "request.getParameter(\"name\") 用于获取请求参数（表单字段或 URL 查询串）的值，返回字符串。",
            },
            {
              q: "MyBatis的Mapper XML文件中，<update>标签用于执行______操作。",
              a: [["更新"]],
              e: "MyBatis 映射文件中，<select> 对应查询、<insert> 对应插入、<update> 对应更新、<delete> 对应删除。",
            },
          ]
        },
      ]
    },
    {
      id: "web-short", title: "简答题", count: 32,
      groups: [
        {
          id: "web-short", type: "short",
          title: "简答题", count: 32,
          items: [
            {
              q: "简述转发（forward）和重定向（sendRedirect）的两个主要区别。",
              a: "转发是服务器内部行为，地址栏不变；重定向是客户端行为，地址栏变化\n转发只有一次请求；重定向有两次请求\n转发可以通过request传递数据；重定向不能",
            },
            {
              q: "编写一个简单的Servlet（HelloServlet），要求：1. 使用 @WebServlet(\"/hello\") 注解配置映射路径；2. 在 doGet() 方法中接收一个名为 name 的请求参数；3. 如果 name 不为空，输出 \"Hello, [name]!\"；4. 如果 name 为空，输出 \"Hello, Guest!\"。",
              a: "```\n@WebServlet(\"/hello\")\t// 2分\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest request, HttpServletResponse response)\n            throws ServletException, IOException {\n\n        // 设置响应类型（虽然没有乱码题，但加这行不扣分也不加分）\n        response.setContentType(\"text/html;charset=UTF-8\");\n\n        // 接收name参数（3分）\n        String name = request.getParameter(\"name\");\n\n        // 获取输出流\n        PrintWriter out = response.getWriter();\n\n        // 判断并输出（2分 + 3分）\n        if (name != null && !name.trim().isEmpty()) {\n            out.println(\"Hello, \" + name + \"!\");\n        } else {\n            out.println(\"Hello, Guest!\");\n        }\n    }\n}\n```",
            },
            {
              q: "请写出Spring Boot中3个常用的注解及其作用。",
              a: "@SpringBootApplication：标记启动类\n@RestController：标记RESTful控制器\n@Service：标记Service层组件\n@Autowired：自动注入依赖\n@Transactional：声明事务",
            },
            {
              q: "简述Spring MVC中 @Controller 和 @RestController 的区别。",
              a: "@Controller：返回页面视图（ModelAndView），由视图解析器渲染\n@RestController：@Controller + @ResponseBody，直接返回JSON数据",
            },
            { q: "简述Servlet的生命周期包含哪几个阶段，每个阶段对应哪个方法。", a: "初始化：调用init()方法\n服务：调用service()方法处理请求\n销毁：调用destroy()方法释放资源" },
            {
              q: "基于Spring + MyBatis，实现一个“根据ID查询用户”的DAO层方法。要求：1. 写出 UserMapper.xml 中 <select> 标签的配置（含 id、parameterType、resultType）；2. 写出对应的 Mapper 接口方法声明；3. 说明 #{} 在此处的作用。",
              a: "（1）\n```\n<!-- UserMapper.xml -->\n<mapper namespace=\"com.example.mapper.UserMapper\">\n\n    <!-- 4分：id正确 + parameterType正确 + resultType正确 + SQL正确 -->\n    <select id=\"selectUserById\" parameterType=\"long\" resultType=\"com.example.entity.User\">\n        SELECT id, username, password, email\n        FROM user\n        WHERE id = #{id}\n    </select>\n\n</mapper>\n```\n（2）\n```\npublic interface UserMapper {\n    // 3分：方法名与XML id一致 + 参数正确 + 返回值正确\n    User selectUserById(Long id);\n}\n```\n（3）#{} 是 MyBatis 的参数占位符，在执行 SQL 时会使用预编译（PreparedStatement）机制，将传入的参数安全地替换到 SQL 中（1.5分），从而防止 SQL 注入攻击（1.5分）。",
            },
            {
              q: "简述JSP中 request 和 session 两个内置对象的区别（至少2点）。",
              a: "request作用域范围是一次请求，session作用域范围是一个会话（多次请求）\nrequest中的数据在请求结束后释放，session中的数据在会话过期前一直存在\nrequest适合传递临时数据，session适合保存登录状态",
            },
            {
              q: "描述数据库连接池的三大优势及基本原理。",
              a: "优势：\n1. 减少连接创建/销毁开销\n2. 统一管理连接数避免耗尽\n3. 支持事务隔离级别配置\n原理：数据库连接池在应用程序启动时创建一定数量的数据库连接，并将这些连接保存在池中。当应用程序需要访问数据库时，它会从池中获取一个现有的连接，而不是创建一个新的连接。使用完毕后，连接被返回到池中，以供后续请求重用。如果池中没有可用连接，并且当前连接数未达到最大值，连接池可以创建新的连接。",
            },
            {
              q: "请简述Spring Boot相比传统SSM框架的优势（至少写出4点），并解释“约定优于配置”的核心思想。",
              a: "Spring Boot优势（8分，每点2分，答出4点即满分）：\n1. 自动配置：根据依赖自动配置，无需手动编写大量XML；\n2. 起步依赖：通过 starter 一键引入全套依赖，无需纠结版本；\n3. 内嵌容器：直接运行 main 方法启动Web服务，无需部署到外置Tomcat；\n4. Actuator监控：提供生产级的健康检查、监控端点；\n5. 简化部署：打包成可执行的Jar包，java -jar 即可运行；\n6. 多环境配置：通过 application-{profile}.yml 轻松切换环境。\n“约定优于配置”思想（2分）：\n1. 框架提供默认配置和约定的项目结构（如启动类在根包、静态资源在 static 目录），开发者遵循约定即可，只在需要时才进行自定义配置，从而大幅减少配置工作量。",
            },
            {
              q: "简述Cookie和Session的区别（至少2点）。",
              a: "Cookie存客户端，Session存服务器端，这是两者最核心的区别。\n（1）存储位置：Cookie在浏览器本地，Session在服务器\n（2）容量：Cookie单个不超4KB，Session无硬性限制\n（3）安全性：Cookie可被查看篡改，Session数据不可见\n（4）依赖关系：Session靠Cookie传SessionID识别用户",
            },
            {
              q: "请写出Spring MVC中接收前端参数的3种方式（用注解说明）。",
              a: "@RequestParam：获取请求参数\n@PathVariable：获取URL路径变量\n@RequestBody：获取JSON请求体\n@ModelAttribute：将请求参数绑定到对象",
            },
            {
              q: "基于Spring + MyBatis，实现一个“新增用户”的DAO层方法。要求：1. 写出 UserMapper.xml 中 <insert> 标签的配置；2. 写出对应的Mapper接口方法声明；3. 说明 useGeneratedKeys=\"true\" 的作用。",
              a: "（1）\n```\n<!-- UserMapper.xml -->\n<mapper namespace=\"com.example.mapper.UserMapper\">\n\n    <!-- 4分：insert标签 + id正确 + parameterType正确 + useGeneratedKeys配置 -->\n    <insert id=\"insertUser\" parameterType=\"com.example.entity.User\" useGeneratedKeys=\"true\" keyProperty=\"id\">\n        INSERT INTO user (username, password, email)\n        VALUES (#{username}, #{password}, #{email})\n    </insert>\n\n</mapper>\n```\n（2）\n```\npublic interface UserMapper {\n    // 3分：方法名一致 + 参数正确 + 返回值正确\n    int insertUser(User user);\n}\n```\n（3）useGeneratedKeys=\"true\" 表示启用数据库自动生成主键的功能（1.5分），配合 keyProperty=\"id\" 可以将数据库生成的自增主键值回填到传入的实体对象的id属性中（1.5分），方便后续业务使用该ID。",
            },
            {
              q: "编写一个用户登录的Servlet（LoginServlet），要求：1. 使用 @WebServlet(\"/login\") 注解配置映射路径；2. 在 doPost() 方法中接收 username 和 password 参数；3. 校验用户名是否为 \"admin\"、密码是否为 \"123\"；4. 验证成功时，将用户名存入 session，并重定向到 /welcome.jsp；5. 验证失败时，通过请求转发到 /login.jsp，并携带错误信息“用户名或密码错误”。",
              a: "```\n@WebServlet(\"/login\") // 1分\npublic class LoginServlet extends HttpServlet {\n    @Override\n    protected void doPost(HttpServletRequest request, HttpServletResponse response)\n        throws ServletException, IOException {\n\n        // 接收参数（2分）\n        String username = request.getParameter(\"username\");\n        String password = request.getParameter(\"password\");\n\n        // 校验用户名密码（3分）\n        if (\"admin\".equals(username) && \"123\".equals(password)) {\n            // 验证成功：存入session，重定向（2分）\n            request.getSession().setAttribute(\"loginUser\", username);\n            response.sendRedirect(request.getContextPath() + \"/welcome.jsp\");\n        } else {\n            // 验证失败：转发并携带错误信息（2分）\n            request.setAttribute(\"errorMsg\", \"用户名或密码错误\");\n            request.getRequestDispatcher(\"/login.jsp\").forward(request, response);\n        }\n    }\n}\n```",
            },
            {
              q: "简述MyBatis中Mapper接口开发的基本步骤（至少3步）。",
              a: "编写实体类（JavaBean），对应数据库表结构\n编写Mapper接口，定义数据库操作方法\n编写Mapper XML文件，在<mapper>标签中编写SQL语句，namespace指向Mapper接口的全限定名，id与方法名一致\n其他可接受答案：在Spring Boot中配置@MapperScan扫描路径、在MyBatis核心配置文件中注册Mapper等",
            },
            {
              q: "编写一个Servlet（LogoutServlet），实现用户退出登录功能。要求：1. 使用 @WebServlet(\"/logout\") 注解；2. 在 doGet() 方法中获取当前 session；3. 如果 session 不为空，调用 invalidate() 方法销毁 session；4. 重定向到登录页面 /login.jsp。",
              a: "```\n@WebServlet(\"/logout\") // 1分\npublic class LogoutServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest request, HttpServletResponse response)\n        throws ServletException, IOException {\n\n        // 获取当前session（3分），参数false表示如果session不存在则返回null\n        HttpSession session = request.getSession(false);\n\n        // 判断session是否为空（3分）\n        if (session != null) {\n            // 销毁session（3分）\n            session.invalidate();\n        }\n        // 重定向到登录页（3分）\n        response.sendRedirect(request.getContextPath() + \"/login.jsp\");\n    }\n}\n```",
            },
            {
              q: "请写出Spring Boot中 application.yml 配置文件的3个常见配置项及其作用。",
              a: "server.port：修改内嵌Tomcat的启动端口号\nspring.datasource.url：配置数据库连接地址\nspring.profiles.active：激活指定的环境配置文件\n也可以写：spring.datasource.username（数据库用户名）、spring.datasource.password（数据库密码）、logging.level（日志级别）、spring.thymeleaf.prefix（模板路径前缀）等。",
            },
            {
              q: "简述Spring IoC（控制反转）的核心思想，并说明 @Autowired 的作用。",
              a: "IoC核心思想：将对象的创建和依赖关系的管理交给Spring容器来完成，而不是由程序员在代码中主动使用new关键字创建对象。程序运行时，容器动态地将依赖对象注入到需要的地方。\n@Autowired的作用：@Autowired是Spring的自动注入注解，用于标记需要被注入的依赖。当Spring容器扫描到该注解时，会自动从容器中查找匹配类型的Bean，并注入到当前对象的属性、构造方法或setter方法中。",
            },
            {
              q: "基于Spring + MyBatis，实现一个“删除用户”的DAO层方法。要求：1. 写出 UserMapper.xml 中 <delete> 标签的配置；2. 写出对应的Mapper接口方法声明；3. 说明该接口方法在Service层如何被调用。",
              a: "（1）\n```\n<!-- UserMapper.xml -->\n<mapper namespace=\"com.example.mapper.UserMapper\">\n\n    <!-- 4分：delete标签 + id正确 + parameterType正确 + SQL正确 -->\n    <delete id=\"deleteUserById\" parameterType=\"long\">\n        DELETE FROM user WHERE id = #{id}\n    </delete>\n\n</mapper>\n```\n（2）\n```\npublic interface UserMapper {\n    // 3分：方法名一致 + 参数正确 + 返回值正确\n    int deleteUserById(Long id);\n}\n```\n（3）在Service层通过@Autowired注解将Mapper接口注入为成员变量（1.5分），然后在业务方法中直接调用该接口的方法，如：\n```\n@Service\npublic class UserService {\n    @Autowired\n    private UserMapper userMapper;\n\n    public boolean deleteUser(Long id) {\n        return userMapper.deleteUserById(id) > 0; // 调用Mapper方法（1.5分）\n    }\n}\n```",
            },
            {
              q: "简述什么是MVC设计模式。",
              a: "MVC模式（Model-View-Controller）是一种常见的软件设计模式，用于将应用程序的逻辑、用户界面和数据分离为三个组件。这种模式的主要目的是实现关注点分离，使得开发和维护更加清晰和简单。\nModel（模型）：代表应用程序的数据和业务逻辑。Model组件负责处理数据存储、处理和验证，以及与外部数据源进行交互。例如，在一个学生管理系统中，Model可能包含学生的姓名、学号等信息，并提供相应的方法来操作这些数据。\nView（视图）：表示用户界面。View组件负责显示数据、处理用户输入以及呈现Model组件的状态。例如，在学生管理系统中，View可能是一个网页，用于显示学生的详细信息。\nController（控制器）：用于管理用户与应用程序的交互。Controller组件负责接收用户输入、更新Model组件的状态以及将更新后的状态显示在View组件上。例如，在学生管理系统中，Controller可能处理用户的添加、删除学生的请求，并更新Model和View。",
            },
            {
              q: "简述Servlet中forward与redirect的区别。",
              a: "forward（请求转发）和redirect（重定向）的主要区别如下：\n1.跳转方式：forward是服务器内部跳转，客户端浏览器地址栏不变；redirect是服务器通知客户端重新请求新地址，地址栏会显示新URL。\n2.请求次数：forward只需1次请求；redirect需2次请求（第一次请求返回302状态码及新URL，客户端再次请求新URL）。\n3.数据共享：forward共享同一次request和response对象，可通过request.setAttribute()传递数据；redirect两次请求是独立的，无法共享request数据，需通过URL参数、Session等方式传递。\n4.跳转范围：forward只能跳转到当前Web应用内部资源；redirect可以跳转到任意URL（包括外部域名）。",
            },
            {
              q: "简述MyBatis中 resultType 和 resultMap 的区别。",
              a: "使用场景：resultType适用于实体类属性名与数据库表字段名完全一致的情况，自动映射；resultMap适用于属性名与字段名不一致，或需要进行复杂关联查询（一对一、一对多）映射的情况\n配置复杂度：resultType只需指定返回类型全限定名；resultMap需要手动配置<resultMap>子标签（如<id>、<result>、<association>、<collection>）",
            },
            {
              q: "基于Spring + MyBatis，实现一个“更新用户”的DAO层方法。要求：1. 写出 UserMapper.xml 中 <update> 标签的配置；2. 写出对应的Mapper接口方法声明；3. 说明 <set> 标签在动态更新中的作用。",
              a: "1） Mapper XML配置（4分）：\n```\n<!-- UserMapper.xml -->\n<mapper namespace=\"com.example.mapper.UserMapper\">\n\n    <!-- 4分：update标签 + id正确 + parameterType正确 + <set>或SQL正确 -->\n    <update id=\"updateUser\" parameterType=\"com.example.entity.User\">\n        UPDATE user\n        <set>\n            <if test=\"username != null\">username = #{username},</if>\n            <if test=\"password != null\">password = #{password},</if>\n            <if test=\"email != null\">email = #{email}</if>\n        </set>\n        WHERE id = #{id}\n    </update>\n\n</mapper>\n```\n(2) Mapper接口方法声明（3分）：\n```\npublic interface UserMapper {\n    // 3分：方法名一致 + 参数正确 + 返回值正确\n    int updateUser(User user);\n}\n```\n（3）说明<set>标签在动态更新中的作用（3分）：\n<set>标签用于动态生成UPDATE语句中的SET子句（1分）。它会自动去除末尾多余的逗号（1分），并且配合内部的<if>标签，可以实现只更新非空字段的效果，避免将字段更新为null（1分）。",
            },
            {
              q: "JSP和Servlet在Web开发中的分工是什么？请结合一个实际例子说明它们是如何协同工作的。",
              a: "JSP主要用于生成动态网页内容，负责视图层；Servlet主要负责处理业务逻辑，负责控制层。例如，用户提交表单到Servlet，Servlet处理数据后将结果转发给JSP页面展示。",
            },
            {
              q: "请说出Spring Boot的三个核心特性及其含义。",
              a: "自动配置（Auto-Configuration）：Spring Boot根据项目依赖的Jar包自动配置Spring环境，无需手动编写大量XML配置文件\n起步依赖（Starter Dependencies）：通过spring-boot-starter-*依赖一键引入整套开发环境（如Web、MyBatis等），简化Maven依赖管理\n内嵌容器（Embedded Container）：Spring Boot内嵌Tomcat/Jetty等Web容器，应用可直接通过java -jar命令运行，无需部署到外置容器",
            },
            {
              q: "编写一个JSP页面 showUsers.jsp 用于展示用户列表，要求：1. 从 request 作用域获取 users 属性（类型为 List<String>）；2. 使用 JSTL 的 <c:forEach> 遍历输出每个用户；3. 如果列表为空，使用 <c:if> 显示“暂无用户”。",
              a: "```\n<%@ page contentType=\"text/html;charset=UTF-8\" language=\"java\" %>\n<%@ taglib uri=\"http://java.sun.com/jsp/jstl/core\" prefix=\"c\" %>\n\n<html>\n<head>\n    <title>用户列表</title>\n</head>\n<body>\n    <h2>用户列表</h2>\n\n    <!-- 2. 判断列表是否为空（2分） -->\n    <c:if test=\"${empty users}\">\n        <p>暂无用户</p>\n    </c:if>\n\n    <!-- 3. 遍历列表输出（4分） -->\n    <c:if test=\"${not empty users}\">\n        <ul>\n            <c:forEach items=\"${users}\" var=\"user\" >\n                <li>${user.name}</li>\n            </c:forEach>\n        </ul>\n    </c:if>\n</body>\n</html>\n```",
            },
            {
              q: "Web开发中的会话技术主要有哪两种？请对比说明它们的工作原理、存储位置及适用场景。",
              a: "会话技术主要包括Cookie和Session两种。工作原理：Cookie是客户端技术，由服务器通过响应头Set-Cookie向客户端发送键值对数据，客户端保存后，每次请求时通过Cookie头将数据带回服务器；Session是服务器端技术，服务器为每个会话创建一个Session对象，通过过Cookie（默认JSESSIONID;SSIONID）或URL重写将方式将Session;SSIONID传递给客户端，客户端每次请求携带该ID，服务器通过ID找到对应的Session对象。存储位置：Cookie存储在客户端（浏览器）；Session存储在服务器端（如内存、数据库）。适用场景：Cookie适用于存储少量非敏感数据（如用户偏好、记住登录状态）；Session适用于存储敏感或大量数据（如用户登录信息）。",
            },
            {
              q: "简述请求转发（forward）和重定向（sendRedirect）的区别（至少2点）。",
              a: "请求次数：请求转发是一次，重定向是两次\n地址栏变化：请求转发地址栏不变化，重定向变化\n能否在请求域共享数据：请求转发可以在一次请求中共享数据，重定向不可以\n请求转发是服务器内部行为",
            },
            {
              q: "简述Spring MVC的处理流程（至少写出3个步骤）。",
              a: "1. 步骤1：客户端发送请求到DispatcherServlet（前端控制器），它是Spring MVC的核心入口\n2. 步骤2：DispatcherServlet调用HandlerMapping，根据请求URL查找对应的Controller方法（Handler）\n3. 步骤3：DispatcherServlet调用HandlerAdapter适配执行Controller方法，执行业务逻辑后返回ModelAndView\n4. 步骤4：ViewResolver将逻辑视图名解析为物理视图（JSP路径）\n5. 步骤5：渲染视图并返回响应给客户端",
            },
            {
              q: "请简述Spring框架中IoC（控制反转）和DI（依赖注入）的概念。",
              a: "控制反转（IoC）是一种设计原则，将对象的创建和依赖管理的控制权从程序员转移到框架或容器中，从而实现解耦。在传统开发中，开发者需要手动创建对象及其依赖，导致代码紧耦合、难以维护。而通过IoC，Spring容器负责管理对象的生命周期，开发者只需声明需要的依赖。\n依赖注入（DI）是IoC的具体实现方式。它通过容器在运行时将依赖对象注入到目标对象中，避免了手动创建依赖的复杂性。Spring支持三种主要的依赖注入方式：构造器注入、Setter注入和字段注入。",
            },
            {
              q: "简述JSP中pageContext、request、session、application四个作用域的范围大小关系（从窄到宽）。",
              a: "pageContext（最小） → request → session → application（最大）\npageContext：仅当前JSP页面有效\nrequest：一次HTTP请求（含转发）内有效\nsession：一个用户会话（多次请求）内有效\napplication：整个Web应用运行期间有效，所有用户共享",
            },
            {
              q: "基于Spring + MyBatis，实现一个“查询所有用户”的DAO层方法。要求：1. 写出UserMapper.xml中<select>标签的配置（返回所有用户）；2. 写出对应的Mapper接口方法声明；3. 说明该方法返回的集合类型在Service层如何处理。",
              a: "（1）Mapper XML配置（4分）：\n```\n<!-- UserMapper.xml -->\n<mapper namespace=\"com.example.mapper.UserMapper\">\n\n    <!-- 4分：select标签 + id正确 + resultType正确 + SQL正确 -->\n    <select id=\"selectAllUsers\" resultType=\"com.example.entity.User\">\n        SELECT id, username, password, email\n        FROM user\n    </select>\n\n</mapper>\n```\n（2）Mapper接口方法声明（3分）：\n```\npublic interface UserMapper {\n    // 3分：方法名一致 + 返回值正确（List<User>）+ 无参数\n    List<User> selectAllUsers();\n}\n```\n（3）说明该方法返回的集合类型在Service层如何处理（3分）：\nService层通过@Autowired注入UserMapper后，在业务方法中调用userMapper.selectAllUsers()得到List<User>集合（1.5分），然后可以对集合进行业务处理，如：\n1. 直接返回给Controller层\n2. 进行过滤、排序、分页等业务操作\n3. 转换为VO对象供前端展示（1.5分）",
            },
            {
              q: "编写一个Servlet（RegisterServlet），处理用户注册请求。要求：1. 使用@WebServlet(\"/register\")注解；2. 在doPost中接收username、password、email三个参数；3. 校验三个参数均不能为空，为空则转发回注册页面并携带错误信息\"请填写完整信息\"；4. 校验通过后，将用户名存入session，并重定向到 /welcome.jsp。",
              a: "```\n@WebServlet(\"/register\") // 1分\npublic class RegisterServlet extends HttpServlet {\n    protected void doPost(HttpServletRequest request, HttpServletResponse response)\n            throws ServletException, IOException {\n        request.setCharacterEncoding(\"UTF-8\"); // 2分\n        String username = request.getParameter(\"username\");\n        String password = request.getParameter(\"password\");\n        String email = request.getParameter(\"email\");\n        if (username == null || username.trim().isEmpty() || // 3分\n            password == null || password.trim().isEmpty() ||\n            email == null || email.trim().isEmpty()) {\n            request.setAttribute(\"errorMsg\", \"请填写完整信息\");\n            request.getRequestDispatcher(\"/register.jsp\").forward(request, response);\n            return;\n        }\n        request.getSession().setAttribute(\"username\", username); // 2分\n        response.sendRedirect(request.getContextPath() + \"/welcome.jsp\"); // 2分\n    }\n}\n```",
            },
          ]
        },
      ]
    },
  ]
});

/* ------------------------------------------------------------------------
   机器学习 · 5 个题库 · 54 题
   ------------------------------------------------------------------------ */

ExamLibrary.add({
  key: "ml",
  title: "机器学习",
  banks: [
    {
      id: "ml-single", title: "单选题", count: 27,
      groups: [
        {
          id: "ml-single", type: "single",
          title: "单选题", count: 27,
          items: [
            {
              q: "PCA方法满足的重要性质是（ ）。",
              o: ["最近重构性和最小可分性", "最近重构性和最大可分性", "最远重构性和最小可分性", "最远重构性和最大可分性"],
              a: "B",
              e: "PCA 选择方差最大的方向作为主成分，在投影后保留最大的信息，因此具有最大可分性；同时投影到低维空间后能够以较小误差重建原数据，具有最近重构性。",
            },
            {
              q: "随着机器学习领域的发展，目前主要研究以下（ ）领域的理论和方法。",
              o: ["汇编语言", "程序设计", "硬件", "智能数据分析"],
              a: "D",
              e: "机器学习主要研究从数据中学习规律并进行预测、决策等智能数据分析的理论和方法；汇编语言、程序设计和硬件属于计算机基础或工程实现领域。",
            },
            { q: "以下（ ）不是线性模型的优势。", o: ["简单", "复杂", "基本", "可理解性好"], a: "B", e: "线性模型结构简单、形式基本且可解释性较好；“复杂”不是其优势，非线性模型通常更复杂。" },
            {
              q: "K均值聚类属于下列（ ）聚类算法。",
              o: ["原型聚类", "密度聚类", "层次聚类", "以上都是"],
              a: "A",
              e: "K 均值通过不断更新质心并按距离分配样本，属于基于原型的聚类算法；密度聚类的代表是 DBSCAN，层次聚类则按合并或分裂方式构建聚类树。",
            },
            {
              q: "下列（ ）方法可以用来获得从原始数据集中划分出“测试集”？",
              o: ["留出法", "交叉验证法", "自助法", "以上三个选项都可以"],
              a: "D",
              e: "留出法直接划分训练集和测试集；交叉验证法通过多次划分评估模型；自助法通过有放回抽样产生训练集，并可用未被抽中的样本作为测试集。",
            },
            {
              q: "以下（ ）是指“奥卡姆剃刀”原则？",
              o: ["若有多个假设与观察一致，则随机选一个", "若有多个假设与观察一致，则选既不简单又不复杂的那个", "若有多个假设与观察一致，则选择最简单的那个", "若有多个假设与观察一致，则选择最复杂的那个"],
              a: "C",
              e: "奥卡姆剃刀原则认为，当多个假设都能解释观察结果时，应优先选择更简单的假设。",
            },
            {
              q: "对于线性可分的二分类任务样本集，将训练样本分开的超平面有很多，支持向量机试图寻找满足什么条件的超平面？（ ）",
              o: ["在正负类样本“正中间”的", "靠近正类样本的", "靠近负类样本的", "以上说法都不对"],
              a: "A",
              e: "支持向量机寻找使两类样本间隔最大的超平面，该超平面通常位于正负类样本之间，并与支持向量保持尽可能大的距离。",
            },
            {
              q: "下列（ ）是决策树的预测过程？",
              o: ["将测试示例从一个中间节点开始，沿着划分属性所构成的“判定测试序列”下行，直到叶节点", "将测试示例从一个中间节点开始，沿着划分属性所构成的“判定测试序列”上行，直到根节点", "将测试示例从叶节点开始，沿着划分属性所构成的“判定测试序列”上行，直到根节点", "将测试示例从根节点开始，沿着划分属性所构成的“判定测试序列”下行，直到叶节点"],
              a: "D",
              e: "决策树预测时从根节点开始，根据样本在各划分属性上的取值沿对应分支向下移动，到达叶节点后得到预测类别。",
            },
            {
              q: "对于要预测的新的数据样本，它的类别标记是（ ）？",
              o: ["已知的", "未知的", "都可以", "负类"],
              a: "B",
              e: "预测阶段的新样本通常只有特征而没有真实类别标记，类别需要由训练好的模型推断。",
            },
            {
              q: "以下（ ）描述了“没有免费的午餐”定理？",
              o: ["一个算法a若在某些问题上比另一个算法b好，必存在另一些问题没有算法b好", "机器学习算法需要数据", "所有机器学习问题出现的机会相同", "一个算法a若在某些问题上比另一个算法b好，a一定比b需要更多数据"],
              a: "A",
              e: "“没有免费的午餐”定理说明不存在适用于所有问题的万能算法；某一算法在部分问题上表现更好，就可能在另一些问题上表现更差。",
            },
            {
              q: "我们希望模型在未见样本上表现好，这一能力通常被称作模型的（ ）。",
              o: ["泛化能力", "建模能力", "学习能力", "拟合能力"],
              a: "A",
              e: "泛化能力是指模型处理训练集中未出现的新样本的能力；拟合能力主要表示模型对训练数据的适应程度。",
            },
            {
              q: "信息熵是度量样本集合（ ）最常用的一种指标。",
              o: ["纯度", "对称差", "大小", "重要性"],
              a: "A",
              e: "信息熵用于衡量样本集合中类别分布的不确定性，是度量样本纯度的常用指标；信息熵越小，类别越集中，纯度越高。",
            },
            { q: "缓解维数灾难的操作是（ ）。", o: ["降维", "升维", "低维嵌入", "流型处理"], a: "A", e: "降维通过减少特征数量，缓解高维空间中样本稀疏、距离计算和模型训练困难等维数灾难问题。" },
            {
              q: "典型的集成学习算法包括（ ）。",
              o: ["AdaBoost", "Bagging", "随机森林", "以上选项都是"],
              a: "D",
              e: "AdaBoost 是 Boosting 的代表算法，Bagging 是并行集成方法，随机森林则是基于 Bagging 的决策树集成方法，因此三项均正确。",
            },
            {
              q: "机器学习利用经验，必须对以下（ ）进行分析。",
              o: ["天气", "数据", "生活", "语言"],
              a: "B",
              e: "机器学习从经验中学习，而经验在计算机中通常表现为数据，因此需要对数据进行分析和建模。",
            },
            {
              q: "BP算法基于（ ）策略对参数进行调整。",
              o: ["梯度下降", "最小二乘法", "最小化误差", "误差逆传播"],
              a: "A",
              e: "BP 算法在反向传播计算误差梯度后，使用梯度下降策略更新网络参数，从而减小误差。",
            },
            { q: "从样例中学习也称为（ ）。", o: ["演绎学习", "归纳学习", "概念学习", "规则学习"], a: "B", e: "归纳学习是从具体样例中归纳出一般性规律，因此“从样例中学习”也称为归纳学习。" },
            {
              q: "当训练样本线性不可分时可采用（ ）来缓解和解决。",
              o: ["增加正例样本", "核函数", "训练误差最小", "测试误差最小"],
              a: "B",
              e: "核函数可以将低维空间中线性不可分的样本映射到更高维特征空间，使其更容易线性可分；增加样本或单纯减小误差并不能直接解决不可分问题。",
            },
            {
              q: "剪枝是决策树学习算法对付（ ）现象的主要手段。",
              o: ["标记噪声", "数据少", "过拟合", "欠拟合"],
              a: "C",
              e: "决策树可能过度细分训练数据，导致过拟合；剪枝通过移除部分分支或叶节点，提高模型的泛化能力。",
            },
            {
              q: "以下（ ）指的是机器学习中的假设（hypothesis）？",
              o: ["属性", "标记", "数据", "学到的模型"],
              a: "D",
              e: "假设是学习算法在候选空间中得到的预测规则或函数，通常表现为训练得到的模型；属性、标记和数据是模型训练所使用的对象。",
            },
            {
              q: "模型在“未来”样本上的误差被称作（ ）。",
              o: ["泛化误差", "经验误差", "学习误差", "训练误差"],
              a: "A",
              e: "泛化误差是模型在未见过的新样本上的误差；训练误差或经验误差是模型在训练集上的误差。",
            },
            {
              q: "最小二乘法估计得到的线性回归模型满足（ ）性质。",
              o: ["均方误差为 0", "均方误差最大", "均方误差最小", "均方误差为 1"],
              a: "C",
              e: "最小二乘法通过最小化所有样本预测值与真实值之间的平方误差之和来估计参数，因此得到的是均方误差最小的拟合结果。",
            },
            {
              q: "我们通常将数据集划分为训练集、验证集和测试集进行模型训练，基于（ ）上的性能来进行模型选择和调参。",
              o: ["训练集", "验证集", "测试集", "数据集"],
              a: "B",
              e: "训练集用于训练模型，验证集用于模型选择和超参数调优；测试集只在最终评估时使用，避免泄露测试信息。",
            },
            {
              q: "KNN（K 近邻算法）属于一种典型的（ ）算法。",
              o: ["监督学习", "无监督学习", "半监督学习", "弱监督"],
              a: "A",
              e: "KNN 在训练时使用带标记的样本，并根据新样本邻近样本的标记进行预测，因此属于监督学习。",
            },
            {
              q: "朴素贝叶斯分类器中，对给定类别，模型对所有属性间的独立性有（ ）假设。",
              o: ["部分不独立", "部分独立", "相互不独立", "相互独立"],
              a: "D",
              e: "朴素贝叶斯采用条件独立性假设：在给定类别后，各个属性之间相互独立。",
            },
            {
              q: "对西瓜的成熟度进行预测得到结果为 0.51，这属于（ ）学习任务。",
              o: ["分类", "回归", "聚类", "以上选项都不是"],
              a: "B",
              e: "0.51 是连续数值，预测连续数值属于回归任务；分类任务预测的是离散类别。",
            },
            {
              q: "以下关于回归的说法中，不正确的是（ ）。",
              o: ["回归是一种预测建模任务", "回归的目标属性是离散的", "回归是根据历史数据拟合以函数将属性集映射到相应的值集", "回归也是一种分类"],
              a: "B",
              e: "回归预测的是连续值，而不是离散属性；分类预测离散类别。因此“回归的目标属性是离散的”说法错误。",
            },
          ]
        },
      ]
    },
    {
      id: "ml-judge", title: "判断题", count: 10,
      groups: [
        {
          id: "ml-judge", type: "judge",
          title: "判断题", count: 10,
          items: [
            { q: "集成学习通过构建并结合多个学习器来提升性能。（ ）", a: true, e: "集成学习通过构建多个个体学习器，并采用投票、加权等方式结合其预测结果，从而提升整体性能。" },
            { q: "过拟合可以彻底避免。（ ）", a: false, e: "过拟合无法被彻底避免，只能通过增加数据、正则化、早停、交叉验证等方法缓解。" },
            { q: "决策树学习的目的是为了产生一棵泛化能力强，即处理未见示例能力强的决策树。（ ）", a: true, e: "决策树学习不仅要拟合训练数据，还要通过合理划分和剪枝等方式提高对未知样本的泛化能力。" },
            {
              q: "只拥有一层功能神经元（能进行激活函数处理）的感知机学习能力依然很强，能解决异或这样的非线性可分问题。（ ）",
              a: false,
              e: "单层感知机只能处理线性可分问题，不能解决异或这类非线性可分问题；需要引入隐藏层等更复杂的网络结构。",
            },
            { q: "训练过程使用的数据称为测试数据。（ ）", a: false, e: "训练过程使用的数据称为训练数据；测试数据用于评估模型在未见数据上的表现。" },
            { q: "分类任务预测的是连续值。（ ）", a: false, e: "分类任务预测离散类别，回归任务才预测连续值。" },
            {
              q: "在高维情形下出现的数据样本稀疏、距离计算困难等问题是所有机器学习方法共同面临的严重障碍，被称为维数灾难。（ ）",
              a: true,
              e: "维数灾难描述的是维度增加后样本稀疏、距离区分度下降、计算量增大等问题，是高维机器学习中的重要障碍。",
            },
            { q: "朴素贝叶斯分类器适当考虑一部分属性间的相互依赖信息。（ ）", a: false, e: "朴素贝叶斯假设给定类别后属性之间相互独立，并不考虑属性间的依赖关系；考虑属性依赖的是贝叶斯网络等方法。" },
            { q: "奥卡姆剃刀原则：即“若有多个假设与观察一致，选最简单的一个”。（ ）", a: true, e: "奥卡姆剃刀原则认为，当多个假设都能解释观察结果时，应优先选择更简单的假设。" },
            { q: "回归任务最常用的性能度量是“查准率和查全率”。（ ）", a: false, e: "查准率和查全率主要用于分类任务；回归任务常使用均方误差、平均绝对误差、决定系数等指标。" },
          ]
        },
      ]
    },
    {
      id: "ml-term", title: "名词解释", count: 6,
      groups: [
        {
          id: "ml-term", type: "short",
          title: "名词解释", count: 6,
          items: [
            {
              q: "机器学习",
              a: "精简：\n机器学习致力于研究如何通过计算的手段，利用经验来改善系统自身的性能，从而在计算机上从数据中产生“模型”，用于对新的情况给出判断。\n课本：\n机器学习是一门致力于研究如何通过计算的手段、利用经验来改善系统自身性能的学科。在计算机系统中“经验”通常以“数据”形式存在，因此机器学习研究的主要内容，是关于在计算机上从数据中产生“模型”的算法，即“学习算法”。\n形式化定义：设 P 用来评估计算机程序在任务类 T 上的性能，若一个程序通过利用经验 E 在 T 中获得了性能改善，则称关于 T 和 P，该程序对 E 进行了学习。\n出处：周志华《机器学习》第 1 章 1.1 引言，书中第 1 页。",
            },
            {
              q: "监督学习",
              a: "精简：\n按训练样本有无标记信息分为两类：分类、回归，分类预测离散值，回归预测连续值。\n课本：\n根据训练数据是否拥有标记信息，学习任务可分为两大类。其中训练样本带有标记信息（即已知“结果”，如“好瓜/坏瓜”）的学习任务称为监督学习，分类和回归是其代表（亦称“有导师学习”）。\n出处：第 1 章 1.2 基本术语，书中第 3 页。",
            },
            {
              q: "无监督学习",
              a: "精简：\n训练样本无标记信息的学习任务，代表任务是聚类。\n课本：\n训练样本不拥有标记信息的学习任务称为无监督学习，聚类是其代表（亦称“无导师学习”）。学习过程中使用的训练样本通常不带有标记，自动形成的簇可能对应潜在的概念划分。\n出处：第 1 章 1.2 基本术语，书中第 3 页。",
            },
            {
              q: "集成学习",
              a: "精简：\n集成学习通过构建并结合多个学习器来提升性能。\n课本：\n集成学习通过构建并结合多个学习器来完成学习任务，有时也被称为“多分类器系统”或“基于委员会的学习”。其一般结构是：先产生一组“个体学习器”，再用某种策略将它们结合起来。个体学习器通常由现有学习算法从训练数据产生；同质集成中的个体学习器亦称“基学习器”。集成常能获得比单一学习器显著优越的泛化性能。\n出处：第 8 章 8.1 个体与集成，书中第 171 页。",
            },
            {
              q: "泛化能力",
              a: "精简：\n模型适用于新样本的能力为泛化能力。一般训练样本越多越有可能获得强泛化能力。\n课本：\n机器学习的目标是使学得的模型能很好地适用于“新样本”，而非仅在训练样本上表现良好。学得模型适用于新样本的能力，称为“泛化”能力；具有强泛化能力的模型能很好地适用于整个样本空间。\n出处：第 1 章 1.2 基本术语，书中第 3 页。",
            },
            {
              q: "线性回归",
              a: "精简：\n线性回归试图学得一个线性模型，以尽可能准确地预测实值输出标记。\n课本：\n线性回归是以线性模型逼近样本的回归方法。给定 d 个属性描述，试图学得 f(x)=wᵀx+b，使得 f(x)≈y，并用于对连续值进行预测。它是最基本的回归学习模型，可推广为多元线性回归。\n出处：第 3 章 3.1 基本形式、3.2 线性回归，书中第 53–54 页。",
            },
          ]
        },
      ]
    },
    {
      id: "ml-short", title: "简答题", count: 6,
      groups: [
        {
          id: "ml-short", type: "short",
          title: "简答题", count: 6,
          items: [
            {
              q: "什么是线性回归？写出最小二乘法的形式化描述。",
              a: "线性回归：试图学得一个线性模型，以尽可能准确地预测实值输出标记。\n最小二乘法形式化描述：\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mtext>令</mtext><mspace width=\"0.75em\"/><mi>E</mi><mrow><mo stretchy=\"false\" fence=\"true\" form=\"prefix\">(</mo><mrow><mi>w</mi><mo>,</mo><mi>b</mi></mrow><mo stretchy=\"false\" fence=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mrow><munderover><mo largeop=\"true\">∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>m</mi></mrow></munderover><mrow><mo stretchy=\"false\">(</mo><msub><mrow><mi>y</mi></mrow><mrow><mi>i</mi></mrow></msub><mo>−</mo><mi>w</mi><msub><mrow><mi>x</mi></mrow><mrow><mi>i</mi></mrow></msub><mo>−</mo><mi>b</mi><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup></mrow></mrow><mo>，</mo></math>\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mtext>则</mtext><mspace width=\"0.75em\"/><mrow><mo stretchy=\"false\" fence=\"true\" form=\"prefix\">(</mo><mrow><msup><mrow><mi>w</mi></mrow><mrow><mo>*</mo></mrow></msup><mo>,</mo><msup><mrow><mi>b</mi></mrow><mrow><mo>*</mo></mrow></msup></mrow><mo stretchy=\"false\" fence=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><munder><mrow><mi mathvariant=\"normal\">argmin</mi></mrow><mrow><mi>w</mi><mo>,</mo><mi>b</mi></mrow></munder><mspace width=\"0.25em\"/><mrow><munderover><mo largeop=\"true\">∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>m</mi></mrow></munderover><mrow><mo stretchy=\"false\">(</mo><msub><mrow><mi>y</mi></mrow><mrow><mi>i</mi></mrow></msub><mo>−</mo><mi>w</mi><msub><mrow><mi>x</mi></mrow><mrow><mi>i</mi></mrow></msub><mo>−</mo><mi>b</mi><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup></mrow></mrow><mo>，</mo></math>\n多元情形令 ŵ=(w;b)，\n则 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msup><mrow><mover accent=\"true\"><mrow><mi>w</mi></mrow><mo>ˆ</mo></mover></mrow><mrow><mo>*</mo></mrow></msup><mo>=</mo><msup><mrow><mrow><mo stretchy=\"false\" fence=\"true\" form=\"prefix\">(</mo><mrow><msup><mrow><mi>X</mi></mrow><mrow><mi>T</mi></mrow></msup><mi>X</mi></mrow><mo stretchy=\"false\" fence=\"true\" form=\"postfix\">)</mo></mrow></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><msup><mrow><mi>X</mi></mrow><mrow><mi>T</mi></mrow></msup><mi>y</mi><mo>,</mo><mspace width=\"0.25em\"/><mi>f</mi><mo stretchy=\"false\">(</mo><msub><mrow><mover accent=\"true\"><mrow><mi>x</mi></mrow><mo>ˆ</mo></mover></mrow><mrow><mi>i</mi></mrow></msub><mo stretchy=\"false\">)</mo><mo>=</mo><msubsup><mrow><mover accent=\"true\"><mrow><mi>x</mi></mrow><mo>ˆ</mo></mover></mrow><mrow><mi>i</mi></mrow><mrow><mi>T</mi></mrow></msubsup><msup><mrow><mrow><mo stretchy=\"false\" fence=\"true\" form=\"prefix\">(</mo><mrow><msup><mrow><mi>X</mi></mrow><mrow><mi>T</mi></mrow></msup><mi>X</mi></mrow><mo stretchy=\"false\" fence=\"true\" form=\"postfix\">)</mo></mrow></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><msup><mrow><mi>X</mi></mrow><mrow><mi>T</mi></mrow></msup><mi>y</mi></math>",
            },
            {
              q: "什么是朴素贝叶斯分类器的“属性条件独立性假设”？请写出朴素贝叶斯最优分类器的表达式。",
              a: "属性条件独立性假设：对已知类别，假设所有属性相互独立，即每个属性独立地对分类结果发生影响。\n表达式：\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><msub><mrow><mi>h</mi></mrow><mrow><mi>n</mi><mi>b</mi></mrow></msub><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><munder><mrow><mi mathvariant=\"normal\">argmax</mi></mrow><mrow><mi>c</mi><mo>∈</mo><mi>y</mi></mrow></munder><mspace width=\"0.25em\"/><mi>P</mi><mo stretchy=\"false\">(</mo><mi>c</mi><mo stretchy=\"false\">)</mo><mrow><munderover><mo largeop=\"true\">∏</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>d</mi></mrow></munderover><mrow><mi>P</mi><mo stretchy=\"false\">(</mo><msub><mrow><mi>x</mi></mrow><mrow><mi>i</mi></mrow></msub><mo stretchy=\"false\">|</mo><mi>c</mi><mo stretchy=\"false\">)</mo></mrow></mrow></math>",
            },
            { q: "简述主成分分析（PCA）获得的超平面具有的两种性质。", a: "① 最近重构性：样本点到这个超平面的距离都足够近；\n② 最大可分性：样本点在这个超平面上的投影能尽可能分开。" },
            {
              q: "决策树学习算法对付“过拟合”的两种策略是什么？试简述两种策略的优缺点。",
              a: "两种策略：预剪枝、后剪枝。\n预剪枝：\n优点：训练与测试时间开销小，过拟合风险小；\n缺点：性能估计偏保守，有欠拟合风险。\n后剪枝：\n优点：欠拟合风险小，泛化性能好；\n缺点：训练时间开销大。",
            },
            {
              q: "什么是线性可分支持向量机？写出支持向量机的基本型。",
              a: "线性可分支持向量机：在训练样本线性可分的假设下,通过在样本的特征空间中最大化间隔来求解最优划分超平面，从而构建具有泛化能力强的二分类模型。线性可分支持向量机是一种监督学习。\n支持向量机的基本型：\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><munder><mrow><mi mathvariant=\"normal\">min</mi></mrow><mrow><mi>w</mi><mo>,</mo><mi>b</mi></mrow></munder><mspace width=\"0.25em\"/><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo stretchy=\"false\">‖</mo><mi>w</mi><msup><mrow><mo stretchy=\"false\">‖</mo></mrow><mrow><mn>2</mn></mrow></msup></math>\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mtext>s.t.</mtext><mspace width=\"0.25em\"/><mspace width=\"0.25em\"/><msub><mrow><mi>y</mi></mrow><mrow><mi>i</mi></mrow></msub><mrow><mo stretchy=\"false\" fence=\"true\" form=\"prefix\">(</mo><mrow><msup><mrow><mi>w</mi></mrow><mrow><mi>T</mi></mrow></msup><msub><mrow><mi>x</mi></mrow><mrow><mi>i</mi></mrow></msub><mo>+</mo><mi>b</mi></mrow><mo stretchy=\"false\" fence=\"true\" form=\"postfix\">)</mo></mrow><mo>≥</mo><mn>1</mn><mo>,</mo><mspace width=\"0.5em\"/><mspace width=\"0.25em\"/><mi>i</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo>…</mo><mo>,</mo><mi>m</mi></math>",
            },
            { q: "简述 K 均值算法流程。", a: "算法流程（迭代优化）：\n初始化每个簇的均值向量\nrepeat\n1.（更新）簇划分；\n2. 计算每个簇的均值向量\nuntil 当前均值向量均未更新" },
          ]
        },
      ]
    },
    {
      id: "ml-application", title: "综合应用题", count: 5,
      groups: [
        {
          id: "ml-application", type: "short",
          title: "综合应用题", count: 5,
          items: [
            {
              q: "关于决策树，请回答以下问题：\n（1）什么是决策树？\n（2）“信息熵”是度量样本集合纯度最常用的一种指标，给定当前样本集合 D 如下表 4.1 所示，写出 D 的信息熵 Ent(D) 的计算表达式。\n（3）以属性“色泽”为例，其对应的 3 个数据子集分别为 D₁(色泽=青绿)，D₂(色泽=乌黑)，D₃(色泽=浅白)，分别写出计算 Ent(D₁)、Ent(D₂)、Ent(D₃)、属性“色泽”的信息增益 Gain(D,色泽) 的表达式。",
              a: "（1）决策树基于树结构进行决策，由根结点、内部结点和叶结点组成；内部结点对应属性测试，叶结点对应决策结果，通过递归产生决策树。\n（2）\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mi mathvariant=\"normal\">Ent</mi><mo stretchy=\"false\">(</mo><mi>D</mi><mo stretchy=\"false\">)</mo><mo>=</mo><mo>−</mo><mrow><munderover><mo largeop=\"true\">∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mrow><mn>2</mn></mrow></munderover><mrow><msub><mrow><mi>p</mi></mrow><mrow><mi>k</mi></mrow></msub><msub><mrow><mi mathvariant=\"normal\">log</mi></mrow><mrow><mn>2</mn></mrow></msub><msub><mrow><mi>p</mi></mrow><mrow><mi>k</mi></mrow></msub></mrow></mrow><mo>=</mo><mo>−</mo><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">(</mo><mrow><mfrac><mrow><mn>8</mn></mrow><mrow><mn>17</mn></mrow></mfrac><msub><mrow><mi mathvariant=\"normal\">log</mi></mrow><mrow><mn>2</mn></mrow></msub><mfrac><mrow><mn>8</mn></mrow><mrow><mn>17</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>9</mn></mrow><mrow><mn>17</mn></mrow></mfrac><msub><mrow><mi mathvariant=\"normal\">log</mi></mrow><mrow><mn>2</mn></mrow></msub><mfrac><mrow><mn>9</mn></mrow><mrow><mn>17</mn></mrow></mfrac></mrow><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0.99</mn><mn>8</mn></math>\n（3）\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mi mathvariant=\"normal\">Ent</mi><mo stretchy=\"false\">(</mo><mi>D</mi><mn>1</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo>−</mo><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">(</mo><mrow><mfrac><mrow><mn>3</mn></mrow><mrow><mn>6</mn></mrow></mfrac><msub><mrow><mi mathvariant=\"normal\">log</mi></mrow><mrow><mn>2</mn></mrow></msub><mfrac><mrow><mn>3</mn></mrow><mrow><mn>6</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>3</mn></mrow><mrow><mn>6</mn></mrow></mfrac><msub><mrow><mi mathvariant=\"normal\">log</mi></mrow><mrow><mn>2</mn></mrow></msub><mfrac><mrow><mn>3</mn></mrow><mrow><mn>6</mn></mrow></mfrac></mrow><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1.00</mn><mn>0</mn></math>\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mi mathvariant=\"normal\">Ent</mi><mo stretchy=\"false\">(</mo><mi>D</mi><mn>2</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo>−</mo><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">(</mo><mrow><mfrac><mrow><mn>4</mn></mrow><mrow><mn>6</mn></mrow></mfrac><msub><mrow><mi mathvariant=\"normal\">log</mi></mrow><mrow><mn>2</mn></mrow></msub><mfrac><mrow><mn>4</mn></mrow><mrow><mn>6</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>2</mn></mrow><mrow><mn>6</mn></mrow></mfrac><msub><mrow><mi mathvariant=\"normal\">log</mi></mrow><mrow><mn>2</mn></mrow></msub><mfrac><mrow><mn>2</mn></mrow><mrow><mn>6</mn></mrow></mfrac></mrow><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0.91</mn><mn>8</mn></math>\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mi mathvariant=\"normal\">Ent</mi><mo stretchy=\"false\">(</mo><mi>D</mi><mn>3</mn><mo stretchy=\"false\">)</mo><mo>=</mo><mo>−</mo><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">(</mo><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mn>5</mn></mrow></mfrac><msub><mrow><mi mathvariant=\"normal\">log</mi></mrow><mrow><mn>2</mn></mrow></msub><mfrac><mrow><mn>1</mn></mrow><mrow><mn>5</mn></mrow></mfrac><mo>+</mo><mfrac><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></mfrac><msub><mrow><mi mathvariant=\"normal\">log</mi></mrow><mrow><mn>2</mn></mrow></msub><mfrac><mrow><mn>4</mn></mrow><mrow><mn>5</mn></mrow></mfrac></mrow><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0.72</mn><mn>2</mn></math>\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mi mathvariant=\"normal\">Gain</mi><mo stretchy=\"false\">(</mo><mi>D</mi><mo>,</mo><mtext>色泽</mtext><mo stretchy=\"false\">)</mo><mo>=</mo><mi mathvariant=\"normal\">Ent</mi><mo stretchy=\"false\">(</mo><mi>D</mi><mo stretchy=\"false\">)</mo><mo>−</mo><mrow><munderover><mo largeop=\"true\">∑</mo><mrow><mi>v</mi><mo>=</mo><mn>1</mn></mrow><mrow><mn>3</mn></mrow></munderover><mrow><mfrac><mrow><mo stretchy=\"false\">|</mo><msup><mrow><mi>D</mi></mrow><mrow><mi>v</mi></mrow></msup><mo stretchy=\"false\">|</mo></mrow><mrow><mo stretchy=\"false\">|</mo><mi>D</mi><mo stretchy=\"false\">|</mo></mrow></mfrac><mi mathvariant=\"normal\">Ent</mi><mo stretchy=\"false\">(</mo><msup><mrow><mi>D</mi></mrow><mrow><mi>v</mi></mrow></msup><mo stretchy=\"false\">)</mo></mrow></mrow></math>\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mo>=</mo><mn>0.998</mn><mo>−</mo><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">(</mo><mrow><mfrac><mrow><mn>6</mn></mrow><mrow><mn>17</mn></mrow></mfrac><mo>×</mo><mn>1.000</mn><mo>+</mo><mfrac><mrow><mn>6</mn></mrow><mrow><mn>17</mn></mrow></mfrac><mo>×</mo><mn>0.918</mn><mo>+</mo><mfrac><mrow><mn>5</mn></mrow><mrow><mn>17</mn></mrow></mfrac><mo>×</mo><mn>0.722</mn></mrow><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0.10</mn><mn>9</mn></math>",
            },
            {
              q: "写出误差逆传播算法（BP 算法）。",
              a: "1) 计算当前样本在神经元 j 的输出\n2) 计算输出层神经元的梯度项 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mrow><mi>g</mi></mrow><mrow><mi>j</mi></mrow></msub></math>\n3) 更新权重 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi mathvariant=\"normal\">Δ</mi><msub><mrow><mi>w</mi></mrow><mrow><mi>h</mi><mi>j</mi></mrow></msub></math>\n4) 计算隐藏层神经元的梯度项 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mrow><mi>e</mi></mrow><mrow><mi>h</mi></mrow></msub></math>\n5) 更新权重 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi mathvariant=\"normal\">Δ</mi><msub><mrow><mi>v</mi></mrow><mrow><mi>h</mi><mi>i</mi></mrow></msub></math>",
            },
            {
              q: "关于线性回归算法，请回答以下问题：\n（1）什么是线性回归？\n（2）写出最小二乘法的形式化描述。",
              a: "（1）线性回归：试图学得一个线性模型，以尽可能准确地预测实值输出标记。\n（2）最小二乘法形式化描述：\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mtext>令</mtext><mspace width=\"0.75em\"/><mi>E</mi><mrow><mo stretchy=\"false\" fence=\"true\" form=\"prefix\">(</mo><mrow><mi>w</mi><mo>,</mo><mi>b</mi></mrow><mo stretchy=\"false\" fence=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mrow><munderover><mo largeop=\"true\">∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>m</mi></mrow></munderover><mrow><mo stretchy=\"false\">(</mo><msub><mrow><mi>y</mi></mrow><mrow><mi>i</mi></mrow></msub><mo>−</mo><mi>w</mi><msub><mrow><mi>x</mi></mrow><mrow><mi>i</mi></mrow></msub><mo>−</mo><mi>b</mi><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup></mrow></mrow><mo>，</mo></math>\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mtext>则</mtext><mspace width=\"0.75em\"/><mrow><mo stretchy=\"false\" fence=\"true\" form=\"prefix\">(</mo><mrow><msup><mrow><mi>w</mi></mrow><mrow><mo>*</mo></mrow></msup><mo>,</mo><msup><mrow><mi>b</mi></mrow><mrow><mo>*</mo></mrow></msup></mrow><mo stretchy=\"false\" fence=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><munder><mrow><mi mathvariant=\"normal\">argmin</mi></mrow><mrow><mi>w</mi><mo>,</mo><mi>b</mi></mrow></munder><mspace width=\"0.25em\"/><mrow><munderover><mo largeop=\"true\">∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>m</mi></mrow></munderover><mrow><mo stretchy=\"false\">(</mo><msub><mrow><mi>y</mi></mrow><mrow><mi>i</mi></mrow></msub><mo>−</mo><mi>w</mi><msub><mrow><mi>x</mi></mrow><mrow><mi>i</mi></mrow></msub><mo>−</mo><mi>b</mi><msup><mrow><mo stretchy=\"false\">)</mo></mrow><mrow><mn>2</mn></mrow></msup></mrow></mrow><mo>，</mo></math>\n多元情形令 ŵ=(w;b)，\n则 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msup><mrow><mover accent=\"true\"><mrow><mi>w</mi></mrow><mo>ˆ</mo></mover></mrow><mrow><mo>*</mo></mrow></msup><mo>=</mo><msup><mrow><mrow><mo stretchy=\"false\" fence=\"true\" form=\"prefix\">(</mo><mrow><msup><mrow><mi>X</mi></mrow><mrow><mi>T</mi></mrow></msup><mi>X</mi></mrow><mo stretchy=\"false\" fence=\"true\" form=\"postfix\">)</mo></mrow></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><msup><mrow><mi>X</mi></mrow><mrow><mi>T</mi></mrow></msup><mi>y</mi><mo>,</mo><mspace width=\"0.25em\"/><mi>f</mi><mo stretchy=\"false\">(</mo><msub><mrow><mover accent=\"true\"><mrow><mi>x</mi></mrow><mo>ˆ</mo></mover></mrow><mrow><mi>i</mi></mrow></msub><mo stretchy=\"false\">)</mo><mo>=</mo><msubsup><mrow><mover accent=\"true\"><mrow><mi>x</mi></mrow><mo>ˆ</mo></mover></mrow><mrow><mi>i</mi></mrow><mrow><mi>T</mi></mrow></msubsup><msup><mrow><mrow><mo stretchy=\"false\" fence=\"true\" form=\"prefix\">(</mo><mrow><msup><mrow><mi>X</mi></mrow><mrow><mi>T</mi></mrow></msup><mi>X</mi></mrow><mo stretchy=\"false\" fence=\"true\" form=\"postfix\">)</mo></mrow></mrow><mrow><mo>−</mo><mn>1</mn></mrow></msup><msup><mrow><mi>X</mi></mrow><mrow><mi>T</mi></mrow></msup><mi>y</mi></math>",
            },
            {
              q: "关于支持向量机，请回答以下问题：\n（1）什么是线性可分支持向量机（SVM）？\n（2）给定包含 m 个样本的数据集 D={(x₁,y₁),(x₂,y₂),…(x_m,y_m)}，yᵢ∈{+1,−1}，写出基于该数据集的 SVM 的基本型（原问题）。",
              a: "（1）在训练样本线性可分的假设下,通过在样本的特征空间中最大化间隔来求解最优划分超平面，从而构建具有泛化能力强的二分类模型。线性可分支持向量机是一种监督学习。\n（2）支持向量机的基本型：\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><munder><mrow><mi mathvariant=\"normal\">min</mi></mrow><mrow><mi>w</mi><mo>,</mo><mi>b</mi></mrow></munder><mspace width=\"0.25em\"/><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo stretchy=\"false\">‖</mo><mi>w</mi><msup><mrow><mo stretchy=\"false\">‖</mo></mrow><mrow><mn>2</mn></mrow></msup></math>\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mtext>s.t.</mtext><mspace width=\"0.25em\"/><mspace width=\"0.25em\"/><msub><mrow><mi>y</mi></mrow><mrow><mi>i</mi></mrow></msub><mrow><mo stretchy=\"false\" fence=\"true\" form=\"prefix\">(</mo><mrow><msup><mrow><mi>w</mi></mrow><mrow><mi>T</mi></mrow></msup><msub><mrow><mi>x</mi></mrow><mrow><mi>i</mi></mrow></msub><mo>+</mo><mi>b</mi></mrow><mo stretchy=\"false\" fence=\"true\" form=\"postfix\">)</mo></mrow><mo>≥</mo><mn>1</mn><mo>,</mo><mspace width=\"0.5em\"/><mspace width=\"0.25em\"/><mi>i</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mo>…</mo><mo>,</mo><mi>m</mi></math>",
            },
            {
              q: "某公司需要对传送带上传送的水果进行分类，预测是苹果还是香蕉。\n其中，苹果 c1 和香蕉 c2 两类的先验概率分别为 0.6 和 0.4。现有一个待识别的水果，其颜色指标为黄色 x，从条件概率表上查得：苹果的颜色指标为黄色 P(x|c1)=0.3，香蕉的颜色指标为黄色 P(x|c2)=0.7。\n试回答以下问题：\n（1）请写出后验概率P(c|x)公式。\n（2）请写出朴素贝叶斯最优分类器的表达式。\n（3）使用朴素贝叶斯最优分类器，对水果的类别进行预测（要求给出具体过程）。",
              a: "（1）\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><mi>P</mi><mrow><mo stretchy=\"false\" fence=\"true\" form=\"prefix\">(</mo><mrow><mi>c</mi></mrow><mo separator=\"true\">|</mo><mrow><mi>x</mi></mrow><mo stretchy=\"false\" fence=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac><mrow><mi>P</mi><mrow><mo stretchy=\"false\" fence=\"true\" form=\"prefix\">(</mo><mrow><mi>c</mi></mrow><mo stretchy=\"false\" fence=\"true\" form=\"postfix\">)</mo></mrow><mi>P</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">|</mo><mi>c</mi><mo stretchy=\"false\">)</mo></mrow><mrow><mi>P</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo></mrow></mfrac></math>\n（2）\n<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"block\"><msub><mrow><mi>h</mi></mrow><mrow><mi>n</mi><mi>b</mi></mrow></msub><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>=</mo><munder><mrow><mi mathvariant=\"normal\">argmax</mi></mrow><mrow><mi>c</mi><mo>∈</mo><mi>y</mi></mrow></munder><mspace width=\"0.25em\"/><mi>P</mi><mo stretchy=\"false\">(</mo><mi>c</mi><mo stretchy=\"false\">)</mo><mrow><munderover><mo largeop=\"true\">∏</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>d</mi></mrow></munderover><mrow><mi>P</mi><mo stretchy=\"false\">(</mo><msub><mrow><mi>x</mi></mrow><mrow><mi>i</mi></mrow></msub><mo stretchy=\"false\">|</mo><mi>c</mi><mo stretchy=\"false\">)</mo></mrow></mrow></math>\n（3）① 计算 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi>P</mi><mo stretchy=\"false\">(</mo><msub><mrow><mi>c</mi></mrow><mrow><mn>1</mn></mrow></msub><mo stretchy=\"false\">|</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>∝</mo><mi>P</mi><mo stretchy=\"false\">(</mo><msub><mrow><mi>c</mi></mrow><mrow><mn>1</mn></mrow></msub><mo stretchy=\"false\">)</mo><mo>·</mo><mi>P</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">|</mo><msub><mrow><mi>c</mi></mrow><mrow><mn>1</mn></mrow></msub><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.6</mn><mo>×</mo><mn>0.3</mn><mo>=</mo><mn>0.18</mn></math>\n② 计算 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi>P</mi><mo stretchy=\"false\">(</mo><msub><mrow><mi>c</mi></mrow><mrow><mn>2</mn></mrow></msub><mo stretchy=\"false\">|</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>∝</mo><mi>P</mi><mo stretchy=\"false\">(</mo><msub><mrow><mi>c</mi></mrow><mrow><mn>2</mn></mrow></msub><mo stretchy=\"false\">)</mo><mo>·</mo><mi>P</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">|</mo><msub><mrow><mi>c</mi></mrow><mrow><mn>2</mn></mrow></msub><mo stretchy=\"false\">)</mo><mo>=</mo><mn>0.4</mn><mo>×</mo><mn>0.7</mn><mo>=</mo><mn>0.28</mn></math>\n③ 比较 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi>P</mi><mo stretchy=\"false\">(</mo><msub><mrow><mi>c</mi></mrow><mrow><mn>1</mn></mrow></msub><mo stretchy=\"false\">)</mo><mo>·</mo><mi>P</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">|</mo><msub><mrow><mi>c</mi></mrow><mrow><mn>1</mn></mrow></msub><mo stretchy=\"false\">)</mo><mo>&lt;</mo><mi>P</mi><mo stretchy=\"false\">(</mo><msub><mrow><mi>c</mi></mrow><mrow><mn>2</mn></mrow></msub><mo stretchy=\"false\">)</mo><mo>·</mo><mi>P</mi><mo stretchy=\"false\">(</mo><mi>x</mi><mo stretchy=\"false\">|</mo><msub><mrow><mi>c</mi></mrow><mrow><mn>2</mn></mrow></msub><mo stretchy=\"false\">)</mo></math>\n④ ∵ <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi>P</mi><mo stretchy=\"false\">(</mo><msub><mrow><mi>c</mi></mrow><mrow><mn>2</mn></mrow></msub><mo stretchy=\"false\">|</mo><mi>x</mi><mo stretchy=\"false\">)</mo><mo>&gt;</mo><mi>P</mi><mo stretchy=\"false\">(</mo><msub><mrow><mi>c</mi></mrow><mrow><mn>1</mn></mrow></msub><mo stretchy=\"false\">|</mo><mi>x</mi><mo stretchy=\"false\">)</mo></math>\n∴ 该水果为 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mrow><mi mathvariant=\"bold-italic\">c</mi></mrow><mrow><mn mathvariant=\"bold\">2</mn></mrow></msub></math> 香蕉",
            },
          ]
        },
      ]
    },
  ]
});
