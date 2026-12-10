import type { BlogFaqItem } from "@/lib/blog/blog-jsonld";

export type BlogPostEntry = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  tags: string[];
  content: React.ReactNode;
  faqs?: BlogFaqItem[];
};

const toList = (posts: BlogPostEntry[]) =>
  posts.map(({ slug, title, description, date, readTime, tags }) => ({
    slug,
    title,
    description,
    date,
    readTime,
    tags,
  }));

const ARTICLE = (
  <>
      <p>{"前两篇讲的是\"验文件\"和\"挑下载源\"，都属于外围防御。这一篇往最里走一步："}<strong>{"打开包，看它要什么权限。"}</strong></p>
      <p>原因很简单——恶意行为的根靠权限。一个计算器要读短信，一个手电筒要无障碍服务，这本身就是答案。不用等它跑起来，静态看一眼 Manifest 就能筛掉大部分问题包。</p>
      <p>本文给一套可落地的权限扫描流程：拿权限 → 看组件 → 对照 5 类危险行为 → 3 分钟判断。</p>
      <h2>一、三行命令把包拆开</h2>
      <p>{"不需要装 Android Studio，只需要 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2"}</code>{"（SDK build-tools 里的）或 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apkanalyzer"}</code>{"。"}</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# 1. 全部权限\naapt2 dump permissions app.apk\n\n# 2. 危险/运行时权限摘要（会标出 protection level）\naapt2 dump badging app.apk | grep -E 'uses-permission|sdkVersion|package'\n\n# 3. 四大组件 & 导出情况\naapt2 dump xmltree app.apk --file AndroidManifest.xml | grep -E 'activity|service|receiver|provider|exported|permission'"}</code></pre>
      <p>{"有 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apkanalyzer"}</code>{" 的话更省事："}</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apkanalyzer manifest permissions app.apk\napkanalyzer manifest print app.apk | less"}</code></pre>
      <p>把输出保存下来，后面逐项对照。</p>
      <h2>二、先看这几类高危权限</h2>
      <p>普通权限（网络、震动、通知）不必纠结，真正要盯的是下面这些"一旦给了就出事"的权限：</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">权限</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">正常场景</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">危险信号</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code>{" / "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">短信验证码自动填充类 App</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">非短信/银行类应用申请</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"CALL_PHONE"}</code>{" / "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_CALL_LOG"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">拨号、来电识别</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">工具类应用偷偷申请</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"BIND_ACCESSIBILITY_SERVICE"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">无障碍辅助、自动化</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">号称省电/清理/加速的 App</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SYSTEM_ALERT_WINDOW"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">悬浮球、录屏控制</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">无悬浮需求的 App + 转账场景</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"REQUEST_INSTALL_PACKAGES"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">应用商店</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">非商店类 App 静默装其他包</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PACKAGE_USAGE_STATS"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">屏幕时间管理</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">与功能无关的申请</td></tr></tbody>
      </table></div>
      <p><strong>{"规矩很简单：功能不需要的权限，就是攻击面的候选。"}</strong></p>
      <h2>三、5 类危险行为识别表</h2>
      <p>单看权限不够，要结合组件一起看。下面 5 类是最常见的恶意行为模式，每类给出对应特征和判断依据。</p>
      <h3>行为 1：短信与验证码劫持</h3>
      <p>特征：</p>
<ul className="list-disc pl-6 space-y-1"><li>{"申请 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code>{" + "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code>{"。"}</li><li>{"Manifest 里注册了 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"android.provider.Telephony.SMS_RECEIVED"}</code>{" 的 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"receiver"}</code>{"，且 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"android:priority"}</code>{" 很高。"}</li><li>{"receiver 带 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"android:exported=\"true\""}</code>{" 或高优先级拦截。"}</li></ul>
      <p>判断：一个非金融、非短信应用申请短信权限，且注册了接收广播，基本可以标红。这类行为常见于盗刷和二次验证绕过。</p>
      <h3>行为 2：无障碍服务滥用（最隐蔽）</h3>
      <p>特征：</p>
<ul className="list-disc pl-6 space-y-1"><li>{"存在 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"service"}</code>{" 且声明 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"android.permission.BIND_ACCESSIBILITY_SERVICE"}</code>{"。"}</li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"res/xml/"}</code>{" 下有 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"accessibility-service"}</code>{" 配置文件，"}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"canRetrieveWindowContent=\"true\""}</code>{"、"}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"canPerformGestures=\"true\""}</code>{"。"}</li></ul>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump xmltree app.apk --file res/xml/accessibility_service_config.xml"}</code></pre>
      <p>{"判断："}<strong>{"普通工具类、清理类、省电类应用不需要无障碍服务。"}</strong>{" 一旦申请，它就能读取屏幕上的一切内容、模拟点击——这是当前安卓上最危险的权限组合之一。"}</p>
      <h3>行为 3：悬浮窗覆盖与点击劫持</h3>
      <p>特征：</p>
