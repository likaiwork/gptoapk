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

const CODE =
  "bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono";

const PLAY_PROTECT = (
  <>
    <p>
      侧载 APK 时最让人摸不着头脑的，往往不是安装失败，而是装完弹出一个「此应用可能有害」的警告，或者干脆被系统悄悄拦掉。背后的主角基本都是{" "}
      <strong>Google Play Protect</strong>。它既不是杀毒软件，也不是单纯的建议，而是一套常驻在设备上的扫描和拦截机制。这篇把它讲清楚：它到底扫什么、什么时候拦、误报怎么排，以及哪些情况你<strong>不该</strong>为了装一个包去关掉它。
    </p>

    <h2>Play Protect 是什么</h2>
    <p>
      Play Protect 是 Google 内建在 Android 系统（通过 Google Play 服务）里的安全组件，主要做四件事：对已安装和待安装的 APK 做本地静态扫描、把应用信息发给 Google 比对已知恶意样本库、在应用行为异常时实时提示、并定期对设备上的应用再做一遍扫描。
    </p>
    <p>
      它不是「只保护 Play 商店的应用」，而是<strong>对设备上所有应用生效</strong>，包括你手动侧载的 APK。这就是为什么明明没从商店装，也会被它警告。
    </p>

    <h2>它为什么拦你，而不是别人</h2>
    <ul className="list-disc pl-6 space-y-1 my-4">
      <li>
        <strong>签名与来源</strong>：未通过 Google Play 审核、安装量极少的包，风险评分高；
      </li>
      <li>
        <strong>已知恶意特征</strong>：包内代码与恶意样本库匹配（比如混淆过的加载器、滥用无障碍权限的模块）；
      </li>
      <li>
        <strong>危险权限组合</strong>：短信 + 无障碍 + 设备管理员这类组合，是木马的常见套路；
      </li>
      <li>
        <strong>以旧版本安装</strong>：用有已知漏洞的旧版包替换新版；
      </li>
      <li>
        <strong>请求关闭保护的包</strong>：某些灰色应用会引导用户关闭 Play Protect，行为本身就被标记。
      </li>
    </ul>
    <p>
      换句话说，它<strong>不是看「你有没有从商店下载」</strong>，而是看这个包「看起来像不像会害你」。正版应用被误报，通常是因为签名对不上官方，或者是被第三方站二次打包过。
    </p>

    <h2>误报还是真有问题：先分清再动手</h2>
    <p>在关掉任何保护之前，花两分钟验证包的来源。</p>
    <p>
      <strong>第一步：确认签名是官方的</strong>
    </p>
    <pre className={`${CODE} block p-3 overflow-x-auto my-3`}>
      <code>{`apksigner verify --print-certs com.example.app.apk
# 对比签名指纹是否和应用官网/Play 页面公布的一致`}</code>
    </pre>
    <p>
      如果指纹对不上官方，那它不是「误报」——它是被改过的包，<strong>直接删掉</strong>。
    </p>
    <p>
      <strong>第二步：算哈希，核对官方源</strong>
    </p>
    <pre className={`${CODE} block p-3 overflow-x-auto my-3`}>
      <code>{`shasum -a 256 com.example.app.apk`}</code>
    </pre>
    <p>
      从官方发布渠道拿到 SHA-256 一对比，值一样说明文件没被篡改。
    </p>
    <p>
      <strong>第三步：看它要什么权限</strong>
    </p>
    <pre className={`${CODE} block p-3 overflow-x-auto my-3`}>
      <code>{`aapt dump permissions com.example.app.apk`}</code>
    </pre>
    <p>一个计算器要「读取短信」和「无障碍服务」，就该提高警惕。</p>

    <h2>怎么处理（按风险从低到高）</h2>
    <p>
      <strong>情况 A：签名对、哈希对、权限正常 → 典型误报。</strong>
      在弹窗里选「仍要安装 / 无视」；装完后如果还被「定期扫描」盯上，可以在设置里对<strong>单个应用</strong>关闭扫描，而不是全关。
    </p>
    <p>
      <strong>情况 B：小众或开源自建应用被拦。</strong>
      多见于自编译版本、内测包。确认来源可信后，选择「安装」；安装后 Play Protect 可能几天后再扫一次，走同样流程即可。
    </p>
    <p>
      <strong>情况 C：确认恶意 → 别装。</strong>
      直接删除文件。别为了「先装上看看」而去关保护。
    </p>
    <p>
      如果确实需要临时关闭（用完就恢复）：设置 → Google → Play Protect → 齿轮图标 → 关闭「扫描应用」。<strong>装完务必重新打开</strong>。长期关闭等于把整台设备的安全防线让掉。
    </p>

    <h2>哪些「教你关保护」的教程要警惕</h2>
    <ul className="list-disc pl-6 space-y-1 my-4">
      <li>正规应用的官方教程<strong>不会</strong>要求你长期关掉安全扫描；</li>
      <li>
        如果某应用在安装页明确写着「请先关闭 Play Protect 和未知来源安装限制」，它大概率来自非正规渠道；
      </li>
      <li>关掉后应用要求你授予无解除按钮的无障碍权限，这几乎可以判定为风险软件。</li>
    </ul>
    <p>
      记住顺序：<strong>先验证，再决定；能不动保护就不动</strong>。
    </p>

    <h2>快速核对清单</h2>
    <ol className="list-decimal pl-6 space-y-1 my-4">
      <li>弹警告先别慌，别急着找「关闭教程」；</li>
      <li>
        <code className={CODE}>apksigner verify</code> 看签名对不对官方；
      </li>
      <li>
        <code className={CODE}>shasum -a 256</code> 对哈希；
      </li>
      <li>
        <code className={CODE}>aapt dump permissions</code> 看权限是否离谱；
      </li>
      <li>全部正常才选择「仍要安装」；</li>
      <li>需要临时关保护，<strong>用完一定恢复</strong>。</li>
    </ol>
    <p>
      Play Protect 的价值在于挡住绝大多数「手滑装了木马」的场景。它偶尔会误伤，但处理误报的正确姿势是<strong>验证</strong>，不是<strong>绕过</strong>。想找一个可靠的对照来源核对哈希/包名/版本，可以看{" "}
      <a
        href="https://gptoapk.com"
        className="text-blue-600 dark:text-blue-400 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        gptoapk.com
      </a>
      ，它会公布包名、版本和校验值。
    </p>
  </>
);

