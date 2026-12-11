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
      <p>{"上一篇讲\"权限扫描\"，是在包已经拿到手之后看它要什么权限。这一篇往上追溯一步："}<strong>{"从你点下\"下载\"那一刻开始，到把它装进手机之前，中间有哪些地方可以检查、该怎么检查。"}</strong></p>
      <p>{"很多人以为\"下载安全\"就是看杀毒软件有没有报毒——这远远不够。真正的安全检测是一条完整的链路："}<strong>{"下载源可信吗 → 传输过程有没有被劫持 → 文件完整性对不对 → 签名是不是官方的 → 权限和组件有没有越界 → 装之前运行环境安不安全"}</strong>{"。任何一层漏掉，都可能把一个坏包装进手机。"}</p>
      <p>本文给出六层检查清单，每一层都配可执行的命令和判断标准，普通用户能看懂，进阶用户能照着做。</p>
      <h2>零、先搞清楚自己在防什么</h2>
      <p>APK 下载的风险无非四类：</p>
<ul className="list-disc pl-6 space-y-1"><li><strong>{"源不可信"}</strong>{"：下载站挂了马，或者原安装包被人二次打包。"}</li><li><strong>{"传输被劫持"}</strong>{"：HTTP 明文传输时中间人替换了文件。"}</li><li><strong>{"包被篡改"}</strong>{"：下载完了，但签名对不上，或文件被注入了东西。"}</li><li><strong>{"装错东西"}</strong>{"：包本身没问题，但版本、架构、来源跟你以为的不一样。"}</li></ul>
      <p>这四类风险对应的检查点完全不同，混在一起谈"安全"只会让人无从下手。下面逐层拆。</p>
      <h2>一、第一层：核验下载链接本身</h2>
      <p>动手之前先看链接，这一步零成本，能挡掉一大半坑。</p>
      <h3>1. 必须是 HTTPS</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"http://example.com/app.apk     ❌ 明文，可被中途替换\nhttps://example.com/app.apk    ✅ 至少传输是加密的"}</code></pre>
      <p>如果站点只支持 HTTP，文件在传输途中任何人都能替换。2026 年了，正常的下载站都该是 HTTPS。</p>
      <h3>2. 认准域名，警惕"长得像"</h3>
      <p>钓鱼站最爱玩域名：</p>
<ul className="list-disc pl-6 space-y-1"><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apk-download.com"}</code>{" vs "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apkdownload.com"}</code></li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"g00gle-apk.com"}</code>{" vs "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"google-apk.com"}</code></li><li>前缀 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"www."}</code>{" 后藏着真正的坏域名"}</li></ul>
      <p>判断方法：从<strong>{"官网或应用商店"}</strong>出发去找下载链接，而不是从搜索引擎第一名点进去。搜索引擎广告位是恶意 APK 的重灾区。</p>
      <h3>3. 看链接是不是"直链"</h3>
