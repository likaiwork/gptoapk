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
      <h1>APK 数字签名怎么验？V1/V2/V3/V4 签名机制与 4 种校验方法（2026）</h1>
      <p>你在第三方站下了个 APK，看着包名对、图标对、版本号也对，就一定是官方原包吗？不一定。包名、图标、版本号这些信息全都能被重新打包改一遍，<strong>唯一没法伪造的是数字签名</strong>。</p>
      <p>签名相当于 APK 的&quot;防伪印章&quot;：它由开发者的私钥生成，公钥和证书随包分发。校验签名，就是确认&quot;这个包确实出自证书持有者，且内容没有被中途篡改&quot;。</p>
      <p>本文讲清楚四种签名方案的差别，以及四种可落地的校验方法。</p>
      <h2>一、签名到底在保护什么</h2>
      <p>Android 的签名机制保证两件事：</p>
      <ol className="list-decimal pl-6 space-y-1">
        <li><strong>来源可信</strong>：APK 是由证书对应的私钥签名的，理论上只有开发者能签。</li>
        <li><strong>内容完整</strong>：签名的哈希覆盖了 APK 的文件内容，任何字节被改动都会导致校验失败。</li>
      </ol>
      <p>它保护的<strong>不是</strong>&quot;这个应用是不是好软件&quot;，而是&quot;这个包和开发者发布的是不是同一个东西&quot;。所以签名校验是判断&quot;是不是原包/有没有被二次打包&quot;的核心手段。</p>
      <h2>二、V1/V2/V3/V4 四种签名方案</h2>
      <p>Android 的签名方案经历过四次演进：</p>
      <p>方案 — 引入版本 — 校验对象 — 特点</p>
      <p><strong>V1（JAR 签名）</strong> — Android 1.0 — 每个 ZIP 条目单独签名 — 兼容性最好，但只校验部分文件，存在 ZIP 结构层面的攻击面</p>
      <p><strong>V2（APK 签名方案）</strong> — Android 7.0 — 整个 APK 文件的统一摘要 — 更快、更安全，覆盖整个文件</p>
      <p><strong>V3（密钥轮换）</strong> — Android 9 — 在 V2 基础上支持密钥轮换 — 开发者可以在不改包名的前提下更换签名密钥</p>
      <p><strong>V4（增量签名）</strong> — Android 11 — 基于 fs-verity 的增量校验 — 主要用于增量安装/流式校验，需要配套文件</p>
      <p>一个 APK 可以同时携带多种签名（比如 V1+V2+V3）。<strong>Android 7.0 及以上会优先使用 V2/V3</strong>，老系统才回退到 V1。判断签名有效性时，要看系统实际采用的那一级签名。</p>
      <h2>三、方法一：apksigner（最权威，推荐）</h2>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner</code> 随 Android SDK build-tools 提供，是 Google 官方校验工具。</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# 安装 build-tools 后路径类似\n# $ANDROID_HOME/build-tools/34.0.0/apksigner\n\napksigner verify --verbose --print-certs app.apk"}</code></pre>
      <p>正常输出示例：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"Verifies\nVerified using v1 scheme (JAR signing): false\nVerified using v2 scheme (APK Signature Scheme v2): true\nVerified using v3 scheme (APK Signature Scheme v3): true\nVerified using v4 scheme (APK Signature Scheme v4): false\nVerifies all expected signatures of the given APK.\n\nSigner #1 certificate DN: CN=Example, O=Example Inc, C=US\nSigner #1 certificate SHA-256 digest: 3a7f9c..."}</code></pre>
      <p><strong>判断标准：</strong></p>
      <ul className="list-disc pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Verifies</code> 出现 → 签名有效。</li>
        <li>某级方案为 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">false</code> 不代表无效，只要至少有一级为 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">true</code> 即可（老包可能只有 V1）。</li>
        <li><strong>重点看 SHA-256 指纹</strong>：把它和官方公布的证书指纹对比，一致才是原包。</li>
        <li>如果出现 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">DOES NOT VERIFY</code> 或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Signature verification failed</code> → 包被改动过或签名损坏，<strong>不要安装</strong>。</li>
      </ul>
      <h2>四、方法二：在 Android Studio 里看</h2>
      <p>如果你有 Android Studio，直接拖入 APK 到 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Build → Analyze APK</code>，在 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">META-INF</code> 或签名信息面板里能看到证书指纹和签名方案。适合不熟悉命令行的人。</p>
      <h2>五、方法三：用 keytool 读证书（通用，无需 SDK）</h2>
      <p>没有 Android SDK 也能校验，用 JDK 自带的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">keytool</code>：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# 先解出签名证书\nunzip -p app.apk META-INF/CERT.RSA > cert.rsa\n\n# 读取证书信息与指纹\nkeytool -printcert -file cert.rsa"}</code></pre>
      <p>输出里的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">SHA256:</code> 就是证书指纹。这个方法只覆盖 V1 签名，且不同签名文件名可能是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">CERT.RSA</code>/<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">CERT.EC</code>/其他，需要先 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">unzip -l app.apk | grep META-INF</code> 看实际文件名。</p>
      <h2>六、方法四：用系统或工具肉眼核对</h2>
      <p>把 APK 装到手机上，用&quot;应用信息&quot;类工具（如 APK 信息查看器）也能看到签名指纹。适合快速比对，但<strong>不建议作为唯一依据</strong>——毕竟安装本身有风险。真要用，最好在报废机或模拟器上做。</p>
      <h2>七、签名不一致会怎样</h2>
      <p>这是最常遇到的报错来源：<strong>同包名、不同签名</strong>。</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>覆盖安装时系统直接拒绝，报 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_UPDATE_INCOMPATIBLE</code>。</li>
        <li>典型场景：官方版换成&quot;破解版/去广告版&quot;，或开发者换了签名密钥。</li>
        <li>解决办法只有卸掉旧版再装新版，但<strong>会丢数据</strong>。</li>
      </ul>
      <p>所以如果你发现某个&quot;官方新版&quot;的签名和旧版对不上，第一反应应该是警惕，而不是急着卸载重装。签名变了，基本可以断定这不是同一个发布者。</p>
      <h2>八、校验清单</h2>
      <p>拿到一个来源不太确定的 APK，按这个顺序走一遍：</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>[ ] <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner verify --verbose --print-certs</code> 能通过（<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Verifies</code>）</li>
        <li>[ ] 证书 SHA-256 指纹与官方公开值一致</li>
        <li>[ ] 证书 DN（开发者名称）合理</li>
        <li>[ ] 签名方案至少有一级为 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">true</code></li>
        <li>[ ] 同包名的历史版本签名指纹一致（否则说明换了签名）</li>
      </ul>
      <h2>小结</h2>
      <p>签名是 APK 唯一无法伪造的身份凭证。校验的核心就两步：<strong>用 apksigner 确认签名有效，用 SHA-256 指纹确认来源正确</strong>。指纹对不上，包就不该装——哪怕它包名、图标、版本号看起来都完美无缺。</p>
  </>
);

export const zhPosts20261215A = [
  {
    slug: "apk-signature-verify",
    title: "APK 数字签名怎么验？V1/V2/V3/V4 签名机制与 4 种校验方法（2026）",
    description: "下载的 APK 到底是不是官方原包？光看包名和图标没用，真正能证明身份的是数字签名。本文讲清 V1/V2/V3/V4 四种签名方案的区别与演进、为什么「同包名不同签名」会被系统拒绝安装，并给出 apksigner、Android Studio、在线工具、手动解证书四种校验方法的完整命令与判断标准。",
    date: "2026-12-15",
    readTime: "13 min read",
    tags: ["APK签名", "Android安全", "APK校验", "apksigner"],
    content: ARTICLE_A,
  },
];

export const zhPosts20261215AList = toList(zhPosts20261215A);
