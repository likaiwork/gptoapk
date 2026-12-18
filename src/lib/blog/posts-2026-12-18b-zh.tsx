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
      <p>大包（500MB 以上）下载到 80% 断了，进度条清零；或者手机锁屏、切 WiFi，回来一看「下载失败，请重试」。重下意味着流量和时间双倍浪费。这一篇讲清楚<strong>什么情况下能续传、怎么让它续上、以及断点续传失败后怎么保证拿到的包是完整的</strong>。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">一、先分清三种「断」</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">现象</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">本质</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">能不能续</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">流量断了，进度还在，按钮变「继续」</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">连接中断，服务端支持 Range</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">能</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">进度条清零，重新开始</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">服务端不支持 Range，或客户端未记录</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">不能（只能重下）</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">下载完成但校验失败</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">传输过程数据损坏</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">不能，必须重下</td></tr></tbody>
      </table></div>
      <p>关键点在 HTTP 的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Range"}</code> 头：如果你用的下载工具或浏览器支持断点续传，说明服务端返回 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Accept-Ranges: bytes"}</code>。<strong>如果服务端不返回这个头，任何客户端都救不了。</strong></p>
      <h2 className="text-2xl font-bold mt-10 mb-4">二、检查是否支持续传（3 秒）</h2>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"curl -I -r 0-1023 \"https://example.com/app.apk\" | head -20"}</code></pre>
      <p>看响应：</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"HTTP/1.1 206 Partial Content"}</code> 且 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Content-Range: bytes 0-1023/123456789"}</code> → 支持续传</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"HTTP/1.1 200 OK"}</code> 且带有完整 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Content-Length"}</code> → 不支持，重下</li>
        <li>没有 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Accept-Ranges"}</code> → 大概率不支持</li>
      </ul>
      <h2 className="text-2xl font-bold mt-10 mb-4">三、让下载「能续」的三个做法</h2>
      <p><strong>1. 用支持 Range 的下载器，不要用「保存网页」那种方式。</strong> 浏览器下载、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"curl -C -"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"wget -c"}</code>、aria2 都支持。关键是<strong>同一个 URL、同一个文件路径、同一台设备</strong>。</p>
      <p><strong>2. 用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"curl -C -"}</code> 续传（连电脑或用 Termux）</strong></p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"# 第一次\ncurl -L -o app.apk \"https://example.com/app.apk\"\n# 断了之后，同一目录再跑一次，-C - 会自动从断点继续\ncurl -L -C - -o app.apk \"https://example.com/app.apk\""}</code></pre>
      <p><strong>3. aria2c 多线程 + 自动续传（最稳）</strong></p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"aria2c -x 8 -s 8 -c -o app.apk \"https://example.com/app.apk\"\n# -c 表示继续，-x 8 每服务器 8 连接，-s 8 分 8 段并发"}</code></pre>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aria2c"}</code> 会写 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".aria2"}</code> 控制文件，即使进程被杀，下次 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-c"}</code> 也能接上。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">四、为什么「续上了但装不上」：一定要校验</h2>
      <p>断点续传最容易出的问题是<strong>拼接处丢了几十个字节</strong>，大小看起来差不多，但包已经坏了。所以续传完成后必须校验：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"# 1. 文件大小与官方公布值对比\nls -l app.apk\n\n# 2. 算哈希\nshasum -a 256 app.apk\n\n# 3. 和官方/可信源公布的 SHA-256 对比"}</code></pre>
      <p>如果官方没公布哈希，至少做结构检查：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"unzip -t app.apk | tail -5        # 看是否有 CRC 错误\naapt2 dump badging app.apk >/dev/null && echo \"结构正常\""}</code></pre>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"unzip -t"}</code> 报 CRC 错的包，<strong>必须重下</strong>，不要抱侥幸。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">五、几个常见坑</h2>
      <ol className="list-decimal pl-6 space-y-1">
        <li><strong>CDN 换了节点，续传拼出脏数据</strong>：中途换了 IP，服务端返回的可能是不同版本的包。解决：先 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"curl -I"}</code> 确认 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"ETag"}</code> 没变再续。</li>
        <li><strong>手机锁屏杀下载</strong>：把下载器的「后台运行/电池不受限」打开；小米/华为还要在省电里加白名单。</li>
        <li><strong>流量下到一半切 WiFi</strong>：有工具会在切网后重新发起；建议关掉「仅在 WiFi 下载」或改用 WiFi。</li>
        <li><strong>下载器不认 Content-Range</strong>：换 aria2c 或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"curl -C -"}</code>，一次搞定。</li>
      </ol>
      <h2 className="text-2xl font-bold mt-10 mb-4">六、断点续传失败后的「最少损失」方案</h2>
      <p>如果确实不支持 Range，也别急着从头下：</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>换个镜像源（同一个包通常有多条下载线路），用短目录测试哪个源支持 Range</li>
        <li>用带分段的下载器（aria2）先测一个 1MB 范围，确认 206 后再全量下</li>
        <li>已下载的部分如果大于 90% 且校验通过，很多下载器会自动跳过</li>
      </ul>
      <h2 className="text-2xl font-bold mt-10 mb-4">FAQ</h2>
      <p><strong>Q：浏览器里下载中断了，能续吗？</strong> A：Chrome/Edge 在下载面板里有「继续」按钮，前提是服务端支持 Range。没了就没法。</p>
      <p><strong>Q：续传后包大小一样，但装完闪退？</strong> A：九成是拼接损坏。用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"unzip -t"}</code> 和哈希对比，不用犹豫，重下最快。</p>
      <p><strong>Q：用手机下了 3 次都在 70% 断？</strong> A：大概率是服务端限速或连接超时。改用电脑 + aria2c，或者换个下载源再试。</p>
      <p>&gt; 下载速度慢的整体排查见 <Link href="/zh/blog/apk-download-speed-slow-troubleshooting" className="text-blue-600 dark:text-blue-400 hover:underline">APK 下载速度慢的排查与加速</Link>；下载安全校验见 <Link href="/zh/blog/apk-download-safety-mirror-site-repack-detection" className="text-blue-600 dark:text-blue-400 hover:underline">APK 下载安全检测方法</Link>。</p>
  </>
);

export const zhPosts20261218B = [
  {
    slug: "android-apk-download-resume-interrupted",
    title: "安卓 APK 下载中断续传：从断点信息到校验重下的完整方法（2026）",
    description: "大包（500MB 以上）下载到 80% 断了，进度条清零；或者手机锁屏、切 WiFi，回来一看「下载失败，请重试」。重下意味着流量和时间双倍浪费。这一篇讲清楚什么情况下能续传、怎么让它续上、以及断点续传失败后怎么保证拿到的包是完整的。",
    date: "2026-12-18",
    readTime: "12 min read",
    tags: ["Android", "APK"],
    content: ARTICLE,
  },
];

export const zhPosts20261218BList = toList(zhPosts20261218B);
