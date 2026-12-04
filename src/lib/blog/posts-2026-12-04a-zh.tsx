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
      <p>APK安全最容易被误解的地方是：很多人以为"找个知名网站下载"就安全了。实际上，<strong>网站只决定你拿到的概率，真正决定安全的是你拿到包之后做了什么</strong>。这篇文章给你一套可执行的检测流程——从文件哈希、签名、包名到安装前权限比对——每一步都有具体命令，照着做就行。</p>
      <h2>为什么"选对网站"不等于安全</h2>
      <p>即使是大站，也存在三种现实风险：</p>
      <ul>
        <li><strong>聚合上传</strong>：不同上传者质量不齐，审核覆盖不到每个版本；</li>
        <li><strong>诱导下载</strong>：页面上的"高速下载""立即下载"按钮可能是广告跳转，你点的不是真实包；</li>
        <li><strong>重打包（repack）</strong>：有人解开原包、注入广告或统计SDK，再签自己的名重新发布。这种包能正常安装，但行为已经变了。</li>
      </ul>
      <p>所以正确的思路是：<strong>从任何站下载后，都对包本身做验证</strong>。安全 = 网站可信度 + 包验证，两层缺一不可。</p>
      <h2>第1步：确认拿到的是真实文件</h2>
      <p>先看文件名和大小。规律很实用：</p>
      <ul>
        <li>官方包名 + 版本号通常在文件名里，例如 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">com.example.app_1.2.3.apk</code>；</li>
        <li>可疑信号：文件名被改成 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">xxx_mod.apk</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">xxx_premium.apk</code>、体积明显小于或大于常见值、后缀是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.apk.zip</code> 或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.exe</code>。</li>
      </ul>
      <p>系统层面用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">ls -lh</code> 看大小，用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">file</code> 看类型：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"file com.example.app.apk\n# \u671f\u671b\u8f93\u51fa\u7c7b\u4f3c: Zip archive data, at least v2.0 to extract"}</code></pre>
      <p>如果 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">file</code> 说是 Zip 以外的格式（比如 HTML），说明你下载到的是一个网页或被拦页面，不是 APK。</p>
      <h2>第2步：算哈希，和来源比对</h2>
      <p>哈希能确认"文件没被篡改"。常用 SHA-256：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"# macOS / Linux\nshasum -a 256 com.example.app.apk\n# \u6216\nsha256sum com.example.app.apk"}</code></pre>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"# Windows PowerShell\nGet-FileHash com.example.app.apk -Algorithm SHA256"}</code></pre>
      <p>拿到一串 64 位十六进制值。如果官方站、GitHub Release 或开发者公告页面提供了对应的 SHA-256，逐位比对——<strong>一个字符不同都不行</strong>。没有官方哈希可对？那就至少记录下这次的值，用于以后判断同一版本是否被人替换。</p>
      <h2>第3步：验证签名（最关键的一步）</h2>
      <p>Android 安装包必须有数字签名。重打包的人只能用自己的证书重新签名，所以<strong>签名是识别改包最有效的手段</strong>。</p>
      <p>先看签名概要：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"# \u9700\u8981 JDK \u6216 Android SDK Build-Tools\napksigner verify --print-certs com.example.apk\n# \u6216\u8001\u5de5\u5177\nkeytool -printcert -jarfile com.example.apk"}</code></pre>
      <p>重点看两项：</p>
      <ul>
        <li><strong>DN（证书主体）</strong>：正常应是开发公司名，例如 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">CN=Google Inc.</code>；可疑的是空白、随机字符串、个人名字；</li>
        <li><strong>SHA-256 指纹</strong>：和官方公布的证书指纹对比。</li>
      </ul>
      <p>对比方法：找一个你信任的、确定是官方版本的 APK，用同样命令算指纹，两者必须一致。不一致 = 不是同一个开发者签的包，风险极高。</p>
      <p>小提示：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner</code> 比 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">keytool</code> 更严格，能处理 v2/v3/v4 签名。如果包用了新版签名方案，老 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">keytool</code> 可能给出误导性结果，优先用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner</code>。</p>
      <h2>第4步：核对包名，防止"伪装应用"</h2>
      <p>有些恶意包把图标、名字做得和正版一模一样，但包名不同。安装前查包名：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"# \u7528 aapt\uff08Android SDK Build-Tools \u81ea\u5e26\uff09\naapt dump badging com.example.apk | grep package:\n# \u8f93\u51fa: package: name='com.example.app' versionCode='123' versionName='1.2.3'"}</code></pre>
      <p>把 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">name=</code> 后的包名和你预期的一致——<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">com.example.app</code> 和 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">com.example.app.pro</code> 是两个完全不同的应用。名字可以伪造，包名不好伪造。</p>
      <h2>第5步：看权限，安装前就判断</h2>
      <p>权限是"这个应用想干什么"的说明书。安装前导出权限声明：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"aapt dump permissions com.example.apk"}</code></pre>
      <p>重点对比"它需要的"和"它该有的"：</p>
      <ul>
        <li>一个手电筒应用申请读取通讯录、短信、定位？明显不合理；</li>
        <li>一个单机游戏申请后台定位、开机自启、无障碍服务？要警惕（无障碍权限常被用来做点击劫持）；</li>
        <li>正常工具类应用通常只需要存储、相机（扫码）、网络。</li>
      </ul>
      <p>另外用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">aapt dump badging</code> 看 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">sdkVersion</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">targetSdkVersion</code> 也能发现老包：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">targetSdkVersion</code> 很低的包，往往很久没维护，兼容性和安全性都成问题。</p>
      <h2>安装后的三道补充检查</h2>
      <p>装完不是结束，再花两分钟确认行为：</p>
      <ol>
        <li><strong>看权限实际授予情况</strong>：设置 → 应用 → 权限管理，看是否偷偷申请了敏感权限；</li>
        <li><strong>看流量/后台行为</strong>：系统自带的流量统计、电池使用里，是否有异常后台活动；</li>
        <li><strong>看已装应用签名</strong>：专业工具（如 MT管理器、AppCheck）可直接显示已安装应用的签名，对比是否一致。</li>
      </ol>
      <h2>一张速查表</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">步骤</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">命令/操作</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">判断标准</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">1 文件</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">file</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">ls -lh</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">是 ZIP 类型、体积合理</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">2 哈希</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">shasum -a 256</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">与官方一致</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">3 签名</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner verify --print-certs</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">证书 DN 与指纹一致</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">4 包名</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">aapt dump badging</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">package: name=</code> 一致</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">5 权限</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">aapt dump permissions</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">权限与功能匹配</td></tr></tbody></table></div>
      <h2>常见误区</h2>
      <ul>
        <li><strong>"杀毒软件扫过就没事"</strong>：手机杀毒对新型/低危注入检测有限，签名比对更可靠；</li>
        <li><strong>"能安装就是安全的"</strong>：重打包包能正常安装，这正是它的伪装；</li>
        <li><strong>"官方商店有的就绝对安全"</strong>：商店也可能有冒名应用，下载后核对包名和开发者仍是好习惯；</li>
        <li><strong>"哈希一样就一定干净"</strong>：哈希只证明文件完整，不证明来源无恶意——必须和<strong>可信来源</strong>公布的哈希比。</li>
      </ul>
      <h2>小结</h2>
      <p>APK安全检测的骨架其实很简单：<strong>文件是不是真的 → 有没有被改（哈希）→ 是谁签的（签名）→ 是不是那个应用（包名）→ 它想干什么（权限）</strong>。五步走完，绝大多数注入、伪装、重打包的包都藏不住。花五分钟，比事后清理手机强得多。</p>
  </>
);

export const zhPosts20261204A = [
  {
    slug: "APK\u4e0b\u8f7d\u5b89\u5168\u68c0\u6d4b\u65b9\u6cd5",
    title: "APK 下载安全检测方法：下载后必做的 5 步核查（附命令）",
    description: "APK 安全不只是「选个好网站」。本文给一套下载后可执行的检测流程：确认文件类型、比对 SHA-256 哈希、用 apksigner 验证签名证书、核对包名、安装前检查权限，每一步都给具体命令，并讲清「网站可信」和「包验证」两层关系以及 4 个常见误区。",
    date: "2026-12-04",
    readTime: "9 min read",
    tags: ["APK安全", "APK下载", "签名校验", "哈希校验", "安卓安全"],
    content: ARTICLE,
  },
];

export const zhPosts20261204AList = toList(zhPosts20261204A);
