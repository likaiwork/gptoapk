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

const ARTICLE = (
  <>
      <p>"下载了APK，装到一半报错"——大多数这类问题，其实在下载那一刻就能预见。APK兼容性不是玄学，它有五个硬性条件：<strong>架构、系统版本、屏幕密度、签名、存储/完整性</strong>。这篇讲清楚每一项怎么查、查完怎么判断，让你在安装前就筛掉装不上的包。</p>
      <h2>为什么兼容性问题这么常见</h2>
      <p>Android 生态的碎片化决定了：同一个应用，不同手机可能需要<strong>不同的包</strong>。常见原因：</p>
      <ul>
        <li><strong>CPU 架构</strong>不同（arm64、armeabi-v7a、x86），原生库（.so）对不上；</li>
        <li><strong>Android 系统版本</strong>低于应用要求的最低版本；</li>
        <li>应用用了 <strong>App Bundle 拆分</strong>，单个 APK 只包含部分资源；</li>
        <li><strong>签名不一致</strong>导致覆盖安装失败。</li>
      </ul>
      <p>提前检查，能省下反复下载和试错的时间。</p>
      <h2>检查1：CPU 架构（最常见的不兼容来源）</h2>
      <p>带原生代码的应用（游戏、音视频、部分工具）会编译多份 CPU 架构的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.so</code> 库。手机架构和包内架构不匹配，就会报 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_NO_MATCHING_ABIS</code> 或运行时崩溃。</p>
      <p><strong>查包内架构：</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"unzip -l com.example.app.apk | grep \"lib/\"\n# \u8f93\u51fa\u793a\u4f8b:\n#   lib/arm64-v8a/libnative.so\n#   lib/armeabi-v7a/libnative.so"}</code></pre>
      <p>看 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">lib/</code> 下有哪些目录，就是包含了哪些架构。</p>
      <p><strong>查手机架构：</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"adb shell getprop ro.product.cpu.abi\n# \u73b0\u4ee3\u624b\u673a\u591a\u4e3a: arm64-v8a\n# \u8001\u7684: armeabi-v7a\n# \u6a21\u62df\u5668: x86_64"}</code></pre>
      <p><strong>判断规则：</strong></p>
      <ul>
        <li>手机是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">arm64-v8a</code>，包里必须有 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">arm64-v8a</code>，否则只能跑 32 位兼容层（有些系统已移除）；</li>
        <li>手机是 32 位 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">armeabi-v7a</code>，无法安装只有 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">arm64-v8a</code> 的包；</li>
        <li>包里没有任何 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">lib/</code> 目录 → 纯 Java/Kotlin 应用，架构无关，不用担心。</li>
      </ul>
      <h2>检查2：最低系统版本（minSdk）</h2>
      <p>每个应用都声明了最低支持的 Android 版本。版本不够，安装直接被拒。</p>
      <p><strong>查包要求：</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"aapt dump badging com.example.app.apk | grep sdkVersion\n# sdkVersion:'24'          \u2190 \u6700\u4f4e\u9700\u8981 Android 7.0\n# targetSdkVersion:'34'"}</code></pre>
      <p><strong>查手机版本：</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"adb shell getprop ro.build.version.sdk\n# \u4f8b\u5982: 34  \u2192 Android 14"}</code></pre>
      <p><strong>对照速查：</strong></p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">sdkVersion</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Android 版本</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">21</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">5.0</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">23</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">6.0</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">24</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">7.0</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">26</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">8.0</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">29</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">10</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">31</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">12</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">33</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">13</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">34</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">14</td></tr></tbody></table></div>
      <p>手机 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">ro.build.version.sdk</code> ≥ 包的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">sdkVersion</code> 才能装。顺便看 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">targetSdkVersion</code>：太低（比如低于 28）说明应用很久没更新，在新系统上容易出现权限、后台限制等问题，能装但可能不好用。</p>
      <h2>检查3：屏幕密度与资源（拆分包的坑）</h2>
      <p>Google Play 分发时会把应用按<strong>屏幕密度、语言、架构</strong>拆成多个 APK。如果你从别处拿到的单个包只是其中一个 split，可能出现：</p>
      <ul>
        <li>装上了但界面变形/图标缺失（缺对应密度的资源）；</li>
        <li>提示缺少 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">config.arm64_v8a</code> 或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">config.zh</code> 等 split；</li>
        <li>打开闪退（缺主 split）。</li>
      </ul>
      <p><strong>检查方法：</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"aapt dump badging com.example.app.apk | grep -E \"densities|splits\""}</code></pre>
      <p>如果看到 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">splits=</code> 里包含 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">config.xxx</code>，说明这是个 split 包，需要配套的主包 + 全部分包一起装，或者改用<strong>未拆分的 universal APK</strong>。网页下载站一般提供 universal 版，优先选它，兼容性最好。</p>
      <h2>检查4：签名一致性（覆盖安装的前提）</h2>
      <p>如果手机上已经装了同包名的应用，新包必须<strong>用同一证书签名</strong>才能覆盖安装，否则报 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_UPDATE_INCOMPATIBLE</code>。</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"apksigner verify --print-certs new.apk"}</code></pre>
      <p>对比已装应用的签名（部分手机可在应用信息里查看，或用 MT管理器等工具读取）。不一致时，只能先卸载旧版再装——但<strong>卸载会清数据</strong>，重要数据记得先备份。</p>
      <p>注意：这也是"从别处下的包覆盖官方包失败"的常见原因——不是包坏了，是签名不同。</p>
      <h2>检查5：存储与完整性</h2>
      <p>系统版本、架构都对，还是装不上，看这两点：</p>
      <ul>
        <li><strong>可用空间</strong>：安装不仅需要包大小，还需要解压后约 2~3 倍的空间，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_INSUFFICIENT_STORAGE</code> 经常是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">/data</code> 分区不够，不是总空间不够；</li>
        <li><strong>文件完整性</strong>：下载不完整（尤其断点续传失败）会导致解析失败。用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">shasum -a 256</code> 和官方哈希比对，或重新下载。</li>
      </ul>
      <h2>一步到位的组合命令</h2>
      <p>把上面核心检查串成一条，快速判断：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"APK=com.example.app.apk\necho \"== \u67b6\u6784 ==\"; unzip -l $APK | grep \"lib/\" | head\necho \"== \u7cfb\u7edf\u8981\u6c42 ==\"; aapt dump badging $APK | grep -E \"sdkVersion|splits\"\necho \"== \u7b7e\u540d ==\"; apksigner verify --print-certs $APK | head -3\necho \"== \u624b\u673a ==\"; adb shell getprop ro.product.cpu.abi; adb shell getprop ro.build.version.sdk"}</code></pre>
      <p>四项对得上，基本就能装。</p>
      <h2>常见误区</h2>
      <ul>
        <li><strong>"包越大功能越全"</strong>：不一定，可能是包含了多架构多密度的 universal 版，反而兼容性最好；</li>
        <li><strong>"装上了就没兼容问题"</strong>：某些架构不匹配会在运行时崩溃，而非安装时，所以架构检查仍有意义；</li>
        <li><strong>"覆盖安装失败就是包有毒"</strong>：通常是签名不同，先确认签名再下结论；</li>
        <li><strong>"老系统能装新版App"</strong>：反过来才常见——新版往往提高了 minSdk。</li>
      </ul>
      <h2>小结</h2>
      <p>APK兼容性检查只需盯住五个点：<strong>架构、minSdk、拆分包、签名、空间与完整性</strong>。下载后用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">aapt dump badging</code> 加一条 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">adb</code> 命令，一分钟就能判断能不能装，避免"下了一堆、装了个报错"的循环。优先选 universal APK，跨机型兼容性最稳。</p>
  </>
);

export const zhPosts20261204B = [
  {
    slug: "APK\u517c\u5bb9\u6027\u68c0\u67e5\u65b9\u6cd5",
    title: "APK 兼容性检查：安装前怎么判断这个包能不能装",
    description: "「装到一半报错」大多在下载那一刻就能预见。APK 兼容性取决于五个硬性条件：CPU 架构、最低系统版本、拆分包、签名、存储与完整性。本文用 aapt 和 adb 教你怎么逐项检查、怎么解读结果，并给出常见误区与速查命令。",
    date: "2026-12-04",
    readTime: "9 min read",
    tags: ["APK兼容性", "CPU架构", "minSdk", "拆分包", "安卓技巧"],
    content: ARTICLE,
  },
];

export const zhPosts20261204BList = toList(zhPosts20261204B);
