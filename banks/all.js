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
              e: "HttpSession 默认失效时间为 30 分钟，可通过 web.xml 的 <session-config><session-timeout> 配置，Spring Boot 也可用 server.servlet.session.timeout 设置。",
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
            { q: "Spring Boot项目必须使用外置Tomcat才能运行。", a: false, e: "Spring Boot 内嵌 Web 容器，可直接 java -jar 运行，不必部署到外置 Tomcat。" },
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
              q: "以下关于 HttpServletRequest 对象的说法，正确的有",
              o: ["getRequestDispatcher() 用于获取请求转发器", "getParameter() 用于获取请求参数", "setAttribute() 用于存储请求级数据", "getSession() 用于获取当前会话"],
              a: "ABCD",
              e: "getRequestDispatcher 取转发器、getParameter 取参数、setAttribute 存请求级数据、getSession 取会话，四项均正确。",
            },
            {
              q: "以下属于Spring常用注解的有",
              o: ["@Autowired", "@Component", "@Controller", "@Service"],
              a: "ABCD",
              e: "@Autowired、@Component、@Controller、@Service 都是 Spring 常用注解，分别用于依赖注入与组件声明。",
            },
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
              a: [["HttpServletRequest"]],
              e: "通过 request.getSession() 获取当前会话，不存在时创建；request 即 HttpServletRequest 对象。",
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
