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
      <p>从 [[gptoapk]] 下载一个 APK，你按「安全检测」的直觉做了三件事：用手机自带的手机管家扫了一遍，结果是「安全」；把文件上传到在线多引擎扫描平台，结果显示「3 个引擎报毒」；再拷到电脑用本地杀毒软件查了一次，杀毒软件说「未发现威胁」，甚至提示「文件信誉未知」。三个结果摆在眼前，你反而更不确定了：这包到底能不能装？</p>
      <p>这种情况几乎每几天就会在日常侧载里出现一次。绝大多数人的处理方式是「谁说的严重信谁」或者「多数派的算」，但这两条都不靠谱——前者会让你因为一个误报放弃一个好应用，后者则可能放过真正的风险。</p>
      <p>真正有效的做法不是找人替你拍板，而是理解三类工具各自在<strong>查什么、查不到什么</strong>，然后在它们分歧时用可复现的证据自己下结论。这篇就做这件事。</p>
      <p>如果你还没到「结果分歧」这一步，只是想知道一个包从下载到安装该怎么逐步验，先看 <Link href="/zh/blog/apk-download-safety-full-workflow" className="text-blue-600 dark:text-blue-400 hover:underline">APK 下载安全检测全流程</Link> 和 [APK 来源可信度分级判断](/zh/blog/apk-download-safety-source-trust-tiers)。<Link href="/zh/blog/apk-download-safety-source-trust-tiers" className="text-blue-600 dark:text-blue-400 hover:underline">APK 来源可信度分级判断</Link></p>
      <h2>一、先认清：三类工具根本不在做同一件事</h2>
      <p>「安全检测」听上去是一个动作，实际是三个完全不同的检测维度，拿它们做对比，本来就有点像拿体温计和体重秤比较准不准。</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">工具类型</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">典型代表</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">实际在查什么</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">查不到的</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">手机厂商内置安全</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">各品牌手机管家 / 应用安全检查</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名是否与官方登记一致、是否在厂商已知恶意样本库、是否请求高危权限组合</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">新出现的样本、非主流渠道的签名、无样本记录的小众应用</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">在线多引擎平台</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">VirusTotal 这类聚合扫描</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">用几十个引擎的文件哈希与特征匹配样本库</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">行为逻辑、隐私滥用、无样本的新包</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">本地杀毒软件</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">电脑端杀毒 / 安全软件</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">特征码、启发式行为、文件信誉云查询</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">移动端特有权限组合、系统级兼容性风险</td></tr></tbody></table></div>
      <p>看这张表你就能明白第一个分歧点：<strong>厂商检测说「安全」，往往不是因为它验证了文件干净，而是因为它「没找到坏记录」</strong>。在线平台报「3 个引擎报毒」，也可能只是这 3 个引擎的启发式对「未加固的小众包」过度敏感。本地杀毒说「未知」，最简单的原因就是它根本没有这个包的哈希。</p>
      <p>所以，「三个答案」很多时候其实是三个工具在回答三个不同的问题。</p>
      <h2>二、把每种结论翻译成一句人话</h2>
      <p>遇到分歧时，先别比数字，先把每条结论翻译清楚。</p>
      <p><strong>手机厂商检测「安全」</strong>：翻译过来是「这个签名我们认，或者我们的恶意样本库里没有它」。适合用来拦截已知的大规模投毒，对「昨天刚出现的、针对某个小众应用的仿冒包」基本没防护能力。</p>
      <p><strong>在线平台「N 个引擎报毒」</strong>：翻译过来是「有 N 个引擎根据特征或启发式认为它可疑」。这里最关键的三个字是「可疑」——它不是判决书。要看具体是哪几个引擎、报的是什么名字，很多报的是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PUA"}</code>（潜在不受欢迎应用）、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Riskware"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Hacktool"}</code> 这类灰帽子标签，而不是木马。</p>
      <p><strong>本地杀毒「未发现威胁」或「信誉未知」</strong>：翻译过来是「没有命中我的特征库」。对于移动端 APK，这几乎是常态，因为大多数电脑端杀毒对 APK 内部结构的检测非常有限。</p>
      <p>一旦这样翻译，很多「冲突」其实是兼容的：厂商没黑记录 + 有引擎报可疑 + 本地没命中，三者完全可以是同一回事。</p>
      <h2>三、分歧时的判断顺序：先看硬证据，再看软结论</h2>
      <p>工具结论都是「软」的（依赖样本库和历史），真正「硬」的是文件本身的客观属性。分歧出现时，按下面的顺序从硬到软检查：</p>
      <p><strong>第一步，确认文件是不是你以为的那个文件。</strong> 先算哈希，再和官方渠道公布的哈希或在线平台显示的哈希对齐。如果连哈希都不同，说明你手里根本不是同一个包，后面的扫描结论全部作废。</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"shasum -a 256 app.apk\nGet-FileHash app.apk -Algorithm SHA256"}</code></pre>
      <p><strong>第二步，核对签名指纹。</strong> 签名是否与官方一致，是这个包「是不是原厂出品」的核心证据，比任何引擎的猜测都可靠。</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apksigner verify --print-certs app.apk"}</code></pre>
      <p>把输出的 SHA-256 证书指纹和官方渠道（开发者官网、正规应用商店详情页）对比，一致才继续。不一致就意味着要么被重新打包，要么是另一套签名——无论扫描结果多「安全」都不能信。</p>
      <p><strong>第三步，再看扫描结论的细节。</strong> 在线平台不要只看「N 个引擎」，点进去看具体报的是什么。如果报的全是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PUA"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Riskware"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Adware"}</code> 这类，且大多是同一启发式引擎，可信度要打折；如果报出 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Trojan.Android.Sms"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Banking"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Spyware"}</code> 且多个独立引擎一致命中，那就值得认真对待。</p>
      <p><strong>第四步，看权限与行为清单。</strong> 一个计算器类应用请求「发送短信 + 读取联系人 + 开机自启」，本身就是一个不依赖任何引擎的红旗。想细看权限自查方法，见 <Link href="/zh/blog/apk-pre-install-permission-checklist" className="text-blue-600 dark:text-blue-400 hover:underline">APK 安装前权限自查指南</Link>。</p>
      <p>这个顺序的好处是：<strong>即使三个工具全部分歧，你也能靠前两步得出一个不依赖它们、可复现的结论。</strong></p>
      <h2>四、最常见的四种分歧场景与处理</h2>
      <p>实际遇到的分歧，基本不出这四种，可以直接对号：</p>
      <p><strong>场景 A：厂商说安全，在线平台有零星报毒。</strong> 最常见。多半是小众应用/新版本还没进入各大样本库，少数启发式敏感引擎报出 PUA。处理：核对签名与官方一致即可放心；不一致则放弃。</p>
      <p><strong>场景 B：厂商报风险，在线平台全绿。</strong> 也常见，通常是厂商用自己的签名白名单做判断——你拿到的包签名与它登记的官方签名不符，于是报「有风险」。这类判断其实是「签名不符」而非「有毒」，但结论上应该重视：签名不符确实是重新打包的信号。</p>
      <p><strong>场景 C：在线平台报出明确的木马名，本地杀毒无威胁。</strong> 本地杀毒对 APK 检测弱是常态，这种情况应以在线平台为准，尤其是多个独立引擎一致报出具体木马家族。</p>
      <p><strong>场景 D：三个全是「未知 / 无记录」。</strong> 对小众应用很普遍。这不代表危险，但也不代表安全——它只是「没人查过」。此时签名与来源就是唯一的判断依据。</p>
      <h2>五、把流程固化成一条可复用的 SOP</h2>
      <p>下次再遇到分歧，不用重新想，按这条走：</p>
      <ol className="list-decimal pl-6 space-y-1"><li>算 SHA-256，确认文件唯一性。</li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner verify --print-certs"}</code> 拿证书指纹，和官方对比。</li><li>指纹一致 → 再看权限清单有无明显越权 → 无异常即可安装。</li><li>指纹不一致 → 无论任何扫描结果如何，一律视为不可信，重新从可信渠道下载。</li><li>仅在指纹一致但扫描结果严重警告时，才进一步看具体引擎与报出的样本家族。</li></ol>
      <p>也就是说，<strong>扫描结果是辅助，签名和来源才是主判据</strong>。这也和 <Link href="/zh/blog/apk-download-safety-source-trust-tiers" className="text-blue-600 dark:text-blue-400 hover:underline">APK 来源可信度分级判断</Link> 里强调的思路一致。</p>
      <h2>六、常见误区速查</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">想法</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">实际情况</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">「多数引擎说安全就是安全」</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">大多数引擎用的是同一批公共样本库，几十个引擎其实只提供了很少的独立信息</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">「厂商管家说安全就绝对安全」</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">它主要靠黑名单，对新出现的投毒基本无感</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">「有引擎报毒就一定是毒」</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">很多报的是 PUA/Riskware 这类灰标签，属于「不受欢迎」而非「恶意」</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">「报出杀毒软件没见过的就是新病毒」</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">更常见的是「杀毒软件本来就不查 APK」</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">「只看文件大小和名字就能判断」</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">仿冒包完全可以把大小和名字做得一模一样，唯一可靠的是哈希和签名</td></tr></tbody></table></div>
      <h2>FAQ</h2>
      <p><strong>Q1：在线平台显示 0 个引擎报毒，是不是一定安全？</strong></p>
      <p>不一定。0 报毒只说明「没有已知特征命中」，对新型或针对性投毒的检测能力有限。配合签名校验才完整。</p>
      <p><strong>Q2：手机管家说安全，但我用 apksigner 发现签名和官方不一致，怎么办？</strong></p>
      <p>以签名不一致为准，视为不可信。厂商的「安全」结论可能是签名白名单机制漏判或缓存导致的。</p>
      <p><strong>Q3：三个工具都说未知，是信号吗？</strong></p>
      <p>它只是「无样本记录」的信号，本身不代表风险高低。这种情况下，来源可信度和签名一致性就是全部判断依据。</p>
      <p>**Q4：报 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PUA"}</code> 和报 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Trojan"}</code> 有什么本质区别？**</p>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PUA"}</code> 指「潜在不受欢迎应用」，通常是广告、捆绑、过度收集这类灰行为；<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Trojan"}</code> 是明确恶意。前者要评估是否接受其行为，后者应直接放弃。</p>
      <p><strong>Q5：在线平台显示的哈希和我算的不一样，说明什么？</strong></p>
      <p>说明你手里的文件和上传给平台的不是同一个。要么平台展示的是历史版本，要么你的文件被中间环节改过。</p>
      <p><strong>Q6：能不能只信一个工具？</strong></p>
      <p>可以只信签名校验这一个硬证据，但不要只信任何单一「扫描结论」类工具。</p>
      <p><strong>Q7：为什么同一个包今天报毒明天就不报了？</strong></p>
      <p>样本库和启发式规则每天都在更新，引擎报毒可以随时增加或撤回。这也是为什么硬证据（哈希、签名）才稳定。</p>
      <p><strong>Q8：我该每次安装都做这套流程吗？</strong></p>
      <p>对来源不确定或新渠道下载的应用建议做；对长期使用的固定渠道可适度简化，但签名校验应保留。</p>
      <p><strong>Q9：签名一致但权限很奇怪，能装吗？</strong></p>
      <p>可以装，但要接受其带来的实际能力风险。权限自查见 <Link href="/zh/blog/apk-permission-check-malware-detection" className="text-blue-600 dark:text-blue-400 hover:underline">APK 权限检查恶意检测</Link>。</p>
      <p><strong>Q10：最终建议一句话？</strong></p>
      <p>签名与来源决定「能不能信」，扫描结论只影响「要不要更谨慎」。两者分工不同，不该互相替代。</p>
      <h2>小结</h2>
      <p>面对工具分歧，最没用的是争论谁对谁错。真正有用的是记住这条顺序：<strong>先证明文件是你以为的那个（哈希），再证明它是原厂出品（签名），最后才用扫描结论做辅助判断。</strong> 前两步一旦确认，三个工具的众说纷纭基本就变成噪音了。</p>
  </>
);

