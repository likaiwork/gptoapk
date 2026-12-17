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
      <p>前两篇讲了「从链接到安装的六层检查」和「浏览器与文件管理器之间的静默风险」。这一篇解决最后一类高频问题：<strong>包没在传输中被换，而是你下载的&quot;官方站&quot;本身就是镜像站</strong>，或者你拿到的是一个被二次打包、加了壳、改了签名的同包名版本。这类文件下载下来 SHA-256 和&quot;某个网页上写的&quot;是一致的，浏览器也不拦截，靠肉眼完全看不出来。</p>
      <p>本文给出 <strong>3 个可复现的识别手段</strong> 和一份对照表，全部本地完成，不需要联网工具。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">一、先分清三种&quot;假官方&quot;</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">类型</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">特征</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">危险等级</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">识别关键</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">纯镜像站（转发官方包）</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">域名像官网、下载的是原包</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">低-中</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">哈希是否等于官方公布值</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">二次打包（重签名 + 植入）</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">包名相同、版本号相同、签名不同</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">高</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名指纹比对</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">同名不同包（完全另一个 app）</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">包名相同、versionCode 不同、签名全新</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">高</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">package + versionCode + 签名三项</td></tr></tbody>
      </table></div>
      <p>很多人只做哈希比对，对第 1 类有效，对第 2、3 类<strong>基本无效</strong>——因为传播者往往就在页面上公布他自己那个包的哈希。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">二、手段一：三项指纹（package / versionCode / 签名）</h2>
      <p>这三项是 APK 的&quot;身份三件套&quot;，缺一不可：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"AAPT=$ANDROID_HOME/build-tools/35.0.0/aapt2\n$AAPT dump badging app.apk | grep -E \"^package:|sdkVersion|targetSdkVersion\"\nunzip -p app.apk META-INF/*.RSA 2>/dev/null | keytool -printcert 2>/dev/null | grep -E \"SHA256|Owner\"\n# 或直接用 apksigner\napksigner verify --print-certs app.apk | grep -E \"SHA-256|DN\""}</code></pre>
      <p>判断标准：</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"package"}</code> 与官方一致，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"versionCode"}</code> 与官方发布记录一致 → 仍不能算安全，必须看签名</li>
        <li><strong>签名证书 SHA-256 指纹与官方渠道公布的一致</strong> → 才算可信</li>
        <li>包名一致但签名不同 → 100% 是二次打包，直接删除</li>
      </ul>
      <p>&gt; 一个常见误区：用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"keytool -printcert -jarfile app.apk"}</code> 得到的是 V1 签名证书。如果 APK 只用了 V2/V3 签名，这条命令可能查不到内容，此时必须用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner"}</code>。只做 V1 检查就等于漏检。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">三、手段二：看&quot;不该出现的文件&quot;</h2>
      <p>二次打包的典型特征是塞进一些原版没有的东西。用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"unzip -l"}</code> 扫这几类：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"unzip -l app.apk | grep -iE \"\\.jar$|\\.dex$|assets/.*\\.(apk|zip|bin)$|lib/.*\\.so$\" | head -40"}</code></pre>
      <p>需要警惕的信号：</p>
      <ol className="list-decimal pl-6 space-y-1">
        <li><strong>多个 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"classes*.dex"}</code> 之外还有 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"assets/"}</code> 下的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".jar"}</code> 或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".dex"}</code></strong>：这是&quot;壳&quot;或&quot;插件包&quot;的常见载体</li>
        <li><strong><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"lib/"}</code> 下出现不属于原厂的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".so"}</code></strong>：原生层注入，普通用户几乎无法察觉</li>
        <li><strong><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"META-INF/"}</code> 里出现非预期的证书文件</strong>：多套签名或不规范签名</li>
        <li><strong><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"assets/"}</code> 下有另一个 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".apk"}</code> 或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".zip"}</code></strong>：可能是二次安装的载荷</li>
      </ol>
      <p>命令一行跑完可看总量异常：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"unzip -l app.apk | tail -1   # 总文件数与解压后大小，和官方版本比对"}</code></pre>
      <p>如果文件数、解压体积和官方版本差异明显（例如多出 200+ 文件），基本可以判定被动过。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">四、手段三：用 apksigner 看签名方案与&quot;是否被剥过&quot;</h2>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"apksigner verify --verbose --print-certs app.apk"}</code></pre>
      <p>重点看输出里的：</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Verified using v1 scheme / v2 scheme / v3 scheme / v4 scheme"}</code> —— 正常现代 APK 至少应有 v2。<strong>只有 v1</strong> 或全部关闭，是老旧或人为剥签名的迹象</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Number of signers: 1"}</code> —— 多于 1 说明存在多方签名，需核实来源</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"WARNING: META-INF/... not protected by signature"}</code> —— 有文件未被签名覆盖，存在被追加内容的可能</li>
      </ul>
      <p>再看一遍签名摘要是否一致：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"apksigner verify --print-certs app.apk | grep -i \"SHA-256\"\nshasum -a 256 app.apk"}</code></pre>
      <p>注意：<strong>包哈希</strong>和<strong>证书指纹</strong>是两个不同的值。前者校验&quot;文件有没有被改&quot;，后者校验&quot;谁签的&quot;。只比一个都不够。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">五、镜像站的识别：从域名到下载链</h2>
      <p>即使包是原版，镜像站也可能给你一个&quot;打包过&quot;的版本。三步：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"# 1. 看完整跳转链与最终来源\ncurl -sIL \"https://example-mirror.com/app.apk\" | grep -iE \"^(HTTP/|location:|content-length:)\"\n\n# 2. 看响应头是否 CDN / 对象存储（可能是转存）\ncurl -sI \"https://example-mirror.com/app.apk\" | grep -iE \"server|x-cache|via\"\n\n# 3. 与官方公布的哈希对比\nshasum -a 256 downloaded.apk"}</code></pre>
      <p>经验判据：</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>最终 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"location"}</code> 域名与宣传域名不一致 → 内容来源不明，先不下</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"content-length"}</code> 与官方版本差异超过几 MB → 可能被塞了东西</li>
        <li>页面给的&quot;官方哈希&quot;找不到任何独立来源（论坛、GitHub release、官网）→ 视为不可信</li>
      </ul>
      <h2 className="text-2xl font-bold mt-10 mb-4">六、一份 60 秒自查表</h2>
      <p>按顺序执行，任何一项不过就停：</p>
      <ol className="list-decimal pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"package"}</code> 与官方一致？（不一致 → 丢弃）</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"versionCode"}</code> 与官方发布记录一致？（不一致 → 丢弃）</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner verify --print-certs"}</code> 的证书 SHA-256 与官方一致？（不一致 → 丢弃）</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"unzip -l"}</code> 无异常 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".jar"}</code>/嵌套 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".apk"}</code>/额外 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".so"}</code>？（有 → 丢弃）</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner verify --verbose"}</code> 显示 v2/v3 签名且无未保护文件？（否 → 判为不可信）</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"shasum -a 256"}</code> 与官方公布值一致？（不一致 → 丢弃）</li>
      </ol>
      <p>六项全过，仍建议安装前关闭&quot;未知来源以外的自动安装&quot;并保留安装包，以便日后复检。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">七、常见问答</h2>
      <p><strong>问：官方没公布哈希怎么办？</strong> 可从两个独立渠道交叉验证：官方 GitHub Release 的校验文件、官方公告/客服给出的签名指纹。两者都没有时，优先使用 Google Play 或厂商应用商店的版本。</p>
      <p><strong>问：签名一致就绝对安全吗？</strong> 签名一致说明包来源可信；但如果官方发布包本身被入侵（供应链攻击），签名一致也会中招。此时只能靠版本发布记录、渠道溯源和沙箱试用降低风险。</p>
      <p><strong>问：为什么&quot;我下载的包哈希和网上写的一样&quot;仍然可能是陷阱？</strong> 因为镜像站公布的是<strong>它自己那个改过的包</strong>的哈希。哈希只证明&quot;文件没被中途改&quot;，不证明&quot;这个文件是谁做的&quot;。必须配合签名指纹一起看。</p>
      <p><strong>问：手机上没有电脑怎么检查？</strong> 至少有两条路：装一个能显示签名指纹的工具（如 APK 分析类 App），或在安装前查看系统提示的签名信息；再不行就用官方应用商店版本。</p>
      <p><strong>问：APK 只被 v1 签名要不要紧？</strong> 现代系统上 v2/v3 才是主力，只有 v1 意味着兼容性老、且更易被追加内容，对来源不明的包应视为高风险信号。</p>
  </>
);

export const zhPosts20261217A = [
  {
    slug: "apk-download-safety-mirror-site-repack-detection",
    title: "APK 下载安全检测方法（三）：镜像站、二次打包与\"同名不同包\"的识别方法（2026）",
    description: "前两篇讲了「从链接到安装的六层检查」和「浏览器与文件管理器之间的静默风险」。这一篇解决最后一类高频问题：包没在传输中被换，而是你下载的\"官方站\"本身就是镜像站，或者你拿到的是一个被二次打包、加了壳、改了签名的同包名版本。这类文件下载下来 SHA-256 和\"某个网页上写的\"是一致的，浏览器也不拦截，靠肉眼完全看不出来。",
    date: "2026-12-17",
    readTime: "12 min read",
    tags: ["Android", "APK"],
    content: ARTICLE,
  },
];

export const zhPosts20261217AList = toList(zhPosts20261217A);
