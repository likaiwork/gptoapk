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
      <p>上一篇文章讲了从链接到安装的「六层检查清单」，但很多真正出事的人并不是没做检查，而是<strong>检查的顺序和信道搞错了</strong>：文件是在微信里转发的、浏览器下载时被中间页替换、被某个「文件管理大师」改过名、被压缩软件解压后生成的同名 APK 覆盖……这些环节都发生在「下载完成」到「打开安装器」之间，而这恰恰是所有人默认信任的真空区。</p>
      <p>这篇是 APK 下载安全检测方法的补完篇，只谈<strong>浏览器与文件管理器侧的隐患</strong>，给你一套可以立刻复用的判据和命令。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">一、先搞清楚 APK 的"身份"到底由什么决定</h2>
      <p>一个 APK 被篡改，最容易被察觉的是<strong>签名</strong>，但签名只在你安装的那一刻被系统核对。而在这之前，攻击者可以在多个地方做手脚：</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">环节</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">可以做什么手脚</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">你是否容易察觉</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">下载链接</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">302 跳转到一个内容不同的同名文件</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">不容易</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">浏览器下载</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">中间人替换、镜像站夹带</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">只看文件名看不出来</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">传输中转</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">微信/QQ 压缩成 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".tar"}</code>/<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".7z"}</code> 后篡改</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">不容易</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">解压</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">压缩包内隐藏同名文件，覆盖你原来那个</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">非常不容易</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">文件管理器</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">自动改后缀、自动"修复"、自动重命名</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">几乎无人注意</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">安装器</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">直接信任你点开的那个路径</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">无中间校验</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold mt-10 mb-4">二、浏览器侧的五个高发陷阱</h2>
      <h3 className="text-xl font-bold mt-8 mb-3">陷阱 1：下载链接被 302 换源</h3>
      <p>命令行可以看完整跳转链，遇到跳了 3 次以上、最终域名与宣传域名不一致就要警惕：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"curl -sIL \"https://example.com/download/app.apk\" \\\n  | grep -iE \"^(HTTP/|location:)\" "}</code></pre>
      <p>只看最后一条 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"location"}</code> 的域名。如果最终文件来自一个奇怪的对象存储域名，先别下——至少先比对一下官方渠道发布的 SHA-256。</p>
      <h3 className="text-xl font-bold mt-8 mb-3">陷阱 2：浏览器把 APK 改成了 .zip / .bin</h3>
      <p>Chrome、Edge 在某些配置下会按 MIME 猜测处理，把 APK 存成 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"app.zip"}</code>，或某些国产浏览器干脆改名为 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"app.bin"}</code>。关键是<strong>后缀变了不等于内容变了</strong>，用文件头判断：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"file app.bin\nxxd -l 4 app.bin"}</code></pre>
      <p>APK 本质是 ZIP，前四字节应为 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"50 4b 03 04"}</code>（<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PK\\x03\\x04"}</code>）。如果是别的内容，先别改名成 .apk。</p>
      <h3 className="text-xl font-bold mt-8 mb-3">陷阱 3：浏览器"安全扫描"给的假安心</h3>
      <p>多数浏览器的"已扫描，未发现威胁"只代表它自己的信誉库没有命中。恶意包做成两天的新域名就能绕过。<strong>真正的校验只有两类，一个是官方哈希/签名，一个是本地工具。</strong></p>
      <h3 className="text-xl font-bold mt-8 mb-3">陷阱 4：自动下载和"每秒重试"</h3>
      <p>下载时把浏览器自动重试关掉，否则可能把中断的半包和完整的包混在一起，得到 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"解析包出错"}</code>。排查见 <Link href="/zh/blog/apk-parse-error-fix" className="text-blue-600 dark:text-blue-400 hover:underline">APK 解析包出错原因与解决</Link>。</p>
      <h3 className="text-xl font-bold mt-8 mb-3">陷阱 5：下完文件立刻被改名</h3>
      <p>有些"下载加速"扩展会替换文件名。装完后可以先看一眼时间戳：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"ls -la ~/Downloads/*.apk 2>/dev/null | tail -5"}</code></pre>
      <h2 className="text-2xl font-bold mt-10 mb-4">三、传输中转环节：微信、QQ、网盘的隐形改包</h2>
      <p>这是国内最常出问题的环节，原因是它们都会<strong>压缩、再解压</strong>：</p>
      <ul className="list-disc pl-6 space-y-1"><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".apk"}</code> 在微信里发会被自动压缩；接收端一般还是 .apk，但路径和名字会变（如 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"app(1).apk"}</code>）</li><li>若对方发的是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".apk.1"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".apk.zip"}</code> 或压缩包内嵌套同名文件，接收端解压后很可能出现<strong>两份</strong>，而先点开的未必是你以为的那份</li><li>一些网盘/聊天端的"在线预览"还会触发"另一个来源"的二次下载</li></ul>
      <p>关键动作：<strong>比对哈希</strong>。你要的原始来源页面若有 SHA-256，直接用：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"shasum -a 256 app.apk\n# macOS / Linux\ncertutil -hashfile app.apk SHA256   # Windows"}</code></pre>
      <blockquote className="border-l-4 border-blue-500 pl-4 italic text-slate-600 dark:text-slate-400 my-4">哈希不一致直接放弃，不要试图"再删掉那个有问题的"——因为你无法确定哪份是真实版本。</blockquote>
      <h2 className="text-2xl font-bold mt-10 mb-4">四、文件管理器与压缩软件三步核验</h2>
      <h3 className="text-xl font-bold mt-8 mb-3">第 1 步：用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"unzip -l"}</code> 看结构</h3>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"unzip -l app.apk | head -30\nunzip -l app.apk | grep -E \"AndroidManifest|classes.*dex|lib/.*\\.so|META-INF\" | head"}</code></pre>
      <p>正常 APK 应包含 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"AndroidManifest.xml"}</code>、至少一个 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"classes.dex"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"META-INF/"}</code>（V1 签名），以及可选的原生库 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"lib/"}</code>。出现 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".apk"}</code> 里套 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".apk"}</code> 或大量奇怪的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"assets/*.jar"}</code>，先按可疑处理。</p>
      <h3 className="text-xl font-bold mt-8 mb-3">第 2 步：验证签名</h3>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"apksigner verify --print-certs --verbose app.apk"}</code></pre>
      <p>或在不装 Android SDK 的机器上用：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"keytool -printcert -jarfile app.apk"}</code></pre>
      <p>两者结果应一致；建议至少核对一下 <strong>签名证书指纹（SHA-256）</strong> 是否与官方发布页声明的一致。完整方法见 <Link href="/zh/blog/apk-signature-verify" className="text-blue-600 dark:text-blue-400 hover:underline">APK 数字签名怎么验：V1/V2/V3/V4 签名机制与 4 种校验方法</Link>。</p>
      <h3 className="text-xl font-bold mt-8 mb-3">第 3 步：静态快速扫危险特征</h3>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"# 用 aapt2 看权限与包名\n$ANDROID_HOME/build-tools/35.0.0/aapt2 dump badging app.apk \\\n  | grep -E \"package:|sdkVersion:|targetSdkVersion:|uses-permission:\"\n\n# 用安全工具做一次静态扫描（可选，ClamAV / MobSF 等）\nclamscan -r --infected app.apk 2>/dev/null | head"}</code></pre>
      <p>权限里若同时出现 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"BIND_DEVICE_ADMIN"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SYSTEM_ALERT_WINDOW"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PACKAGE_USAGE_STATS"}</code> 且应用本身说法不需要，就应当降级怀疑。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">五、一个 30 秒可以跑完的"下载后自检脚本"</h2>
      <p>下面这段脚本可以放在桌面，遇到新 APK 时跑一次；不依赖联网：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"#!/usr/bin/env bash\n# check-apk.sh <file>\nset -e\nF=\"$1\"\n[ -f \"$F\" ] || { echo \"文件不存在\"; exit 1; }\necho \"== 基本信息 ==\"\nls -lh \"$F\"\nfile \"$F\"\necho\necho \"== 前 4 字节 (应为 504b0304) ==\"\nxxd -l 4 \"$F\" | head -1\necho\necho \"== 包结构与关键文件 ==\"\nunzip -l \"$F\" | grep -E \"AndroidManifest.xml|classes.*\\.dex|lib/.*\\.so\" | head -10 || true\necho\necho \"== 签名证书（若存在 apksigner）==\"\nif command -v apksigner >/dev/null 2>&1; then\n  apksigner verify --print-certs --verbose \"$F\" | head -20\nelif command -v keytool >/dev/null 2>&1; then\n  keytool -printcert -jarfile \"$F\" | head -20\nelse\n  echo \"未安装 apksigner/keytool，跳过\"\nfi\necho\necho \"== SHA-256 ==\"\nshasum -a 256 \"$F\" 2>/dev/null || sha256sum \"$F\""}</code></pre>
      <h2 className="text-2xl font-bold mt-10 mb-4">六、常见误解对照表</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">常见说法</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">实际情况</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">浏览器提示"安全"就没事</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">只说明信誉库未命中</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">文件名对了就是对的</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">内容可完全不同，必须看签名/哈希</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">微信收到的包拿到的就是原文件</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">中转压缩路径可能产生两份并覆盖</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">解压软件只是解压，不会改内容</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">部分国产软件会"修复"压缩包并自动重命名</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">装上去有图标就说明成功了</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">图标是包内资源，与来源可信度无关</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">用线上一站式查毒就够</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">云端查毒是参考，最终仍需本地签名与哈希</td></tr></tbody></table></div>
      <h2 className="text-2xl font-bold mt-10 mb-4">七、与其它自查的衔接顺序</h2>
      <p>推荐顺序：</p>
      <ol className="list-decimal pl-6 space-y-1"><li><strong>来源</strong>：选站与链接（见 <Link href="/zh/blog/apk-download-safety-full-workflow" className="text-blue-600 dark:text-blue-400 hover:underline">APK 下载安全检测全流程</Link>）</li><li><strong>下载</strong>：看跳转链、看文件头</li><li><strong>中转</strong>：核对哈希，确认只保留一份</li><li><strong>本地</strong>：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"unzip -l"}</code> → 签名 → 权限</li><li><strong>安装前</strong>：设备环境（见 <Link href="/zh/blog/apk-install-environment-check" className="text-blue-600 dark:text-blue-400 hover:underline">APK 装不上？先查设备环境</Link>）</li><li><strong>安装后</strong>：48 小时观察（见 <Link href="/zh/blog/apk-post-install-48-hour-audit" className="text-blue-600 dark:text-blue-400 hover:underline">装后 48 小时审计</Link>）</li></ol>
      <p>每一步都不长，关键是<strong>顺序不能跳，尤其别跳过第 3 步</strong>。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">八、FAQ</h2>
      <ol className="list-decimal pl-6 space-y-1"><li><strong>问：我从官网下的包也要查签名吗？</strong> 答：要。域名也可能被盗，签名指纹是唯一能确定"就是官方签发的那个包"的证据。</li><li><strong>问：哈希对不上，重新下一次就行吗？</strong> 答：要在官网核对哈希值并确认下载链路，不要在同一来源反复试。</li><li><strong>问：apksigner 需要装 Android Studio 吗？</strong> 答：不必，只需 Android SDK Build-Tools；没有环境时 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"keytool -printcert -jarfile"}</code> 也能读证书。</li><li><strong>问：文件名从 .apk 变成 .bin 还能装吗？</strong> 答：先看前 4 字节是不是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PK\\x03\\x04"}</code>，是的话改回 .apk 即可。</li><li><strong>问：微信里收到 .apk.1 怎么处理？</strong> 答：重命名前先看包结构和哈希，确认是同一份再改。</li><li><strong>问：为什么同一个包两台手机显示权限不一样？</strong> 答：系统版本与权限模型差异，见 <Link href="/zh/blog/same-apk-different-permission-lists-two-phones" className="text-blue-600 dark:text-blue-400 hover:underline">同一 APK 两机权限不同</Link>。</li></ol>
      <h2 className="text-2xl font-bold mt-10 mb-4">九、结论</h2>
      <p>安全检测不是一次性动作，而是<strong>在下载链上设置几个低成本的检查点</strong>：跳转链、文件头、哈希、包结构、签名。任何一项与预期不符，就停下来换来源重下，不要靠"安装试试看"来验证。</p>
  </>
);

export const zhPosts20261216A = [
  {
    slug: "apk-download-safety-browser-file-manager-hiding-places",
    title: "APK 下载安全检测方法（二）：浏览器与文件管理器里最容易漏掉的安全隐患（2026）",
    description: "上一篇文章讲了从链接到安装的「六层检查清单」，但很多真正出事的人并不是没做检查，而是**检查的顺序和信道搞错了**：文件是在微信里转发的、浏览器下载时被中间页替换、被某个「文件管理大师」改过名、被压缩软件解压后生成的同名 APK 覆盖……这些环节都发生在「下载完成」到「打开安装器」之间，而这恰恰是所有人默认信任的真空区。",
    date: "2026-12-16",
    readTime: "12 min read",
    tags: ["Android","APK","安全检测","下载校验"],
    content: ARTICLE,
  },
];

export const zhPosts20261216AList = toList(zhPosts20261216A);