export const zhPosts20261201A = [
  {
    slug: "apk-three-security-scanners-disagree-which-to-trust",
    title: "\u540c\u4e00\u4e2a APK\uff0c\u624b\u673a\u5382\u5546\u68c0\u6d4b\u8bf4\u5b89\u5168\u3001\u5728\u7ebf\u5e73\u53f0\u8bf4\u6709\u98ce\u9669\u3001\u6740\u6bd2\u8f6f\u4ef6\u8bf4\u672a\u77e5\u2014\u2014\u5230\u5e95\u8be5\u4fe1\u8c01\uff1f",
    description: "\u540c\u4e00\u4e2a\u5b89\u88c5\u5305\uff0c\u7528\u624b\u673a\u81ea\u5e26\u7684\u300e\u5e94\u7528\u5b89\u5168\u68c0\u67e5\u300f\u3001\u5728\u7ebf\u591a\u5f15\u64ce\u626b\u63cf\u5e73\u53f0\u548c\u672c\u5730\u6740\u6bd2\u8f6f\u4ef6\u5404\u626b\u4e00\u904d\uff0c\u5f80\u5f80\u5f97\u5230\u4e09\u79cd\u5b8c\u5168\u4e0d\u540c\u7684\u7ed3\u8bba\uff1a\u5b89\u5168\u3001\u6709\u98ce\u9669\u3001\u65e0\u8bb0\u5f55\u3002\u8fd9\u4e0d\u662f\u67d0\u4e2a\u5de5\u5177\u5728\u9a97\u4f60\uff0c\u800c\u662f\u4e09\u7c7b\u5de5\u5177\u7684\u68c0\u6d4b\u54f2\u5b66\u3001\u6837\u672c\u5e93\u548c\u5224\u5b9a\u8fb9\u754c\u6839\u672c\u4e0d\u540c\u3002\u672c\u6587\u8bb2\u6e05\u6bcf\u7c7b\u5de5\u5177\u5230\u5e95\u5728\u67e5\u4ec0\u4e48\u3001\u4e3a\u4ec0\u4e48\u4f1a\u5206\u6b67\u3001\u5982\u4f55\u5728\u5206\u6b67\u65f6\u505a\u51fa\u53ef\u590d\u73b0\u7684\u5224\u65ad\uff0c\u9644\u4e00\u4efd\u4e09\u5de5\u5177\u4ea4\u53c9\u9a8c\u8bc1\u7684\u5b9e\u64cd\u6d41\u7a0b\u3001\u5e38\u89c1\u300e\u8bef\u62a5/\u6f0f\u62a5\u300f\u5bf9\u7167\u8868\u548c 10 \u6761 FAQ\u3002",
    date: "2026-12-01",
    readTime: "11 min read",
    tags: ["APK\u5b89\u5168\u68c0\u6d4b", "\u591a\u5f15\u64ce\u626b\u63cf", "\u8bef\u62a5\u6392\u67e5", "\u7b7e\u540d\u6821\u9a8c", "\u4fa7\u8f7dAPK"],
    content: ARTICLE,
  },
];

export const zhPosts20261201AList = toList(zhPosts20261201A);
