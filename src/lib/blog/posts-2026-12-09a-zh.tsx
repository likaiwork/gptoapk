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
      <p># APK 下载源安全评级方法：给每个下载站打分的 8 项指标（2026）</p>
      <p>上一篇文章讲的是&quot;拿到一个 APK 文件怎么验&quot;。但现实里更省事的做法是：<strong>先挑对下载源</strong>。源对了，大多数风险在下载之前就被过滤掉了；源不对，你再怎么验文件，也只是在每个包里排雷。</p>
      <p>本文给一套可执行的下载源评级方法：8 项指标，每项 0-2 分，满分 16 分。建议你把常用的三五个站都打一遍分，留下一两个 12 分以上的长期用。</p>
      <h2>一、8 项指标打分表</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">指标</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">0 分</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">1 分</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">2 分</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">R1 域名与主体</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">新注册域名、无备案/公司信息</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">有备案但信息模糊</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">老域名 + 可查公司主体</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">R2 HTTPS 与证书</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">HTTP 或证书异常</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">HTTPS 但混用 http 资源</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">全站 HTTPS + HSTS</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">R3 版本更新时效</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">长期不更新</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">偶尔更新</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">主流应用紧跟官方版本</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">R4 哈希/签名公开</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">无任何校验信息</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">有 MD5 无来源</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">提供 SHA-256 且可对照</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">R5 下载行为</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">强制装下载器/插件</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">多按钮诱导</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">单一直链下载</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">R6 广告与跳转</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">弹窗套娃、跳转陌生站</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">广告多但可控</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">干净或广告明确标注</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">R7 二次打包史</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">被报过投毒/篡改</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">偶有争议</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">无篡改记录</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">R8 口碑与举报</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">大量举报</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">口碑一般</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">社区长期正面</td></tr></tbody>
      </table></div>
      <p><strong>12 分以上</strong>可长期用；<strong>8-11 分</strong>仅用于查信息、不直接装；<strong>7 分以下</strong>直接放弃。</p>
      <h2>二、逐项怎么查</h2>
      <h3>R1 域名与主体</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"whois example-apk.com | grep -i 'creation\\|registrar'"}</code></pre>
      <p>注册不到一年的域名做 APK 分发，风险明显偏高。国内站看备案号是否能在工信部查得到，海外站看是否有真实的公司 / 团队页面。</p>
      <h3>R2 HTTPS 与证书</h3>
      <p>浏览器地址栏必须是锁形图标，且点开证书的颁发对象与域名一致。有的站主页面 HTTPS，但下载按钮指向 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"http://"}</code> 的 CDN，这种要警惕——中间人可以替换包。</p>
      <h3>R3 版本更新时效</h3>
      <p>拿一个你熟悉的应用（比如微信、Chrome）去对比：站点上的版本号如果落后官方好几个大版本，说明它只是搬运且不维护，这种站也更容易夹带旧漏洞版本。</p>
      <h3>R4 哈希/签名公开</h3>
      <p>合格的源会给出每个包的 SHA-256，甚至签名证书指纹。你下载后本地算一遍就能对上：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"shasum -a 256 app.apk"}</code></pre>
      <p>只给 MD5 不给来源的，等于没给。</p>
      <h3>R5-R6 下载行为</h3>
      <p>点下载按钮时观察：是否被要求先装&quot;高速下载器&quot;&quot;安全插件&quot;，是否出现多个长得一样的按钮。这是典型诱导，真正合规的源只有一个直链。</p>
      <h3>R7-R8 二次打包史与口碑</h3>
      <p>搜&quot;站点名 + 投毒 / 篡改 / 骗&quot;，看技术社区、Reddit、贴吧的长期反馈。一次负面可能是误报，反复出现就是模式。</p>
      <h2>三、钓鱼站的典型特征</h2>
<ul className="list-disc pl-6 space-y-1"><li>域名拼写接近知名站（多加一个字母、换 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".net"}</code>/<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".top"}</code>）</li><li>首页大量&quot;最新&quot;&quot;破解&quot;&quot;内购免费&quot;字眼</li><li>下载前强制扫码、加群、关注公众号</li><li>包名正常但签名证书是个人自签名</li><li>页面有倒计时、假进度条、&quot;您的下载即将开始&quot;</li></ul>
      <h2>四、常见问题 FAQ</h2>
      <p><strong>Q：官方商店最安全，为什么还要第三方源？</strong></p>
      <p>A：区域限制、设备不兼容、历史版本回滚、应用已下架，这四种情况下只能走第三方。此时&quot;选对源&quot;比&quot;验文件&quot;更前置。</p>
      <p><strong>Q：评分高的站就一定安全吗？</strong></p>
      <p>A：不是绝对，但概率上远高于无评级乱下。高分源 + 文件哈希核对，是性价比最高的组合。</p>
      <p><strong>Q：怎么建立自己的可信源清单？</strong></p>
      <p>A：把你打分 12 分以上的站记下来，收藏固定地址（别用搜索结果点进去），每次下载前先核对页面域名是否和收藏一致。</p>
      <h2>五、快速判断清单</h2>
      <p>下载前 30 秒自检：</p>
<ol className="list-decimal pl-6 space-y-1"><li>域名是我收藏的那个吗？</li><li>地址栏是 HTTPS 锁吗？</li><li>版本号接近官方最新吗？</li><li>有没有强制装下载器？</li><li>给没给 SHA-256？</li></ol>
      <p>五条全过再点下载。源对了，后面省一半事。</p>
  </>
);

export const zhPosts20261209AList = [
  {
    slug: "apk-download-source-trust-rating",
    title: "APK 下载源安全评级方法：给每个下载站打分的 8 项指标（2026）",
    description: "不讲怎么查单个文件，而是讲怎么判断下载站本身靠不靠谱。本文给出一套 8 项指标的下载源安全评级方法：域名与备案、HTTPS 与证书、签名一致性、文件哈希公开、版本更新时效、广告与重定向行为、包体二次打包史、社区口碑与举报记录。附打分表、常见钓鱼站特征和快速判断清单，帮助你长期用少数几个可信源，而不是每次都赌运气。",
    date: "2026-12-09",
    readTime: "11 min read",
    tags: ["APK安全","下载源评估","钓鱼网站识别","Android"],
    content: ARTICLE,
  },
];

export const zhPosts20261209AListList = toList(zhPosts20261209AList);
