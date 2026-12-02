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
      <p>你有没有遇到过这种诡异情况：同一个 APK 文件，用一样的微信传过去，在 A 手机上装完，权限列表里能看到「读取短信」「位置」；换到 B 手机上装同一个包，这些权限却消失了，或者多出来几项。于是第一反应是——&quot;是不是这个包被篡改了？我是不是下了个假包？&quot;</p>
      <p>先给结论：<strong>同一个 APK 在不同设备上显示不同权限，绝大多数情况下不是包的问题，而是系统和厂商解释权限的方式不同。</strong>这篇文章把&quot;为什么不一样&quot;&quot;怎么判断包本身有没有问题&quot;&quot;权限显示差异到底要不要担心&quot;讲清楚。</p>
      <p>如果你还没确认包本身是否可信，建议先看 <Link href="/zh/blog/apk-download-safety-full-workflow" className="text-blue-600 dark:text-blue-400 hover:underline">APK 下载安全检测全流程</Link>。</p>

      <h2>1. 权限列表不是 APK 的一部分，是系统「翻译」出来的结果</h2>
      <p>APK 里真实存在的，是 <code>AndroidManifest.xml</code> 中声明的 <code>&lt;uses-permission&gt;</code> 和 <code>&lt;uses-permission-sdk-23&gt;</code>。这些声明是包本身的、固定的，同一个文件在任何设备上都一样。</p>
      <p>但你看到的&quot;权限列表&quot;——设置 → 应用 → 权限——<strong>并不是</strong>直接把这些声明列出来。它是系统根据当前 Android 版本、权限保护级别、厂商定制策略、应用 targetSdk 等信息，把这些声明&quot;翻译&quot;成一个用户能看懂的界面。翻译规则随系统和厂商不同，显示自然不同。</p>
      <p>所以：APK 文件是固定不变的，可以用哈希验证；而权限显示是随系统、厂商、版本动态变化的。搞清这个区别，你就不会把&quot;显示差异&quot;误判成&quot;包被改了&quot;。</p>

      <h2>2. 导致显示差异的五个真实原因</h2>
      <h3>原因一：权限分组与「默认授予」规则不同</h3>
      <p>Android 从 6.0 起按权限组管理，从 Android 10 起权限控制更细。同样声明了 <code>READ_EXTERNAL_STORAGE</code>：在 Android 9 及更早的设备上，安装时就授予并显示；在 Android 13+ 的设备上，该权限已被 <code>READ_MEDIA_IMAGES</code>、<code>READ_MEDIA_VIDEO</code> 等细分权限取代，旧声明对某些场景可能直接不生效，界面上就看不到它。<strong>这不是权限被&quot;删了&quot;，是系统换了另一套权限模型来对应同一份声明。</strong></p>
      <h3>原因二：maxSdkVersion 让权限在高版本上自动失效</h3>
      <p>很多应用会这么写：<code>&lt;uses-permission android:name=&quot;android.permission.READ_EXTERNAL_STORAGE&quot; android:maxSdkVersion=&quot;32&quot; /&gt;</code>，意思是&quot;这个权限只在 Android 12L（API 32）及以下申请&quot;。在 Android 13+ 的设备上，这条声明会被系统忽略——界面上自然不显示。同一份包，旧手机看得到，新手机看不到，完全正常。</p>
      <h3>原因三：厂商对敏感权限的「驳回 / 白名单」</h3>
      <p>国内厂商 ROM（MIUI/HyperOS、ColorOS、OriginOS、HarmonyOS 等）对敏感权限（短信、通话记录、后台自启、悬浮窗、无障碍）有额外管控：有的在安装时会<strong>自动驳回</strong>某些高危权限；有的把权限拆到&quot;其他权限&quot;&quot;特殊权限&quot;&quot;高级设置&quot;等不同页面；有的有<strong>应用白名单</strong>，白名单内外同一个包显示的权限项数量都不同。这类差异 100% 来自厂商策略，和包无关。</p>
      <h3>原因四：应用实际「运行时申请」的权限才显示为可开关</h3>
      <p>在 Android 6.0+ 的运行时权限模型下，只有应用真正通过 <code>requestPermissions()</code> 申请过的运行时权限，才会在权限页面变成一个可切换的开关。声明了但从未申请的权限，有的系统会显示为&quot;未授予&quot;甚至不显示。两台手机上，同一应用因使用轨迹不同，显示的权限也不同。</p>
      <h3>原因五：Work Profile / 多用户 / 双开环境的差异</h3>
      <p>在分身、双开、工作资料（Work Profile）、多用户环境下，同一个包会有多份独立的权限状态。你可能在&quot;主用户&quot;看权限是一个样子，在&quot;分身&quot;里看又是另一个样子——甚至是不同 Android 版本的容器在管权限。</p>

      <h2>3. 怎么确认「包本身」有没有问题</h2>
      <p>既然权限显示不可靠，那判断包是否被篡改，就得看<strong>包本身固定的、可验证的东西</strong>，而不是看权限界面。三条硬指标：</p>
      <ul>
        <li><strong>文件哈希</strong>：用 <code>sha256sum</code> / <code>certutil -hashfile</code> 算出来，跟官方渠道公布的值比。哈希一致 = 文件字节级一致。</li>
        <li><strong>签名指纹</strong>：用 <code>apksigner verify --print-certs</code> 或第三方工具看签名证书的 SHA-256 指纹，跟官方开发者证书比。签名一致 = 同一个开发者包出来的，没有被二次打包。</li>
        <li><strong>包名与版本号</strong>：<code>aapt dump badging</code> 看 <code>package: name=</code> 和 <code>versionCode</code>。</li>
      </ul>
      <p>只要这三项都通过，那么无论两台手机显示的权限列表差异多大，<strong>包都是安全的</strong>。签名比对细节见 <Link href="/zh/blog/apk-signature-verification-tutorial" className="text-blue-600 dark:text-blue-400 hover:underline">APK 签名验证教程</Link>。</p>

      <h2>4. 什么情况下权限差异才值得警惕</h2>
      <ul>
        <li>低版本老手机装完，多出高版本才有的敏感权限——理论上不该出现，检查包是否被改过。</li>
        <li>同版本同厂商两台手机，一台有某敏感权限、一台完全没有——先排除系统补丁级别不同，再怀疑包。</li>
        <li>权限项数量对不上但哈希和签名都一致——那就是系统/厂商解释问题，可以放心。</li>
        <li>要求「无障碍」「设备管理」「悬浮窗」等特殊权限且来源不明——高风险区，无论权限显示如何，来源不明的都不要给。</li>
      </ul>
      <p>判断原则：<strong>先验证哈希和签名，再谈权限</strong>。</p>

      <h2>5. 想消除困惑，统一对比的正确做法</h2>
      <ol>
        <li><strong>绕过界面，直接读 manifest</strong>：<code>aapt dump permissions app.apk</code>，输出与设备无关，两台设备对比应完全一样。</li>
        <li><strong>临时统一系统版本</strong>：用两台同 Android 大版本的设备对比，差异会大幅收敛。</li>
        <li><strong>对比&quot;实际授予&quot;而非&quot;声明&quot;</strong>：进设置看哪些权限是被真正打开的。</li>
        <li><strong>记得看特殊权限页</strong>：很多厂商把悬浮窗、自启、后台限制放在单独的&quot;特殊权限&quot;里。</li>
      </ol>

      <h2>常见问题（FAQ）</h2>
      <p><strong>Q1：同一 APK 在不同手机上权限不一样，是不是被篡改了？</strong></p>
      <p>绝大多数不是。权限显示是系统根据版本和厂商策略&quot;翻译&quot;出来的，不是包的固定属性。用哈希和签名验证包本身，才是可靠判断。</p>
      <p><strong>Q2：为什么新手机上某些权限直接消失了？</strong></p>
      <p>常见是 <code>maxSdkVersion</code> 限制、权限按版本拆分（如存储权限在 Android 13 拆成媒体细分权限）、或厂商直接驳回高危权限。</p>
      <p><strong>Q3：哈希和签名都一致，但权限显示还是不同，能放心吗？</strong></p>
      <p>能。哈希一致说明文件字节级相同，签名一致说明没被二次打包。权限显示差异纯粹是系统解释不同。</p>
      <p><strong>Q4：怎么看到包内真正声明了哪些权限？</strong></p>
      <p>用 <code>aapt dump permissions 文件名.apk</code>，输出与设备无关。</p>
      <p><strong>Q5：厂商把权限藏到别处了，去哪找？</strong></p>
      <p>去「设置 → 应用 → 权限管理 → 其他权限 / 特殊权限」，或「权限管理 → 高级」。</p>
      <p><strong>Q6：我能不能让显示的权限完全一致？</strong></p>
      <p>不能强制一致。唯一&quot;统一&quot;的办法是绕过界面直接读 manifest。</p>
      <p><strong>Q7：侧载应用要了无障碍/设备管理权限，要不要给？</strong></p>
      <p>来源不明的一律不给。这类权限等于让应用完全控制设备。</p>
      <p><strong>Q8：哈希和签名怎么快速验？</strong></p>
      <p>哈希用系统自带命令；签名用 <code>apksigner</code> 或可信工具查看证书指纹，与官方值对比。</p>
      <p><strong>Q9：双开/分身里的权限为什么又不一样？</strong></p>
      <p>分身是独立的多用户/工作资料容器，权限状态独立管理，属正常。</p>
      <p><strong>Q10：如果三项验证有两项都过，只有权限怪，要不要卸载？</strong></p>
      <p>若哈希和签名都通过，说明包安全，无需因权限显示差异卸载。</p>

      <h2>小结</h2>
      <p>&quot;同一个 APK 在不同手机上权限不一样&quot;几乎总是被过度恐慌。记住一条主线：<strong>APK 文件是固定的，权限界面是动态翻译的</strong>。判断安全看哈希和签名这两把硬尺子，别用权限列表这种会随环境变化的软指标。</p>
  </>
);

export const zhPosts20261202A = [
  {
    slug: "same-apk-different-permissions-two-phones",
    title: "同一个 APK 在两台手机上权限列表不一样？系统版本、权限分级与厂商策略才是原因",
    description: "同一个 APK 文件在两台手机上装完，权限列表却不一样——一台能看到短信权限，另一台看不到。这几乎不是包被篡改，而是系统按 Android 版本、权限保护级别、targetSdk 与厂商策略动态「翻译」manifest 得出的界面。本文讲清权限显示差异的五个真实原因、如何用哈希和签名验证包本身（唯一可靠方法）、哪些差异才值得警惕，并附 10 条 FAQ。",
    date: "2026-12-02",
    readTime: "10 min read",
    tags: ["APK安全检测", "权限管理", "侧载APK", "签名校验", "安卓兼容"],
    content: ARTICLE,
  },
];

export const zhPosts20261202AList = toList(zhPosts20261202A);