<ul className="list-disc pl-6 space-y-1"><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SYSTEM_ALERT_WINDOW"}</code>{" + 无障碍服务同时存在。"}</li><li>{"存在 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"TYPE_APPLICATION_OVERLAY"}</code>{" 相关代码/资源。"}</li></ul>
      <p>判断：悬浮窗 + 无障碍 = 可以画出假界面盖住真 App，再模拟点击转账按钮。这类组合几乎只在恶意场景出现。</p>
      <h3>行为 4：后台自启、保活与静默安装</h3>
      <p>特征：</p>
<ul className="list-disc pl-6 space-y-1"><li>{"大量 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"BOOT_COMPLETED"}</code>{"、"}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"CONNECTIVITY_CHANGE"}</code>{" 等隐式广播 receiver。"}</li><li>{"申请 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_BOOT_COMPLETED"}</code>{" + "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"FOREGROUND_SERVICE"}</code>{" + "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"WAKE_LOCK"}</code>{"。"}</li><li>{"申请 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"REQUEST_INSTALL_PACKAGES"}</code>{" 但自身不是应用商店。"}</li><li>{"存在 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"JobScheduler"}</code>{" / "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"AlarmManager"}</code>{" 密集调度。"}</li></ul>
      <p>判断：这些拼在一起就是"装了你一个，后台全家桶"。静默安装权限出现在非商店应用身上是强信号。</p>
      <h3>行为 5：动态加载 Dex（落地马）</h3>
      <p>特征：</p>
<ul className="list-disc pl-6 space-y-1"><li>{"硬编码网络下载 + "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"DexClassLoader"}</code>{" / "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"InMemoryDexClassLoader"}</code>{"。"}</li><li>Manifest 本身干净，但有加载外部 dex/jar 的能力。</li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"assets/"}</code>{" 里有加密的二进制块或可疑 dex 片段。"}</li></ul>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"unzip -l app.apk | grep -E '\\.dex|assets/'\nstrings classes.dex | grep -iE 'DexClassLoader|loadDex|http'"}</code></pre>
      <p>判断：静态扫描"看起来很正常"，但运行后会从服务器下载真正的恶意代码。这类包运行前几乎无害，所以必须靠代码特征识别。</p>
      <h2>四、一个真实的拆解示例</h2>
      <p>{"假设你在某站下了一个\"XX 手机清理大师\"，"}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump permissions"}</code>{" 输出里有："}</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"uses-permission: name='android.permission.SYSTEM_ALERT_WINDOW'\nuses-permission: name='android.permission.RECEIVE_BOOT_COMPLETED'\nuses-permission: name='android.permission.REQUEST_INSTALL_PACKAGES'\nuses-permission: name='android.permission.QUERY_ALL_PACKAGES'\nservice ... android.permission.BIND_ACCESSIBILITY_SERVICE"}</code></pre>
      <p>{"一个\"清理工具\"同时要：悬浮窗、开机自启、装别的包、无障碍服务。"}<strong>{"这四条没有一条和\"清理\"有关系。"}</strong>{" 结论：不用跑，直接删。"}</p>
      <h2>五、3 分钟自查流程</h2>
