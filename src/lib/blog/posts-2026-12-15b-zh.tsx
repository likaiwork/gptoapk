import Link from "next/link";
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

const ARTICLE_A = (
  <>
      <h1>APK 装不上？先查设备环境：8 项安装前自检清单（2026）</h1>
      <p>同一个 APK，别人手机上三秒装完，你的手机却提示&quot;应用未安装&quot;&quot;不兼容&quot;或者点了安装按钮毫无反应。十有八九你会怀疑是包坏了——但很多时候，<strong>包是好的，是你这台设备的环境不满足条件</strong>。</p>
      <p>本文列出 8 个最常被忽略的环境因素，每项给出检查方法和判断标准，按顺序查完，基本能定位&quot;为什么装不上&quot;。</p>
      <h2>一、系统版本（minSdkVersion）</h2>
      <p>APK 的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">AndroidManifest.xml</code> 声明了最低支持的 Android 版本。设备系统低于它，安装会被拒。</p>
      <p><strong>检查方法：</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt dump badging app.apk | grep sdkVersion\n# 输出: sdkVersion:'24'  → 最低 Android 7.0"}</code></pre>
      <p>对照你的系统版本（设置 → 关于手机 → Android 版本）。低于它就装不了，只能找适配旧系统的历史版本。</p>
      <p><strong>注意反向问题</strong>：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">targetSdkVersion</code> 过低（比如 targetSdk &lt; 23）的包在 Android 14+ 上行为可能异常，虽然能装但可能闪退。</p>
      <h2>二、CPU 架构（ABI）</h2>
      <p>现代 APK 经常按架构分包：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">arm64-v8a</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">armeabi-v7a</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">x86_64</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">x86</code>。装错架构的包，轻则闪退，重则直接安装失败。</p>
      <p><strong>检查方法：</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell getprop ro.product.cpu.abi\n# 输出: arm64-v8a"}</code></pre>
      <p>再对照包里的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">lib/</code> 目录：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"unzip -l app.apk | grep -E \"^ *[0-9]+.*lib/\""}</code></pre>
      <p>如果包只提供了 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">x86</code> 的 so，而你是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">arm64-v8a</code> 真机，那就别指望能跑。绝大多数国产真机是 <strong>arm64-v8a</strong>，模拟器多为 <strong>x86_64</strong>。</p>
      <h2>三、存储空间</h2>
      <p>&quot;应用未安装&quot;里最冤的一类就是空间不够。系统需要解包、校验、写入，<strong>实际需求往往比包本身大好几倍</strong>。</p>
      <p><strong>检查方法：</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell df -h /data"}</code></pre>
      <p>空间低于剩余包大小的 3～5 倍时，先清理再装。</p>
      <h2>四、&quot;未知来源&quot;安装授权</h2>
      <p>Android 8.0 起不再有全局&quot;允许未知来源&quot;开关，改成了<strong>按来源应用授权</strong>：你是用浏览器下的、还是文件管理器、微信、QQ 传的，就得单独给那个应用&quot;安装未知应用&quot;的权限。</p>
      <p><strong>检查路径：</strong></p>
      <ul className="list-disc pl-6 space-y-1">
        <li>设置 → 应用 → 特殊应用权限 → 安装未知应用 → 找到来源应用 → 允许</li>
        <li>或者：设置 → 应用 → [来源应用] → 安装未知应用 → 打开</li>
      </ul>
      <p><strong>典型表现</strong>：点 APK 没反应、或提示&quot;已阻止安装&quot;。</p>
      <h2>五、设备管理器 / 工作资料限制</h2>
      <p>有些包无法安装，是因为包自身声明了 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">deviceAdmin</code>，或设备上了 MDM、企业工作资料、家长控制。</p>
      <p><strong>检查方法：</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell dumpsys device_policy | grep -i admin"}</code></pre>
      <p>如果设备有管理员策略限制安装，需要先在&quot;设置 → 安全 → 设备管理&quot;里解除对应限制，或退出工作资料账户。</p>
      <h2>六、多用户 / 工作资料</h2>
      <p>同一台设备上可能有多个用户（访客、工作资料、系统用户）。默认的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">adb install</code> 只装到<strong>主用户</strong>，如果你在<strong>工作资料/访客</strong>里看不到应用，是正常的。</p>
      <p><strong>检查方法：</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell pm list users\n# 输出 UserInfo{0:主用户:13}  UserInfo{10:工作资料:30}"}</code></pre>
      <p>要装到指定用户：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb install --user 0 app.apk"}</code></pre>
      <h2>七、安装位置策略（preferred install location）</h2>
      <p>有些包声明了只能装内部存储或外部存储，如果和系统策略冲突，可能装不上。可以在开发者选项里检查&quot;强制允许应用安装到外部存储&quot;或安装位置设置。</p>
      <h2>八、安装来源与签名冲突</h2>
      <p>最后一类不属于&quot;设备环境&quot;但极易和前面混淆：<strong>同包名、不同签名</strong>。</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# 看设备上已装版本的签名\nadb shell pm dump com.example.app | grep -i sign"}</code></pre>
      <p>如果新包的签名和已装版本不一致，覆盖安装会报 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_UPDATE_INCOMPATIBLE</code>。这种情况不是环境问题，是签名冲突，只能卸载旧版——但<strong>卸载会丢数据</strong>。</p>
      <h2>常用 adb 排查命令速查</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb install -r app.apk            # 覆盖安装（保数据）\nadb install -r -d app.apk         # 允许降级并保数据\nadb install --user 0 app.apk      # 装到指定用户\nadb shell pm list users           # 查看多用户\nadb shell getprop ro.product.cpu.abi   # 查 CPU 架构\nadb shell df -h /data             # 查存储空间\naapt dump badging app.apk         # 查包元信息（minSdk/ABI/包名）"}</code></pre>
      <h2>安装前 8 项自检清单</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>[ ] 系统版本 ≥ APK 声明的 minSdk</li>
        <li>[ ] CPU 架构与包的 lib 目录匹配</li>
        <li>[ ] 剩余存储 ≥ 包大小的 3～5 倍</li>
        <li>[ ] 来源应用已获得&quot;安装未知应用&quot;授权</li>
        <li>[ ] 设备没有设备管理员 / MDM 安装限制</li>
        <li>[ ] 确认要装到哪个用户（主用户 / 工作资料）</li>
        <li>[ ] 安装位置策略没有冲突</li>
        <li>[ ] 同包名已装版本的签名与新版一致</li>
      </ul>
      <h2>小结</h2>
      <p>APK 装不上的原因里，<strong>&quot;包坏了&quot;其实排在后面</strong>，更常见的是环境不满足。按&quot;系统版本 → 架构 → 空间 → 授权 → 限制 → 用户 → 位置 → 签名&quot;这八步挨个查，绝大多数&quot;装不上&quot;都能在三十秒内找到答案。</p>
  </>
);

export const zhPosts20261215B = [
  {
    slug: "apk-install-environment-check",
    title: "APK 装不上？先查设备环境：8 项安装前自检清单（2026）",
    description: "同一个 APK 别人能装，你的手机却提示「不兼容」「安装失败」或点安装没反应？很多时候问题不在包，而在设备环境：系统版本、CPU 架构、存储空间、未知来源开关、设备管理权限、安装来源授权、多用户/工作资料、安装位置策略。本文给出 8 项可操作的安装前自检方法和对应命令。",
    date: "2026-12-15",
    readTime: "12 min read",
    tags: ["APK安装", "Android技巧", "安装失败", "设备环境"],
    content: ARTICLE_A,
  },
];

export const zhPosts20261215BList = toList(zhPosts20261215B);
