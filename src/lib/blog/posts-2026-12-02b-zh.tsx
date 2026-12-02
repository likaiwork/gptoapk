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
      <p>侧载 APK 时最让人抓狂的报错之一，就是那句信息量几乎为零的「应用未安装」（App not installed）。你明明看到存储还剩几十个 G，也确认文件是 <code>.apk</code> 结尾，重启也重启了，可它就是装不上，连个错误码都不给。</p>
      <p>这篇文章把「应用未安装」背后最常见的九种真实原因整理出来，每种都配上判断方法和解决办法，最后给一个按顺序自查的流程，帮你从最可能的原因开始排，而不是瞎试。</p>
      <p>如果你还没验证过包本身是否损坏，先看 <Link href="/zh/blog/apk-download-safety-full-workflow" className="text-blue-600 dark:text-blue-400 hover:underline">APK 下载安全检测全流程</Link>。</p>

      <h2>先搞清一件事：这是个「兜底报错」</h2>
      <p>Android 的 <code>PackageInstaller</code> 在安装失败时会返回一个具体错误码。但很多系统 UI 层为了&quot;简洁&quot;，把这些五花八门的错误码统一翻译成一句「应用未安装」，把真正的原因藏了起来。所以<strong>看到「应用未安装」，不代表原因简单，而是代表 UI 把细节吞了</strong>。我们必须用排查手段把它逼出来。</p>

      <h2>1. 签名冲突（最常见的隐藏杀手）</h2>
      <p><strong>原理</strong>：Android 不允许两个签名不同的应用「占用同一个包名」。如果你之前通过别的渠道（比如 Play Store、别的应用商店）装过同名应用，现在换侧载包覆盖安装，签名对不上，系统就直接拒绝——但提示往往只是「应用未安装」。</p>
      <p><strong>解决</strong>：先卸载旧版本，再装新包；或对比新旧包的证书指纹是否一致（<code>apksigner verify --print-certs</code>）。详见 <Link href="/zh/blog/apk-apk-signature-verification-failed-fix" className="text-blue-600 dark:text-blue-400 hover:underline">APK 签名验证失败修复</Link>。</p>

      <h2>2. 同一个包「版本号没变」或「降级」</h2>
      <p><strong>原理</strong>：默认情况下 Android 不允许用低版本覆盖高版本（降级安装），也不允许同版本重复安装（取决于系统与 installFlags）。versionCode 不合规时，结果就是「应用未安装」。</p>
      <p><strong>解决</strong>：降级安装用 adb：<code>adb install -r -d 包.apk</code>（<code>-d</code> 允许降级）；或先卸载再装。细节见 <Link href="/zh/blog/apk-same-version-reinstall-versioncode-explain" className="text-blue-600 dark:text-blue-400 hover:underline">同版本重装与 versionCode</Link>。</p>

      <h2>3. 权限清单与系统不兼容</h2>
      <p>极少数情况下，包声明了当前系统根本不支持的权限或 SDK 配置，导致安装校验失败。这类通常伴随版本/SDK 不匹配的线索。解决：换对应 Android 版本的构建包，或升级设备系统。</p>

      <h2>4. 存储空间不是总容量够，而是「/data 分区」够</h2>
      <p>很多人只看&quot;剩余 40G&quot;，但应用是装到 <code>/data</code> 分区的。如果 <code>/data</code> 分区满了，依然会「应用未安装」。安装过程还需要临时空间解压。</p>
      <p><strong>判断</strong>：<code>adb shell df -h /data</code> 看实际剩余。<strong>解决</strong>：清理 <code>/data</code>，留出至少 2 倍 APK 大小的空间。</p>

      <h2>5. 安装位置冲突：内部存储 vs SD 卡</h2>
      <p>某些应用被强制指定装到外部存储（SD 卡），而你的 SD 卡坏了、拔了、或格式不支持，安装就会失败。解决：插好卡、确认卡可读；或把默认安装位置切回内部存储。见 <Link href="/zh/blog/android-app-install-location-internal-vs-sd-card" className="text-blue-600 dark:text-blue-400 hover:underline">应用安装到内部存储还是 SD 卡</Link>。</p>

      <h2>6. Android 版本过高 / 过低不匹配 minSdk</h2>
      <p>包声明了 <code>minSdkVersion</code>，设备系统低于它就装不上；反之一些老包 targetSdk 太老，在新系统上也可能被拒。<strong>判断</strong>：<code>aapt dump badging 包.apk | grep sdkVersion</code>。版本、ABI、密度三项检查见 <Link href="/zh/blog/android-apk-compatibility-check-sdk-abi-density" className="text-blue-600 dark:text-blue-400 hover:underline">APK 兼容性检查</Link>。</p>

      <h2>7. 已知应用被「设备管理 / 工作资料」占用</h2>
      <p>如果某应用被设为设备管理器、或装在 Work Profile 里、或开了分身，普通卸载/覆盖会被系统保护机制拦截，表现为「应用未安装」。解决：先在「安全 → 设备管理」里取消激活，或退出工作资料/分身。</p>

      <h2>8. 包体本身损坏（下载不完整）</h2>
      <p>下载中断、传输截断导致 APK 尾部缺失，系统解析到一半失败，报「应用未安装」。这种情况哈希必然对不上。<strong>解决</strong>：重新完整下载。见 <Link href="/zh/blog/apk-downloaded-file-is-html-not-apk-diagnosis" className="text-blue-600 dark:text-blue-400 hover:underline">下载的是 HTML 而不是 APK</Link>。</p>

      <h2>9. 安全管控 / 杀毒软件拦截</h2>
      <p>部分厂商安全中心、企业 MDM、或第三方杀毒会在安装瞬间拦截&quot;疑似风险&quot;的应用，用户看到的就是「应用未安装」，有时连弹窗都没有。解决：确认包可信后，把来源加入白名单；或临时关掉对应的&quot;安装防护&quot;再装。</p>

      <h2>按顺序自查的流程</h2>
      <ol>
        <li><strong>先验证包完整性</strong>：算哈希对比官方（排除原因 8）</li>
        <li><strong>看签名是否冲突</strong>：之前装过同包名应用吗（排除原因 1）</li>
        <li><strong>看版本号</strong>：是否降级/同版本（排除原因 2、6）</li>
        <li><strong>查 /data 分区空间</strong>：<code>adb shell df -h /data</code>（排除原因 4）</li>
        <li><strong>确认安装位置 / SD 卡</strong>（排除原因 5）</li>
        <li><strong>检查设备管理 / 工作资料 / 分身</strong>（排除原因 7）</li>
        <li><strong>临时关安全拦截</strong>（排除原因 9）</li>
        <li><strong>还不行就上 adb</strong>：<code>adb install -r -d 包.apk</code>，会打印真实错误码</li>
      </ol>
      <p>具体错误码含义可对照 <Link href="/zh/blog/apk-install-failed-troubleshooting" className="text-blue-600 dark:text-blue-400 hover:underline">APK 安装失败排查</Link>。</p>

      <h2>为什么强烈建议用 adb 找出真错误</h2>
      <p>系统 UI 的「应用未安装」把信息吞了，而 <code>adb install</code> 会原样返回错误码，例如 <code>INSTALL_FAILED_UPDATE_INCOMPATIBLE</code>（签名冲突）、<code>INSTALL_FAILED_VERSION_DOWNGRADE</code>（降级）、<code>INSTALL_FAILED_INSUFFICIENT_STORAGE</code>（空间不足）、<code>INSTALL_FAILED_INVALID_APK</code>（包损坏）、<code>INSTALL_FAILED_OLDER_SDK</code>（系统版本不满足 minSdk）。看到具体错误码，90% 的问题当场就能定位。</p>

      <h2>常见问题（FAQ）</h2>
      <p><strong>Q1：「应用未安装」但存储明明够，为什么？</strong></p>
      <p>可能 /data 分区满、安装需临时空间、或真正原因是签名冲突/降级/损坏，只是被 UI 统一成了这句话。建议用 adb 看真实错误码。</p>
      <p><strong>Q2：怎么最快知道真正原因？</strong></p>
      <p>接电脑跑 <code>adb install 包.apk</code>，它会打印具体错误码。</p>
      <p><strong>Q3：之前从商店装过、现在侧载装不上？</strong></p>
      <p>典型签名冲突。先卸载旧版再装新包。</p>
      <p><strong>Q4：降级安装提示未安装怎么办？</strong></p>
      <p><code>adb install -r -d 包.apk</code>，<code>-d</code> 允许降级；或先卸载。</p>
      <p><strong>Q5：包损坏怎么确认？</strong></p>
      <p>算哈希对比官方值，或看文件大小是否与官方一致。</p>
      <p><strong>Q6：开了分身/工作资料装不上？</strong></p>
      <p>分身与工作资料是独立容器，常常拦截覆盖安装。先退出或在对应容器内操作。</p>
      <p><strong>Q7：安全软件拦截能看出来吗？</strong></p>
      <p>不一定有弹窗。临时关闭安装防护重试，并查安全中心日志。</p>
      <p><strong>Q8：SD 卡会影响安装吗？</strong></p>
      <p>会。若应用被指定装到外部存储而卡不可用/格式不兼容，安装失败。</p>
      <p><strong>Q9：老手机装不了新应用是为什么？</strong></p>
      <p>多半是 <code>minSdkVersion</code> 高于设备系统版本，只能找匹配版本。</p>
      <p><strong>Q10：有没有一招通吃的办法？</strong></p>
      <p>没有，但&quot;先验哈希、再上 adb 看错误码&quot;这两步能解决绝大多数情况。</p>

      <h2>小结</h2>
      <p>「应用未安装」是最没用的报错，因为它把真实原因藏起来了。别对着这句话瞎猜，按上面九种原因的顺序排查，尤其是<strong>用 adb 逼出真实错误码</strong>这一步——大部分&quot;玄学装不上&quot;都能立刻水落石出。</p>
  </>
);

export const zhPosts20261202B = [
  {
    slug: "app-not-installed-but-plenty-of-space",
    title: "手机提示「应用未安装」但空间足够？九种真实原因和逐个排查法",
    description: "「应用未安装」是安卓最没用的报错，因为它把真实原因藏在一句通用提示背后。空间充足、包是 .apk、重启过，依然装不上。本文拆解九种真实原因（签名冲突、降级、/data 分区满、SD 卡、minSdk 不匹配、设备管理/工作资料、损坏下载、安全拦截），每种配判断方法，并给出按顺序自查的流程，重点讲为何用 adb 逼出真实错误码是最高效的一步。附 10 条 FAQ。",
    date: "2026-12-02",
    readTime: "11 min read",
    tags: ["APK安装失败", "应用未安装", "adb", "侧载APK", "安卓排错"],
    content: ARTICLE,
  },
];

export const zhPosts20261202BList = toList(zhPosts20261202B);
