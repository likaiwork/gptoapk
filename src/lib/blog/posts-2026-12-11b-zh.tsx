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
      <p>{"上一篇讲\"六层安全检测\"，重点在\"这个包安不安全\"。这一篇讲另一类高频问题："}<strong>{"这个包能不能装在你的手机上、装了会不会闪退。"}</strong></p>
      <p>{"\"不兼容\"在 Android 上有好几种完全不同的表现，很多人却把它们混在一起："}</p>
<ul className="list-disc pl-6 space-y-1"><li>安装时直接提示"应用未安装"——往往是签名冲突或架构不对。</li><li>装上了但一打开就闪退——往往是 targetSdk / API 版本或原生库架构问题。</li><li>装上了、能开、但某些功能用不了——往往是权限模型变化或依赖的系统组件版本不符。</li></ul>
      <p>这些问题各有各的原因，也各有各的检查方法。本文给一套可落地的兼容性判断流程，从"看你的设备"到"看这个包"，一步步对上。</p>
      <h2>一、先搞清楚你的设备底细</h2>
      <p>判断兼容性的第一步不是看 APK，是看你的手机。至少要知道三样东西：</p>
      <h3>1. Android 版本</h3>
<ul className="list-disc pl-6 space-y-1"><li>设置 → 关于手机 → Android 版本。</li><li>或用 adb：</li></ul>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell getprop ro.build.version.release\nadb shell getprop ro.build.version.sdk"}</code></pre>
      <p>{"第一个是版本号（如 Android 14），第二个是 API Level（如 34）。"}<strong>{"API Level 才是真正决定兼容性的东西"}</strong>{"，版本号只是它的营销叫法。"}</p>
      <h3>2. CPU 架构（ABI）</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell getprop ro.product.cpu.abi"}</code></pre>
      <p>常见结果：</p>
<ul className="list-disc pl-6 space-y-1"><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a"}</code>{"：现在绝大多数手机。"}</li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"armeabi-v7a"}</code>{"：老一点的 32 位 ARM。"}</li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86_64"}</code>{" / "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86"}</code>{"：模拟器和少数平板/Chromebook。"}</li></ul>
      <h3>3. 是否是 64 位系统</h3>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a"}</code>{" 也能跑 32 位 App（向后兼容），但反过来的 32 位系统跑不了 64 位 App。这个方向性很重要。"}</p>
      <h2>二、看懂 APK 里的三组关键数字</h2>
      <p>{"拿到包之后，用 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2"}</code>{" 或 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apkanalyzer"}</code>{" 把它的元数据 dump 出来："}</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | head -20"}</code></pre>
      <p>会看到三组关键信息：</p>
      <h3>1. minSdkVersion —— 最低能装到哪</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"sdkVersion:'24'"}</code></pre>
      <p><strong>{"意思是 Android 7.0（API 24）及以上才能装。你的设备 API 低于它，就装不上"}</strong>{"，系统一般会直接拒绝安装。"}</p>
      <h3>2. targetSdkVersion —— 面向哪个版本开发</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"targetSdkVersion:'34'"}</code></pre>
      <p>这个值决定了 App 在系统眼里"以什么规则运行"。它不直接决定能不能装，但决定了：</p>
<ul className="list-disc pl-6 space-y-1"><li><strong>{"权限行为"}</strong>{"：新版 Android 对后台定位、通知、存储权限的管控是按 targetSdk 分的。"}</li><li><strong>{"行为兼容"}</strong>{"：targetSdk 太低的 App，新版系统可能会弹\"此应用专为旧版 Android 打造\"的警告，甚至限制运行。"}</li></ul>
      <h3>3. native-code —— 原生库架构</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"native-code: 'arm64-v8a' 'armeabi-v7a'"}</code></pre>
      <p>如果这个包没有包含你设备需要的架构，即使装上了，一调用原生库就崩。</p>
      <h2>三、四种"不兼容"表现，四种原因</h2>
      <p>把症状对上原因，排查效率最高。</p>
      <h3>表现 A：安装直接失败，"应用未安装"</h3>
      <p>最常见的三个原因：</p>
<ul className="list-disc pl-6 space-y-1"><li><strong>{"minSdk 高于你的系统版本"}</strong>{"——包要求 API 30，你是 API 28。"}</li><li><strong>{"架构不匹配"}</strong>{"——包只有 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a"}</code>{"，你设备是 32 位。"}</li><li><strong>{"签名冲突"}</strong>{"——你已经装了同包名但签名不同的版本（比如官方版和第三方修改版），系统不让覆盖。"}</li></ul>
      <p>排查顺序：先看 minSdk，再看架构，最后看是不是要卸载旧版。</p>
      <h3>表现 B：装上了，一打开就闪退</h3>
<ul className="list-disc pl-6 space-y-1"><li><strong>{"原生库架构缺失"}</strong>{"——包声称支持你的架构，但某个 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".so"}</code>{" 只给了别的架构。"}</li><li><strong>{"targetSdk 过低导致的行为不兼容"}</strong>{"——新版系统收紧的 API 在老 targetSdk 的 App 上表现异常。"}</li><li><strong>{"依赖的 Google Play Services 缺失或被禁用"}</strong>{"——很多 App 强依赖 GMS，没有就崩。"}</li></ul>
      <p>排查方法：接上 adb 看崩溃日志：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb logcat | grep -iE 'FATAL|AndroidRuntime'"}</code></pre>
      <p>{"崩溃堆栈第一行通常就是答案（"}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"UnsatisfiedLinkError"}</code>{" = 架构问题，"}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"NoClassDefFoundError"}</code>{" = 依赖缺失）。"}</p>
      <h3>表现 C：能开，但某功能用不了</h3>
