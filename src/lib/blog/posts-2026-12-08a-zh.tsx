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
      <p># APK 下载安全检测方法：从文件名到签名证书的完整核验流程（2026）</p>
      <p>从第三方站点下载 APK，最大的问题不是&quot;能不能装&quot;，而是&quot;装上之后会不会出事&quot;。签名被替换、代码被注入、权限被偷偷扩大，这些改动往往藏在正常的图标和名称后面。好消息是，绝大部分风险都可以用几条命令在几分钟内排查出来。</p>
      <p>本文给出一套从浅到深的七层检测流程：每一层都能独立使用，合起来覆盖了从&quot;这文件是不是原包&quot;到&quot;这应用会不会偷偷上传你的通讯录&quot;。命令以 macOS / Linux + Android SDK Build-Tools 为准，Windows 下把 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner"}</code> 换成 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner.bat"}</code>，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2"}</code> 换成 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2.exe"}</code> 即可。</p>
      <h2>一、七层检测流程总览</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">层级</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">检测项</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">能发现什么</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">耗时</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">需要什么</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L1</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">文件来源与命名</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">伪装包、双扩展名、诱导性命名</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">10 秒</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">无</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L2</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">SHA-256 哈希核对</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">文件被篡改、下载不完整</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">20 秒</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">无</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L3</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">包名 / 版本 / 最低系统版本</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">换皮包、版本对不上</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">30 秒</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">aapt2</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L4</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名证书比对</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">二次打包、签名替换</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">30 秒</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">apksigner</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L5</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">权限清单审查</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">权限越界、后台定位/短信/无障碍</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">1 分钟</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">aapt2</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L6</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">多引擎云扫描</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">已知恶意特征、家族归属</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">2-5 分钟</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">网络</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L7</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">反编译静态初筛 + 隔离测试</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">硬编码密钥、动态加载、可疑外联</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">10 分钟+</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">apktool / 沙箱</td></tr></tbody>
      </table></div>
      <p>原则很简单：<strong>前五层必须全过再谈安装；第六层有告警直接放弃；第七层只在你必须用这个包时才做</strong>。</p>
      <h2>二、L1 文件来源与命名检查</h2>
      <p>先看文件名和来源，能筛掉一批低级陷阱。</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"ls -lh WeChat_v8.0.49.apk\nfile WeChat_v8.0.49.apk\nunzip -l WeChat_v8.0.49.apk | head -20"}</code></pre>
      <p>要警惕的几种命名：</p>
      <ul className="list-disc pl-6 space-y-1"><li>双扩展名：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"wechat.apk.exe"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apk.apk"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"installer.apk.zip"}</code></li><li>诱导词：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"破解版"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"去广告版"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"内购免费"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"加速版"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"国际版直连"}</code></li><li>文件名与内容不符：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"file"}</code> 的输出不是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Zip archive data"}</code>，说明根本不是 APK</li><li>体积异常：同类应用正常 80-300 MB，你拿到 12 MB，几乎一定是壳或者空壳</li></ul>
      <p>正经的 APK 一定是 ZIP 结构，且根目录包含 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"AndroidManifest.xml"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"classes.dex"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"res/"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"META-INF/"}</code>。</p>
      <h2>三、L2 哈希核对</h2>
      <p>如果站点或开发者提供了校验值，务必核对：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"shasum -a 256 WeChat_v8.0.49.apk      # macOS\nsha256sum WeChat_v8.0.49.apk          # Linux"}</code></pre>
      <p>把输出与官方发布页、GitHub Release 页或 Google Play 页面公布的值逐字符比对。不一致就到此为止，不用往下测了。</p>
      <p>没有官方哈希时，L2 的价值在于&quot;同一文件再下一次是否一致&quot;以及作为后续留档。</p>
      <h2>四、L3 包名、版本号与最低系统版本</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging WeChat_v8.0.49.apk | head -5"}</code></pre>
      <p>关注三行关键输出：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"package: name='com.tencent.mm' versionCode='2740' versionName='8.0.49'\nsdkVersion:'23'\ntargetSdkVersion:'34'\napplication-label:'WeChat'"}</code></pre>
      <ul className="list-disc pl-6 space-y-1"><li><strong>包名</strong>：必须与官方一致。&quot;微信国际版&quot;如果包名是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"com.tencent.mm.cn"}</code>，那就是换皮或仿冒。</li><li><strong>versionCode 单调递增</strong>：如果你下载的&quot;新版&quot;versionCode 比你现在装着的还小，说明是旧包重打包。</li><li><strong>targetSdkVersion</strong>：长期停留在很低的数值（比如 22 以下），通常意味着作者刻意避开新版系统权限限制。</li><li><strong>application-label 与实际不符</strong>：标签写&quot;计算器&quot;，包名却是社交类，典型木马。</li></ul>
      <h2>五、L4 签名证书比对（最关键的一层）</h2>
      <p>签名是 Android 的信任根。<strong>同一包名的两个 APK，只要签名证书不同，系统就拒绝覆盖安装</strong>；反过来说，如果一个包能和你的官方版互覆盖，签名就是一致的。</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apksigner verify --print-certs --verbose WeChat_v8.0.49.apk"}</code></pre>
      <p>输出重点看：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"Verified using v1 scheme (JAR signing): true\nVerified using v2 scheme (APK Signature Scheme v2): true\nNumber of signers: 1\nSigner #1 certificate DN: CN=Tencent, OU=...\nSigner #1 certificate SHA-256 digest: 6a2b...9f"}</code></pre>
      <p>核验方法：</p>
      <ol className="list-decimal pl-6 space-y-1"><li>从 Google Play 安装官方版，在设备上执行 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb shell pm list packages -f com.tencent.mm"}</code> 找到路径，pull 出来，同样跑一次 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner verify --print-certs"}</code>，对比 SHA-256 digest。</li><li>或者直接对比你本机已有的官方 APK 备份。</li><li>两者 SHA-256 <strong>必须完全一致</strong>。不一致 = 不是同一个发行者签的，无论界面多像。</li></ol>
      <p>常见破绽：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Number of signers: 2"}</code>（多签名，通常是重打包后叠加了自己的证书）、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"v1 scheme: true"}</code> 但 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"v2: false"}</code>（旧工具打包）、DN 里出现 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"CN=Android Debug"}</code> 或奇怪的个人名。</p>
      <h2>六、L5 权限清单审查</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump permissions WeChat_v8.0.49.apk"}</code></pre>
      <p>也可以用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump xmltree --file AndroidManifest.xml WeChat_v8.0.49.apk | grep uses-permission"}</code> 看完整清单。</p>
      <p>按类别快速判断权限是否越界：</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">权限</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">风险等级</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">说明</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code> / <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">极高</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">读验证码是账号盗取的标准手法</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"BIND_ACCESSIBILITY_SERVICE"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">极高</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">无障碍权限可读屏、可代点，能操控银行类应用</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SYSTEM_ALERT_WINDOW"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">高</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">悬浮窗可做覆盖攻击（overlay）</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"REQUEST_INSTALL_PACKAGES"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">高</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">能静默诱导安装其他 APK，常被用作投放器</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_CONTACTS"}</code> / <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_CALL_LOG"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">高</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">通讯录与通话记录外传</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"ACCESS_FINE_LOCATION"}</code> + 后台定位</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">中高</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">一个工具类应用要持续定位，不合理</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_BOOT_COMPLETED"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">中</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">开机自启，常配合后台驻留</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_EXTERNAL_STORAGE"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">低-中</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">视应用类型而定</td></tr></tbody>
      </table></div>
      <p>判断标准不是&quot;有没有某个权限&quot;，而是<strong>这个权限和它的功能是否匹配</strong>。计算器要读短信、手电筒要无障碍权限、壁纸应用要装其他应用的权限——这几类组合直接拒绝。</p>
      <h2>七、L6 多引擎云扫描</h2>
      <p>上传文件哈希（而不是文件本身）到 VirusTotal：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"shasum -a 256 suspicious.apk | awk '{print $1}'\n# 把哈希粘到 virustotal.com 的搜索框，先查哈希"}</code></pre>
      <p>查不到哈希记录时再上传文件。解读结果：</p>
      <ul className="list-disc pl-6 space-y-1"><li><strong>0 检出</strong>：不能证明安全，只能说明没有已知特征。PUA / 广告 SDK 常常只有 2-5 家报。</li><li><strong>1-3 家检出</strong>：看报的名字，若是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Adware.*"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Riskware.*"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PUA.*"}</code>，基本可以定性为&quot;能用但会推广告/收集数据&quot;。</li><li>**5 家以上检出或报 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Trojan.*"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Banker.*"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Spyware.*"}</code>**：直接删除。</li><li>注意上传即公开：企业内部包、个人改包不要上传。</li></ul>
      <h2>八、L7 反编译静态初筛与隔离测试</h2>
      <p>只在必须使用该包时才做。</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apktool d suspicious.apk -o out/\ngrep -rn \"http://\" out/smali* | head -20        # 明文 HTTP 外联\ngrep -rn \"DexClassLoader\\|PathClassLoader\" out/smali* | head\ngrep -rn \"getDeviceId\\|getImei\\|getSubscriberId\" out/smali* | head"}</code></pre>
      <p>可疑信号：</p>
      <ul className="list-disc pl-6 space-y-1"><li>大量硬编码 IP / 纯 HTTP 的 C2 地址</li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"DexClassLoader"}</code> 动态加载外部 dex（先壳后马）</li><li>读取 IMEI、IMSI、序列号并拼接上报</li><li>明文的第三方推送/统计 SDK 之外还有不明域名</li></ul>
      <p>隔离测试：</p>
      <ol className="list-decimal pl-6 space-y-1"><li>用备用机或模拟器（AVD）安装，不要用主力机。</li><li>断网前先观察一次联网请求，用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb shell dumpsys netstats"}</code> 或抓包确认外联目标。</li><li>安装后 24 小时内观察：是否自动安装其他应用、是否弹出悬浮窗广告、是否在后台持续唤醒。</li></ol>
      <h2>九、常见伪装手法对照</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">手法</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">表现</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">对应检测层</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">换皮包</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">图标名称一致，包名差一个后缀</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L3</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">旧版本重打包</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">versionCode 倒退，签名不同</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L3 + L4</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">追加签名覆盖</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">双签名，v1/v2 状态不一致</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L4</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">权限放宽</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">正常包无短信权限，此包有</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L5</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">壳 + 动态下发</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">体积小，运行时才拉真实 dex</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L1 + L7</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">官方包 + 广告 SDK</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名一致但多出统计域名</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L7 + 网络观察</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">假官网</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">域名近似，页面仿制</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">L1（来源核对）</td></tr></tbody>
      </table></div>
      <h2>十、一份可直接执行的检查脚本</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"#!/usr/bin/env bash\n# check-apk.sh <apk> [expected_pkg] [expected_sha256]\nset -e\nAPK=\"$1\"; PKG=\"$2\"; SHA=\"$3\"\necho \"== file ==\"; file \"$APK\"\necho \"== sha256 ==\"; shasum -a 256 \"$APK\"\n[ -n \"$SHA\" ] && { echo \"$SHA  $APK\" | shasum -a 256 -c - || echo \"!! 哈希不一致\"; }\necho \"== badging ==\"; aapt2 dump badging \"$APK\" | head -4\n[ -n \"$PKG\" ] && aapt2 dump badging \"$APK\" | head -1 | grep -q \"name='$PKG'\" \\\n  && echo \"包名 OK\" || echo \"!! 包名不符或未指定\"\necho \"== signature ==\"; apksigner verify --print-certs --verbose \"$APK\"\necho \"== permissions ==\"; aapt2 dump permissions \"$APK\""}</code></pre>
      <p>把三段输出存档，日后升级时拿来对比，能快速发现&quot;上个版本还没有的权限&quot;。</p>
      <h2>FAQ</h2>
      <p><strong>Q：Google Play 上的应用还需要检测吗？</strong></p>
      <p>不需要重复做 L1-L5。Play 的分发链有签名与完整性校验，L5 的权限审查仍然值得看一眼（新版本可能新增权限）。</p>
      <p><strong>Q：签名一致就一定安全吗？</strong></p>
      <p>不一定。签名只保证&quot;来自同一发行者&quot;。官方包被注入广告 SDK、或官方 SDK 本身的行为，签名检测发现不了，要靠 L7 和实际网络观察。</p>
      <p><strong>Q：没有电脑，手机上能检测吗？</strong></p>
      <p>可以用 APK 分析类工具查看包名、签名指纹和权限，但完整程度不如命令行。至少做两件事：核对包名、看权限清单里有没有短信/无障碍/安装其他应用这三类。</p>
      <p><strong>Q：VirusTotal 没报毒就是干净的吗？</strong></p>
      <p>不是。它只覆盖已知特征。新样本、白加黑、只有广告行为的包经常零检出。</p>
      <p><strong>Q：为什么同一个应用不同站点下载的哈希不一样？</strong></p>
      <p>可能是不同渠道分包（渠道号会改变文件内容，但签名通常不变）。如果签名也不同，就不是同一发行者，按 L4 处理。</p>
      <p><strong>Q：检测到可疑后怎么办？</strong></p>
      <p>立刻卸载：先在设置中移除设备管理器/无障碍授权，再卸载。已登录过重要账号的，改密码并开启二次验证。见站内 <Link href="/zh/blog/apk-uninstall-blocked-device-admin-device-owner-diagnosis" className="text-blue-600 dark:text-blue-400 hover:underline">侧载 APK 卸不掉：设备管理器排查</Link>。</p>
      <h2>延伸阅读</h2>
      <ul className="list-disc pl-6 space-y-1"><li><Link href="/zh/blog/how-to-install-apk-on-any-android-phone" className="text-blue-600 dark:text-blue-400 hover:underline">安卓 APK 下载全流程与来源可信分级</Link></li><li><Link href="/zh/blog/apk-parse-error-fix" className="text-blue-600 dark:text-blue-400 hover:underline">APK 解析错误（Parse error）完整修复</Link></li><li><Link href="/zh/blog/google-play-protect-blocking-apk-explained" className="text-blue-600 dark:text-blue-400 hover:underline">Google Play Protect 详解：为什么拦截你的 APK</Link></li><li><Link href="/zh/blog/apk-android-version-compatibility-check" className="text-blue-600 dark:text-blue-400 hover:underline">APK 版本兼容性怎么判断</Link></li></ul>
  </>
);

export const zhPosts20261208AList = [
  {
    slug: "apk-download-security-check-methods",
    title: "APK 下载安全检测方法：从文件名到签名证书的完整核验流程（2026）",
    description: "下载到的 APK 安不安全？本文给出一套可自己执行的安全检测方法：文件哈希核对、apksigner 签名验证、包名与版本一致性检查、权限清单审查、VirusTotal 多引擎扫描、静态反编译初筛、沙箱与真机隔离测试，并附完整命令、风险对照表、常见伪装手法和 FAQ，帮助你判断一个安装包是否值得装。",
    date: "2026-12-08",
    readTime: "15 min read",
    tags: ["APK安全","签名校验","恶意软件检测","安装包核验","Android"],
    content: ARTICLE,
  },
];

export const zhPosts20261208AListList = toList(zhPosts20261208AList);