<p>{"有些站点的\"下载按钮\"点下去先跳到一个中间页，再让你点第二轮。中间页越多，被塞东西的机会越大。能在页面右键复制出真实文件地址（以 .apk 结尾）的，相对可信。"}</p>
      <h2>二、第二层：下载时校验完整性</h2>
      <p>文件落地之后，第一件事不是双击安装，而是<strong>{"验它到底是不是你以为的那个文件"}</strong>。</p>
      <h3>1. 对比哈希值</h3>
      <p>正规的发布方（官网、可信镜像）通常会公布 SHA-256。</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"shasum -a 256 app.apk"}</code></pre>
      <p>拿输出跟官网公布的对比，一个字符都不能差。差一个字符就是另一个文件。</p>
      <h3>2. 用 APK 的结构判断有没有被破坏</h3>
      <p>{"APK 本质是一个 ZIP 包，可以测试完整性："}</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"unzip -t app.apk | tail -3"}</code></pre>
      <p>{"如果报 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"error"}</code>{"，说明文件损坏或被截断——不用管原因，直接重下。"}</p>
      <h3>3. 看文件大小是否合理</h3>
      <p>一个正常几十 MB 的 App，如果包只有几百 KB，那不是"精简版"，那是空壳或者诱导安装器。反过来，如果比预期大出好几个数量级，可能被塞了额外的东西。</p>
      <h2>三、第三层：验签名——最硬的一道关</h2>
      <p>哈希只能证明"你拿到的和发布方贴的是同一个文件"，但如果发布方自己被黑了，哈希也会跟着被替换。<strong>{"签名才是更难伪造的那道关。"}</strong></p>
      <h3>1. 查看签名信息</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apksigner verify --print-certs app.apk"}</code></pre>
      <p>输出里会显示：</p>
<ul className="list-disc pl-6 space-y-1"><li><strong>{"签名者"}</strong>{"（DN 里通常是公司名）"}</li><li><strong>{"证书指纹"}</strong>{"（SHA-256）"}</li><li><strong>{"签名方案"}</strong>{"（v1/v2/v3/v4）"}</li></ul>
      <h3>2. 判断签名是否可信</h3>
<ul className="list-disc pl-6 space-y-1"><li><strong>{"跟官方版本对比指纹"}</strong>{"：同一个 App 的不同版本，签名指纹必须完全一致。指纹变了 = 换了一个签名者 = 要么是官方换签了（少见，会公告），要么是被二次打包了（常见，要警惕）。"}</li><li><strong>{"签名者跟 App 名称对得上"}</strong>{"：一个叫\"某某银行\"的 App，签名者是个人开发者，基本可以判定有问题。"}</li><li><strong>{"v2/v3 签名是否完整"}</strong>{"：只有 v1 签名的老包里，v2/v3 的完整性保护是缺失的，更容易被改。"}</li></ul>
      <h3>3. 为什么签名比哈希重要</h3>
      <p>哈希校验的是"文件有没有变"，签名校验的是"文件是不是它自己声称的那个人做的"。前者防传输篡改，后者防源头被替换。两个都要做，但签名这道关更本质。</p>
      <h2>四、第四层：看权限和组件（静态分析）</h2>
      <p>拿到一个签名正常、哈希对得上的包，还要看它要什么。这里只给判断原则：</p>
      <h3>1. 权限要"配得上功能"</h3>
<ul className="list-disc pl-6 space-y-1"><li>计算器要读短信 → 危险。</li><li>手电筒要无障碍服务 → 极危险。</li><li>一个离线小游戏要后台定位 → 可疑。</li><li>一个视频 App 要读通讯录 → 可疑。</li></ul>
      <p><strong>{"权限和功能不匹配，就是信号。"}</strong></p>
      <h3>2. 关注高危权限组合</h3>
      <p>单个权限也许合理，但某些组合是恶意软件的典型特征：</p>
<ul className="list-disc pl-6 space-y-1"><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code>{" + "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code>{" + 联网 = 短信拦截/验证码窃取。"}</li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"BIND_ACCESSIBILITY_SERVICE"}</code>{" + 联网 = 可以模拟点击、自动操作。"}</li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SYSTEM_ALERT_WINDOW"}</code>{" + "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"BIND_ACCESSIBILITY_SERVICE"}</code>{" = 悬浮窗覆盖 + 自动点击，典型的银行木马组合。"}</li></ul>
      <h3>3. 看导出组件</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump xmltree app.apk --file AndroidManifest.xml | grep -i exported"}</code></pre>
      <p>{"一堆 "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"exported=true"}</code>{" 又没有任何保护的组件，说明这个 App 的内部功能可以被其他 App 调用，攻击面大。"}</p>
      <h2>五、第五层：装之前看运行环境</h2>
      <p>包本身没问题，不代表装进去就安全。环境和安装方式也在风险链上。</p>
      <h3>1. 系统"允许未知来源"的时机</h3>
      <p>安装非商店应用时系统会要求打开"允许安装未知应用"。<strong>{"装完立刻关掉"}</strong>，别长期开着——开着等于给任何下载到的包都留了一扇门。</p>
      <h3>2. Play Protect / 系统杀毒要开着</h3>
      <p>Google Play Protect 会对侧载的 APK 做一次扫描，虽然不能百分百拦截，但能挡住大量已知恶意包。国内手机各有自家的应用安全检测，同理。</p>
      <h3>3. 用专用安装器 / 沙箱先看</h3>
      <p>如果你对某个包不放心，可以先装到隔离环境（如工作资料、备用机、模拟器）里跑一遍，观察它的网络行为和权限申请，再决定要不要装到主力机。</p>
      <h2>六、第六层：装完后观察行为</h2>
      <p>有些恶意行为是静态看不出来的，只能在运行后观察。</p>
<ul className="list-disc pl-6 space-y-1"><li><strong>{"有没有申请你没预期的权限"}</strong>{"：安装后第一次打开，如果它突然弹出一堆权限请求，跟你下载时的描述对不上，警觉。"}</li><li><strong>{"有没有异常后台流量"}</strong>{"：装完放着不动，流量却在跑，多半有问题。"}</li><li><strong>{"有没有自己装别的 App"}</strong>{"：这是最危险的信号之一，一旦出现立刻卸载并全盘查杀。"}</li><li><strong>{"耗电/发热异常"}</strong>{"：常驻后台做事的典型表现。"}</li></ul>
      <h2>七、一张六层检查清单</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">层级</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">检查什么</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">工具/方法</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">通过标准</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">1 下载源</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">链接可信</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">看域名、是否 HTTPS、是否直链</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">HTTPS + 官方渠道 + 直链</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">2 完整性</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">文件没被改</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">shasum -a 256、unzip -t</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">哈希一致 + 解压无错</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">3 签名</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">来源是真的</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">apksigner verify --print-certs</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">指纹与官方一致</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">4 权限组件</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">行为不越界</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">aapt2 dump / 权限扫描</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">权限与功能匹配</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">5 运行环境</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">安装方式安全</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">关闭未知来源、开 Play Protect</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">环境受控</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">6 运行行为</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">动态无异常</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">观察权限/流量/自启</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">行为符合预期</td></tr></tbody>
      </table></div>
      <h2>常见问题</h2>
      <p><strong>{"Q：普通用户真的要做这么多吗？"}</strong>{" 不用全做。普通用户至少做到三件事：从官方渠道下载、看是不是 HTTPS、用 Play Protect 扫一遍。有疑虑时再加签名校验和权限检查。"}</p>
      <p><strong>{"Q：哈希对得上就百分百安全吗？"}</strong>{" 不是。哈希只证明文件没变，如果源头就是被二次打包的，哈希也是\"正确\"的坏包哈希。必须结合签名校验。"}</p>
      <p><strong>{"Q：用第三方应用商店更安全吗？"}</strong>{" 取决于商店的审核力度。知名商店有审核，比随便搜一个下载站强，但也不能完全代替自己看一眼签名和权限。"}</p>
      <p><strong>{"Q：装完发现权限不对，卸载就没事了吗？"}</strong>{" 大多数情况是，但如果它已经申请了无障碍服务或设备管理器权限，卸载前要先在设置里撤销这些授权，否则可能卸不干净。"}</p>
      <h2>小结</h2>
      <p>{"APK 下载安全不是\"装个杀毒软件\"就完事，而是一条六层的检查链："}<strong>{"源可信 → 传输完整 → 签名真实 → 权限合理 → 环境安全 → 行为正常"}</strong>{"。每一层解决一类风险，层层叠加才是真正的安全。日常使用做到前三层就够挡绝大多数坑；对来源不明的包，把六层都过一遍，基本可以把风险压到最低。"}</p>
  </>
);

export const zhPosts20261211AList = [
  {
    slug: "apk-download-safety-check-method",
    title: "APK 下载安全检测方法（2026）：从链接到安装的完整六层检查清单",
    description: "安全的 APK 下载不是装个杀毒软件就完事，而是一条完整的检查链：源可信 → 传输完整 → 签名真实 → 权限合理 → 环境安全 → 行为正常。本文给出六层检查清单，逐层配 shasum、unzip -t、apksigner verify --print-certs、aapt2 dump 等可执行命令和判断标准，帮你把坏包挡在手机之外。",
    date: "2026-12-11",
    readTime: "10 min read",
    tags: ["APK安全","Android","侧载","APK下载"],
    content: ARTICLE,
  },
];

export const zhPosts20261211AListList = toList(zhPosts20261211AList);