<ul className="list-disc pl-6 space-y-1"><li><strong>{"权限模型变化"}</strong>{"——比如存储权限从 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"WRITE_EXTERNAL_STORAGE"}</code>{" 变成了分区存储，老 App 在新系统上读写失败。"}</li><li><strong>{"缺少某个系统组件"}</strong>{"——比如没有 WebView、没有某个厂商服务。"}</li><li><strong>{"64 位迁移问题"}</strong>{"——某些库在 64 位下行为不同。"}</li></ul>
      <h3>表现 D：装上后系统提示"专为旧版 Android 打造"</h3>
      <p>这是 Android 12+ 对 targetSdk 过低应用的提示。能装、能用，但系统已经把你的"不兼容"风险明示出来了。能用不代表安全，这类包尽量别长期用。</p>
      <h2>四、一秒判断法：把设备参数和包参数对上</h2>
      <p>最直接的判断，是把下面这张表两边对上：</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">检查项</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">你的设备怎么查</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">APK 怎么查</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">通则</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">系统 API</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">ro.build.version.sdk</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">sdkVersion</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">设备 API ≥ minSdk</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">CPU 架构</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">ro.product.cpu.abi</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">native-code</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">包包含你的架构</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">是否 64 位</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">abi 是否为 arm64-v8a</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">是否含 64 位 so</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">32 位机不能跑纯 64 位包</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">已装版本的签名</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">包的签名</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">同包名必须同签名</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">GMS 依赖</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">是否装了 Google 服务</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">是否声明依赖 GMS</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">依赖则必须有</td></tr></tbody>
      </table></div>
      <p>把这五栏对完，90% 的兼容性问题都能定位。</p>
      <h2>五、给不同设备的具体策略</h2>
      <h3>老手机（Android 8 及以下）</h3>
<ul className="list-disc pl-6 space-y-1"><li>优先找 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"minSdk"}</code>{" 低的版本，或者找历史版本归档。"}</li><li>注意很多新 App 已经放弃了 32 位支持，老设备可能无包可装。</li></ul>
      <h3>新手机（Android 14+）</h3>
<ul className="list-disc pl-6 space-y-1"><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"targetSdk"}</code>{" 太低的包会被系统警告，尽量选 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"targetSdk"}</code>{" ≥ 33 的版本。"}</li><li>新系统的权限管控更严，老 App 的"自动授权"套路基本失效。</li></ul>
      <h3>模拟器 / 平板</h3>
<ul className="list-disc pl-6 space-y-1"><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86_64"}</code>{" 架构，只含 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a"}</code>{" 的包跑不了，除非模拟器有 ARM 转译。"}</li></ul>
      <h2>六、下载前就能做的三个预判</h2>
<ul className="list-disc pl-6 space-y-1"><li><strong>{"看下载页有没有写\"支持 Android X 及以上\""}</strong>{"——正规站点会标明最低版本。"}</li><li><strong>{"看包大小和架构说明"}</strong>{"——有些站会明示\"arm64 版\"\"通用版\"。"}</li><li><strong>{"优先下\"通用包\""}</strong>{"——包含多个架构的 APK（universal）体积大，但兼容性最好，适合不确定设备架构时用。"}</li></ul>
      <h2>常见问题</h2>
      <p><strong>{"Q：为什么别人能装我不能装？"}</strong>{" 先对比两边手机的 Android 版本和 CPU 架构，绝大多数差异来自这两项。其次看是不是已经装了同名的旧版本导致签名冲突。"}</p>
      <p><strong>{"Q：64 位包能在 32 位手机上装吗？"}</strong>{" 不能。32 位系统无法运行 64 位原生库，即使安装器放过，运行时也会崩。"}</p>
      <p><strong>{"Q：targetSdk 低就一定有风险吗？"}</strong>{" 不一定直接有恶意风险，但意味着 App 没适配新系统的安全模型，权限行为可能不受新规则约束，长期使用要谨慎。"}</p>
      <p><strong>{"Q：装了闪退，是不是包坏了？"}</strong>{" 不一定。包可能是好的，只是跟你设备不匹配。先看 logcat 的崩溃原因，再决定是换包还是重下。"}</p>
      <h2>小结</h2>
      <p>{"APK 兼容性判断本质上是"}<strong>{"把设备的三个参数（API、架构、签名）和包的三个参数（minSdk、native-code、签名）对上"}</strong>{"。装不上多半是 minSdk 或架构，闪退多半是架构或依赖，功能异常多半是权限模型。按\"先看设备、再看包、症状对原因\"的顺序排查，比盲目重下换源高效得多。"}</p>
  </>
);

export const zhPosts20261211BList = [
  {
    slug: "apk-version-compatibility-check",
    title: "APK 版本兼容性判断：Android 版本、targetSdk 与架构的完整自查法（2026）",
    description: "APK 装不上、装上闪退、功能用不了——「不兼容」有四种完全不同的表现，原因也各不相同。本文教你怎么读设备的 API Level、CPU 架构和是否 64 位，怎么用 aapt2 读出包的 minSdk、targetSdk、native-code，再把每种症状对上真正的原因，附一张设备与包参数对照表。",
    date: "2026-12-11",
    readTime: "9 min read",
    tags: ["Android","APK","兼容性","Android技巧"],
    content: ARTICLE,
  },
];

export const zhPosts20261211BListList = toList(zhPosts20261211BList);
