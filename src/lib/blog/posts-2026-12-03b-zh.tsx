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
      <p>在安卓上侧载应用，绕不开一个问题：<strong>从哪个网站下 APK 才安全？</strong> 搜索结果里几十个「APK 下载站」，名字都差不多，界面都挺正规，但有的会捆绑垃圾软件、有的给改包、有的干脆是钓鱼站。这篇文章不推荐「哪个站好」（网站排名会变），而是教你<strong>一套自己判断任何 APK 站是否可信的方法</strong>，最后给一份可执行的自查清单。</p>
      <h2>一、先建立一个基本认知：没有 100% 安全的站</h2>
      <p>即使是知名度很高的 APK 站，也不能保证「每一个包都安全」。原因很现实：</p>
      <ul>
        <li>很多站是<strong>聚合站</strong>，包来自不同开发者上传，审核力度不一；</li>
        <li>部分站为了变现会投放<strong>激励下载器</strong>（&quot;点击这里开始下载&quot;的假按钮）；</li>
        <li>少数站会重打包（二次打包植入广告/统计 SDK），签名已经变了。</li>
      </ul>
      <p>所以正确的思路不是「找一个绝对安全的站」，而是<strong>学会在任何一个站上下载完以后，验证包本身</strong>。安全 = 站点可信度 + 包验证 双保险。</p>
      <h2>二、判断一个 APK 站是否可信的 7 个信号</h2>
      <h3>1. 是否公开包的来源与版本历史</h3>
      <p>可信站点会显示：<strong>版本号、更新日期、文件大小、SHA-256 哈希、开发者名称</strong>。如果一个站只给你一个「下载」按钮，什么信息都没有，那不叫下载站，叫碰运气。</p>
      <h3>2. 有没有「从 Google Play 抓取」的说明</h3>
      <p>很多正经站（包括 gptoapk 这类工具型站点）的来源是 <strong>Google Play 官方服务器</strong>，通过官方链接获取 APK。这类站的风险显著低于自发聚合上传的站，因为你拿到的是官方签名的包。</p>
      <h3>3. 签名信息是否可核对</h3>
      <p>好的站会给出签名证书的 SHA-256 指纹，你可以用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner verify --print-certs</code> 跟开发者官方公布的值对比。<strong>没有签名信息 = 无法验证 = 降级信任。</strong></p>
      <h3>4. 下载按钮是不是「层层套娃」</h3>
      <p>打开下载页，出现三个大小不一的绿色按钮，其中两个是广告，只有一个是真的下载链接——这种设计本身就在坑你。可信站的下载入口应该清晰、唯一。</p>
      <h3>5. 域名与 HTTPS</h3>
      <p>必须是 HTTPS，且证书有效（浏览器不报警）。域名尽量不要是那种一次性随机字符串。但要注意：<strong>HTTPS 只保证传输不被中间人篡改，不代表包是干净的</strong>。</p>
      <h3>6. 广告与跳转行为</h3>
      <p>一个 APK 站如果点一下弹三次新标签页、强制跳转到「中奖页面」，那它对用户的体验态度就是真实的——它不在乎你装到什么东西。</p>
      <h3>7. 用户评价与独立口碑</h3>
      <p>去第三方社区（Reddit、知乎、V2EX、Telegram）搜这个站的名字，看有没有「捆绑」「改包」「假包」的长期反馈。<strong>单条差评不算，长期一致的反馈才算。</strong></p>
      <h2>三、下载完以后必须做的三步验证</h2>
      <p>无论站点多可信，下载完都要验。这是真正的安全底线：</p>
      <p><strong>第 1 步：核对哈希</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"# macOS / Linux\nshasum -a 256 文件名.apk\n# Windows\ncertutil -hashfile 文件名.apk SHA256"}</code></pre>
      <p>跟站点或官方渠道公布的 SHA-256 对比。一致 = 文件字节级完整，传输过程中没被动手脚。</p>
      <p><strong>第 2 步：核对签名指纹</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"apksigner verify --print-certs 文件名.apk"}</code></pre>
      <p>输出里的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Signer #1 certificate SHA-256 digest</code> 就是签名指纹。跟官方开发者证书对比。签名一致 = 同一个开发者包出来的，没有被二次打包。</p>
      <p>&gt; 详细操作见 [APK 签名验证教程](/zh/blog/apk-signature-verification-tutorial)，以及 [APK 下载安全检测全流程](/zh/blog/apk-download-safety-full-workflow)。</p>
      <p><strong>第 3 步：核对包名与版本</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"aapt dump badging 文件名.apk | grep -E \"package:|versionCode\""}</code></pre>
      <p>确认包名和版本跟你要的一致。<strong>攻击者最常用的伪装是「包名一样但版本号更高」</strong>，诱导你以为是新版本。</p>
      <h2>四、APK 站类型速览（不是排名）</h2>
      <p>从来源机制上分，常见的几类：</p>
      <ul>
        <li><strong>Google Play 直取型</strong>：直接连接 Google 官方服务器拉包，签名通常原样保留。风险最低。</li>
        <li><strong>官方镜像型</strong>：站方长期缓存官方包并提供哈希，可信度取决于维护质量。</li>
        <li><strong>开发者上传型</strong>：开发者自己传，签名可验，但需要看开发者身份。</li>
        <li><strong>聚合搜索型</strong>：从多个来源抓包，来源参差，必须逐个验证。</li>
        <li><strong>纯诱导下载型</strong>：以广告变现为目的，实际提供的包常是改包或捆绑包，<strong>建议直接避开</strong>。</li>
      </ul>
      <p>判断一个站属于哪类，看它有没有说清来源。说不清来源的，默认按最低可信度处理。</p>
      <h2>五、自查清单（决定下不下之前走一遍）</h2>
      <p><strong>站点层面：</strong></p>
      <ul>
        <li>[ ] HTTPS 且证书有效</li>
        <li>[ ] 显示版本、更新日期、文件大小、SHA-256</li>
        <li>[ ] 提供签名指纹或来源说明</li>
        <li>[ ] 下载按钮清晰、无刺激性诱导广告</li>
        <li>[ ] 第三方社区无长期「捆绑/改包」反馈</li>
      </ul>
      <p><strong>下载后层面：</strong></p>
      <ul>
        <li>[ ] 哈希与官方一致</li>
        <li>[ ] 签名指纹与官方一致</li>
        <li>[ ] 包名、版本号与预期一致</li>
        <li>[ ] 安装前用安全工具再扫一遍（可选加分项）</li>
      </ul>
      <p>任何一项不过，就不要装。</p>
      <h2>六、几个常见误区</h2>
      <p><strong>误区 1：「这个站很多人用，所以安全。」</strong> 用的人多只说明它出名，不代表它零改包。验证永远要做。</p>
      <p><strong>误区 2：「HTTPS 就安全了。」</strong> HTTPS 只保证传输安全，不保证包干净。</p>
      <p><strong>误区 3：「评分高的站就是官方的。」</strong> 评分可以刷，名字可以蹭。看来源说明和签名，不看评分。</p>
      <p><strong>误区 4：「包名对就没问题。」</strong> 包名可以随便填。真正能证明身份的是<strong>签名指纹</strong>。</p>
      <h2>七、FAQ</h2>
      <p><strong>Q1：怎么最快判断一个 APK 站是否可信？</strong></p>
      <p>看它有没有提供 SHA-256 哈希和签名信息。能给清晰的版本/签名信息，基本是正经站；什么都给不出，只有下载按钮，就要警惕。</p>
      <p><strong>Q2：Google Play 直取的 APK 和官方商店装的一样吗？</strong></p>
      <p>功能上一致，签名通常也一致。但要注意 Google Play 的 split APK 机制：抓下来可能是拆分包，安装时需要 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">install-multiple</code>。</p>
      <p><strong>Q3：哈希对得上，签名对不上，说明什么？</strong></p>
      <p>说明文件在被签名之后被改过（重新打包）。不管哈希对不对，只要签名不一致就是被二次打包，<strong>立即丢弃</strong>。</p>
      <p><strong>Q4：签名对得上，哈希对不上，说明什么？</strong></p>
      <p>这说明文件内容与标准包不同，可能是版本不同（正常情况），也可能是被注入内容但没改签名（少见且可疑）。看版本号判断。</p>
      <p><strong>Q5：网站上根本没有哈希怎么办？</strong></p>
      <p>降级信任。用第三方可信来源（官方 GitHub release、开发者官网）的哈希来比对，对比不上就不装。</p>
      <p><strong>Q6：从 APK 站下的应用被 Play Protect 报毒，一定是误报吗？</strong></p>
      <p>不一定。先看是不是改包导致签名不在 Play 白名单，再用哈希+签名确认包本身。可疑就换官方渠道。</p>
      <p><strong>Q7：APKMirror 这类站安全吗？</strong></p>
      <p>相对可信（有版本历史、有哈希），但仍需验证签名。任何第三方站都不是 100%。</p>
      <p><strong>Q8：为什么有的站给的是 .apks 而不是 .apk？</strong></p>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.apks</code> 是 split APK 打包（AAB 拆分产物），需要专门工具安装（如 SAI）。要确认它包含 base 和所有 split。</p>
      <p><strong>Q9：下载页面让我先装一个「下载器」，能装吗？</strong></p>
      <p>强烈不建议。这是捆绑/改包的高发套路。正规站直接给你 .apk 文件。</p>
      <p><strong>Q10：有没有「一键验证」包安全性的工具？</strong></p>
      <p>哈希 + 签名两步基本能覆盖绝大多数篡改场景。想要更省心，可以用多引擎扫描辅助，但结论仍以哈希和签名为准。</p>
      <h2>小结</h2>
      <p>APK 站的安全性从来不是「信不信这个站」的单选，而是「站点可信度 + 包验证」的双重判断。<strong>判断站：看来源、看哈希、看签名信息；判断包：自己算哈希、自己验签名。</strong> 把这两件事养成习惯，你就不会再因为下载了一个假包而踩坑。</p>
  </>
);

export const zhPosts20261203B = [
  {
    slug: "apk-download-site-trust-signals-guide",
    title: "APK 下载网站安全性对比：怎么判断一个 APK 站能不能信（附自查清单）",
    description: "搜索「APK 下载」会看到几十个都挺正规的站点，但有的捆绑垃圾、有的改包、有的干脆是钓鱼站。本文不推荐排名（排名会变），而是教一套判断任意 APK 站是否可信的方法：7 个可信信号、站点类型速览、下载后必做的三步验证（哈希、签名、包名）、自查清单和 4 个常见误区，并附 10 条 FAQ。",
    date: "2026-12-03",
    readTime: "9 min read",
    tags: ["APK下载安全","下载站对比","签名校验","侧载安全","安卓安全"],
    content: ARTICLE,
  },
];

export const zhPosts20261203BList = toList(zhPosts20261203B);