<ol className="list-decimal pl-6 space-y-1"><li><strong>{"拉权限"}</strong>{"："}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump permissions app.apk"}</code>{"，对照第二节高危表，圈出\"功能不需要的\"。"}</li><li><strong>{"看组件"}</strong>{"："}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump xmltree ... | grep exported"}</code>{"，确认没有对外导出的敏感 service/receiver。"}</li><li><strong>{"查无障碍"}</strong>{"：有没有 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"BIND_ACCESSIBILITY_SERVICE"}</code>{"，配置文件是否 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"canRetrieveWindowContent=\"true\""}</code>{"。"}</li><li><strong>{"扫动态加载"}</strong>{"："}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"strings classes.dex | grep -iE 'DexClassLoader|http'"}</code>{"。"}</li><li><strong>{"给结论"}</strong>{"：任一危险组合命中 → 不装；全部干净 → 可装，但安装前仍按上一篇文章做文件校验。"}</li></ol>
      <h2>六、静态扫描的边界</h2>
      <p>{"要诚实说：静态权限扫描能筛掉 80% 的低质量包和明显的马，但"}<strong>{"不能保证干净"}</strong>{"。混淆代码、动态下发、加壳都能绕过字符串匹配。想更稳，配合："}</p>
<ul className="list-disc pl-6 space-y-1"><li>安装前文件哈希校验（见《APK 文件校验》相关文章）。</li><li>沙箱/隔离环境首次运行。</li><li>有争议时用 VirusTotal 交叉验证，别只看一家。</li></ul>
      <h2>常见问题</h2>
      <p><strong>{"Q：没有电脑能查权限吗？"}</strong>{" 可以用一些文件管理器 App 看 APK 信息，但完整度和准确性不如 aapt2。系统设置里\"应用信息 → 权限\"只能看已安装应用的运行权限，看不到 Manifest 全貌。"}</p>
      <p><strong>{"Q：权限少就一定安全吗？"}</strong>{" 不一定。动态加载型恶意代码可以在运行时再请求权限或直接利用系统漏洞。权限少是加分项，不是免死金牌。"}</p>
      <p><strong>{"Q：aapt2 哪里来？"}</strong>{" 在 Android SDK 的 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"build-tools/<版本>/"}</code>{" 目录下，或者从命令行工具包里单独下载。"}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apkanalyzer"}</code>{" 在 cmdline-tools 里。"}</p>
      <p><strong>{"Q：为什么有的正常 App 也申请了一堆权限？"}</strong>{" 历史遗留、第三方 SDK 捆绑是主因。重点不是\"多不多\"，而是\"和功能对不对得上\"。"}</p>
      <h2>小结</h2>
      <p>选源、验文件、扫权限，这三步是一套。权限扫描是性价比最高的一步：几条命令、对照一张表，就能把大部分问题包挡在安装之前。把"功能不需要的权限"当成红线，你会发现自己需要担心的包一下子少了很多。</p>
  </>
);

export const zhPosts20261210AList = [
  {
    slug: "apk-permission-scan-dangerous-behaviors",
    title: "APK 权限扫描实战：从 AndroidManifest 识别 5 类危险行为（2026）",
    description: "讲了怎么验文件、怎么挑源之后，最直接的一步其实是看权限。本文教你用 aapt2 和 apkanalyzer 甩出 APK 的全部权限与组件，对照一张 5 类危险行为的识别表（短信/通话滥用、无障碍服务滥用、悬浮窗覆盖、后台自启与静默安装、动态加载 Dex），附完整命令、真实案例拆解和 3 分钟自查流程，帮你判断一个包里到底藏着什么。",
    date: "2026-12-10",
    readTime: "9 min read",
    tags: ["APK安全","Android权限","恶意软件识别","Android"],
    content: ARTICLE,
  },
];

export const zhPosts20261210AListList = toList(zhPosts20261210AList);