const ANDROID15 = (
  <>
    <p>
      从 Android 14 开始，Google 逐步收紧了「装非应用商店应用」的流程；到了 Android 15 和 16，限制不再只是「你确定要装吗」的弹窗，而是涉及安装权限、后台启动、文件访问的实际收紧。很多人在新机上发现「以前能装的 APK，现在装不上或装了也不对劲」，原因多半就在这里。这篇把 Android 15/16 上真正影响侧载的变化逐条拆开，给出对应的应对办法。
    </p>

    <h2>变化一：安装未知应用的权限更细</h2>
    <ul className="list-disc pl-6 space-y-1 my-4">
      <li>授权只对<strong>特定来源应用</strong>（比如某个浏览器或文件管理器）有效；</li>
      <li>部分机型在你多次侧载后，会要求重新确认来源；</li>
      <li>
        走 <code className={CODE}>adb install</code> 的方式<strong>不受此限</strong>，因为 ADB 本身被视为受信通道。
      </li>
    </ul>
    <p>
      <strong>应对：</strong> 如果经常用文件管理器装包，确认它的「安装未知应用」权限是开着的；批量或多包安装优先用 ADB。
    </p>

    <h2>变化二：针对「以旧版本覆盖」的限制</h2>
    <p>
      Android 15 起，系统对<strong>降级安装</strong>更加谨慎：用较低{" "}
      <code className={CODE}>versionCode</code> 的包覆盖已安装应用，会被默认拒绝，除非开发者显式声明允许。
    </p>
    <pre className={`${CODE} block p-3 overflow-x-auto my-3`}>
      <code>{`# 降级安装需要显式加参数
adb install -r -d com.example.app.apk
# -d 允许降级（downgrade），不加会报 INSTALL_FAILED_VERSION_DOWNGRADE`}</code>
    </pre>
    <p>
      <strong>应对：</strong> 需要回退版本时，先备份数据，再用{" "}
      <code className={CODE}>-d</code>；普通升级用{" "}
      <code className={CODE}>-r</code> 即可。别用第三方「一键降级」工具，很多会顺手清数据。
    </p>

    <h2>变化三：后台启动与「受限设置」</h2>
    <p>
      Android 15 加强了后台活动限制。一些老应用装了之后「像死了一样」，不是崩溃，而是被系统压住后台。系统会提示「此应用针对旧版 Android 构建」；旧应用的目标 SDK 过低，会被限制后台运行、精确闹钟等。
    </p>
    <p>
      <strong>应对：</strong> 设置 → 应用 → 选择该应用 → 电池 → 选「不受限制」；如果是长期依赖的老应用，检查是否有更高 targetSdk 的新版本；不要为了压后台而给来路不明的应用开「自启动 + 无障碍」全家桶。
    </p>

    <h2>变化四：读写存储的改动</h2>
    <p>
      Android 15 进一步推进<strong>分区存储</strong>，应用随意读写{" "}
      <code className={CODE}>/sdcard</code> 任意目录的旧做法持续失效。依赖大存储的游戏（带 OBB 的）尤其容易出问题。
    </p>
    <p>
      <strong>应对 OBB / 数据包：</strong> OBB 要放在{" "}
      <code className={CODE}>Android/obb/&lt;包名&gt;/</code> 下，新版系统对这里仍保留应用私有访问；部分机器需通过{" "}
      <code className={CODE}>adb push</code> 放入再启动应用，才能被正确识别：
    </p>
    <pre className={`${CODE} block p-3 overflow-x-auto my-3`}>
      <code>{`adb push main.1.com.example.obb /sdcard/Android/obb/com.example.app/`}</code>
    </pre>
    <p>
      遇到「下载了数据包但应用提示未下载」，先确认路径和文件名完全一致。
    </p>

    <h2>变化五：更明显的「来源与签名」校验</h2>
    <p>
      新系统在安装时会更强地校验包签名与来源一致性。被二次打包、签名残缺的包，报错更早、提示更明确：
    </p>
    <ul className="list-disc pl-6 space-y-1 my-4">
      <li>
        <code className={CODE}>INSTALL_FAILED_INVALID_APK</code>：包损坏或签名结构不对；
      </li>
      <li>
        <code className={CODE}>INSTALL_FAILED_UPDATE_INCOMPATIBLE</code>：签名与已装版本不一致。
      </li>
    </ul>
    <p>
      <strong>应对：</strong> 用{" "}
      <code className={CODE}>apksigner verify --print-certs com.example.app.apk</code>{" "}
      看清证书，和官方比对。签名不一致时，<strong>不要</strong>强行覆盖——要么卸载旧版再装（会丢数据，先备份），要么找官方签名一致的包。
    </p>

    <h2>通用应对清单</h2>
    <ol className="list-decimal pl-6 space-y-1 my-4">
      <li>
        <strong>优先用 ADB</strong>：<code className={CODE}>adb install -r</code>{" "}
        在收紧的权限体系下最省心；
      </li>
      <li>
        <strong>升级带 -r，降级带 -r -d</strong>，并先说清楚会丢不丢数据；
      </li>
      <li>
        <strong>OBB 走固定路径</strong>，必要时{" "}
        <code className={CODE}>adb push</code>；
      </li>
      <li>
        <strong>老应用装完去电池设置放开后台</strong>；
      </li>
      <li>
        <strong>签名对不上别硬覆盖</strong>，先决定备份还是放弃；
      </li>
      <li>不要为了绕过限制去关 Play Protect 或开一堆高危权限。</li>
    </ol>

    <h2>一个常见误区</h2>
    <p>
      很多人把新系统上的失败归咎于「系统不让装了，得刷机/降级系统」。绝大多数情况并非如此——Android 15/16 只是把<strong>流程变严、提示变清楚</strong>，符合规范的包依然能装。真正卡住的通常是：签名不一致、OBB 没放对、或权限没给对。<strong>按报错码逐条排查</strong>，比折腾系统有效得多。
    </p>
    <p>
      新系统的限制方向很明确：默认更安全，但给愿意折腾的人留了正规通道（ADB、显式参数、正确的存储路径）。理解这套规则，侧载在新机型上一样顺畅。需要最新版本的安装包，可以去{" "}
      <a
        href="https://gptoapk.com"
        className="text-blue-600 dark:text-blue-400 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        gptoapk.com
      </a>
      {" "}获取，并核对包名与版本号。
    </p>
  </>
);

export const zhPosts20261207A = [
  {
    slug: "google-play-protect-blocking-apk-zh",
    title:
      "Google Play Protect 详解：为什么它拦截你的 APK，怎么安全处理",
    description:
      "装完 APK 弹「此应用可能有害」或被悄悄拦掉，背后是 Google Play Protect。本文讲清它扫什么、什么时候拦，误报与真威胁怎么区分，以及哪些情况不该为了装一个包去关掉它。",
    date: "2026-12-07",
    readTime: "7 分钟",
    tags: ["Android安全", "APK", "Play Protect", "侧载", "安全检测"],
    content: PLAY_PROTECT,
  },
  {
    slug: "android-15-16-sideload-limits-zh",
    title:
      "Android 15 / 16 侧载新限制：APK 安装方式有哪些变化，怎么应对",
    description:
      "Android 15/16 收紧了侧载：安装权限更细、降级受限、后台被压、分区存储、签名校验更严。本文逐条拆解变化，并给出 ADB 安装、OBB 放置、降级参数等对应解法。",
    date: "2026-12-07",
    readTime: "7 分钟",
    tags: ["Android 15", "Android 16", "侧载", "APK安装", "兼容性"],
    content: ANDROID15,
  },
];

export const zhPosts20261207AList = toList(zhPosts20261207A);
