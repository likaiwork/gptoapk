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
      <p>侧载应用出问题时，无论是装不上、权限怪、还是安全检测反复报警，论坛里最常被推荐的解法就一句：「卸载了重装一遍试试」。你照做了，重启，再装，结果问题原样复现——甚至有时候，重装后出现的问题比之前还多。</p>
      <p>这时候大多数人的判断是「这包肯定有问题」，但你忽略了一个前提：<strong>卸载并不等于抹掉一切</strong>。系统在卸载时会清理一部分东西，但签名凭据缓存、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"sharedUserId"}</code> 关联、外部存储目录、厂商安全白名单记录这些属于「应用之外」的状态，很多都不会随之消失。它们会在你重装时继续生效，把「旧应用」的痕迹带进「新安装」里。</p>
      <p>这篇就讲清楚三件事：卸载到底清掉了什么、什么东西会残留、以及残留如何一步步变成你看到的安全隐患，最后给出一套不 root 也能完整清理验证的流程。</p>
      <p>如果你还没确认是不是残留问题，先按 <Link href="/zh/blog/apk-download-safety-full-workflow" className="text-blue-600 dark:text-blue-400 hover:underline">APK 下载安全检测全流程</Link> 走一遍；如果是签名不符导致装不上，见 [APK 签名验证失败修复](/zh/blog/apk-apk-signature-verification-failed-fix)。<Link href="/zh/blog/apk-apk-signature-verification-failed-fix" className="text-blue-600 dark:text-blue-400 hover:underline">APK 签名验证失败修复</Link></p>
      <h2>一、卸载的边界：系统到底删了什么</h2>
      <p>先建立一个准确的心理模型。标准卸载（长按图标 → 卸载，或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb uninstall"}</code>）清掉的是：</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">类别</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">卸载是否清除</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">说明</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">APK 本体</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ 清除</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">安装在 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"/data/app"}</code> 下的文件会删除</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">应用私有数据</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ 清除</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"/data/data/<\u5305\u540d>"}</code> 目录</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">应用私有缓存</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ 清除</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"/data/user/0/<\u5305\u540d>/cache"}</code></td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">权限授予记录</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ 一般清除</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">重装需重新授予</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名凭据（与包名绑定）</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">⚠️ 可能残留</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">见下节，取决于系统与卸载方式</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"sharedUserId"}</code> 关联</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">⚠️ 可能残留</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">多应用共享 UID 时行为复杂</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">外部存储目录</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">❌ 通常保留</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"/sdcard/Android/data/<\u5305\u540d>"}</code> 部分机型保留</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">厂商安全白名单 / 签名登记</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">❌ 保留</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">属于系统级记录</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">系统级「首次安装时间」等审计信息</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">❌ 可能保留</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">部分厂商 ROM</td></tr></tbody></table></div>
      <p>看到这张表你就明白问题所在了：<strong>「卸载干净」是一种错觉</strong>。真正影响「这颗包能不能被信任」的几项，很多都不在卸载的清除范围之内。</p>
      <h2>二、三种最常见的残留，及其如何制造安全隐患</h2>
      <h3>残留一：签名凭据缓存</h3>
      <p>Android 在安装时会记住「这个包名对应哪个签名」。正常情况下卸载后这条记录会清除，但在一些情况下——尤其是**多用户 / 工作资料、系统应用、或者曾经用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb"}</code> 强制覆盖安装过的包**——签名关联可能仍留在系统里。</p>
      <p>后果很直观：你把官方正版卸载，换了一个签名不同的版本（比如别人二次打包的），安装时系统发现「新包签名与原登记不符」，于是拦截。你看到的是「应用未安装」或「签名不一致」，但真实原因是<strong>残留的旧签名记录</strong>在起作用——换成一台干净设备，同样的包可能就装上了。</p>
      <p>这也意味着：<strong>如果检测工具报「签名不符」，你要先确认是不是残留造成的假象，再判断包的真伪</strong>。判断方法见下节。</p>
      <h3>残留二：sharedUserId 与共享 UID 关联</h3>
      <p>一些应用早期使用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"android:sharedUserId"}</code>，让多个应用共享同一个 Linux UID，从而共享数据与权限。这个机制的副作用是：<strong>同 UID 的多个应用一旦有一个残留状态，会影响另一个的安装和权限判断</strong>。</p>
      <p>典型症状是：你卸载了 A 应用，结果同组的 B 应用出现权限异常、或 A 重装时持续报错。这种情况下面板里看不到任何与 UID 相关的提示，但它确实存在，且直接影响权限与安全判定。</p>
      <h3>残留三：外部存储与厂商记录</h3>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"/sdcard/Android/data/<\u5305\u540d>"}</code> 在部分机型上卸载后仍然保留，里面可能有配置、采集日志、甚至是旧的插件文件。重装后新版本读到这些旧数据，轻则行为异常，重则触发安全检测对「异常文件」的告警。</p>
      <p>厂商的安全登记与白名单同样属于系统级记录，不随卸载消失。这就是为什么有些人「怎么重装，安全检测都提示异常」——系统里那条对旧签名的记录一直还在。</p>
      <h2>三、症状对照：是残留问题，还是包本身有问题</h2>
      <p>在动手清理前，先按症状归因，避免白忙一场：</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">症状</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">更可能是残留</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">更可能是包本身问题</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">同一台手机装了卸、卸了装，报错始终一致</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ 多与残留凭据有关</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">❌ 若换设备能装，则怀疑是否残留</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">换一台干净设备就能装上</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ 残留+1</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">❌</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名指纹与官方比对不一致</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">需先排除残留</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ 签名不符就是重新打包信号</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">权限反复被系统收回</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ 常见于 UID / 权限记录残留</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">❌</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">安全检测始终报警，但权限与签名都正常</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ 多半是残留数据或厂商白名单记录</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">❌</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">检测发现命中明确木马家族</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">❌</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ 直接放弃</td></tr></tbody></table></div>
      <p>记住一句话：<strong>「换设备能装」几乎可以确定是残留问题；「换设备报同样明确的木马」才是包本身的问题。</strong></p>
      <h2>四、不 root 的完整清理与验证流程</h2>
      <p>下面这套流程不需要 root，按顺序执行即可。</p>
      <p><strong>第一步：确认当前包的签名指纹。</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apksigner verify --print-certs app.apk"}</code></pre>
      <p>记下证书 SHA-256 指纹。</p>
      <p><strong>第二步：拿到官方签名基准。</strong> 从官方渠道获取同版本 APK，用同样命令算出指纹，与第一步对比。只有这一步能真正区分「残留造成的签名冲突」与「包被重新打包」。</p>
      <p><strong>第三步：彻底卸载并清除关联数据。</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb uninstall com.example.app\nadb shell pm uninstall --user 0 com.example.app"}</code></pre>
      <p>然后手动清理外部存储目录：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell rm -rf /sdcard/Android/data/com.example.app"}</code></pre>
      <p><strong>第四步：重启设备。</strong> 部分签名与 UID 相关的系统缓存需要重启才会完全释放。这一步别省。</p>
      <p><strong>第五步：重新安装并立即复验。</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb install app.apk\nadb shell dumpsys package com.example.app | grep -i signature"}</code></pre>
      <p><strong>第六步：只在签名一致、权限正常时才继续使用。</strong> 如果清理 + 重启后问题依旧，且签名与官方一致，才可能是包本身的兼容性问题，可参考 <Link href="/zh/blog/apk-side-load-crash-on-launch-diagnosis" className="text-blue-600 dark:text-blue-400 hover:underline">侧载 APK 装完闪退排查</Link>。</p>
      <h2>五、什么时候该放弃「重装」这条思路</h2>
      <p>「卸载重装」之所以被当作万能解法，是因为它在<strong>纯粹的数据损坏</strong>类问题上确实有效。但对下面这些问题，重装毫无意义，反而浪费时间：</p>
      <ul className="list-disc pl-6 space-y-1"><li><strong>签名不一致</strong>：重装多少次都不会改变包的签名。</li><li><strong>系统版本 / 架构不兼容</strong>：需要换版本或换设备，重装没用。</li><li><strong>权限被策略限制</strong>：需要改系统设置，与安装行为无关。</li><li><strong>明确的恶意特征</strong>：应该放弃，而不是重装。</li></ul>
      <p>把「卸载重装」放回它合适的位置——它是排除「数据损坏」这一种可能的手段，不是通用解药。</p>
      <h2>FAQ</h2>
      <p><strong>Q1：卸载后在手机设置里看不到这个应用，是不是就干净了？</strong></p>
      <p>不是。设置列表只显示应用状态，不显示签名凭据、外部存储、厂商记录等残留。</p>
      <p>**Q2：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb uninstall"}</code> 和界面卸载有区别吗？**</p>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb uninstall"}</code> 不带 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-k"}</code> 时行为基本等同界面卸载，但更便于明确清空所有用户（<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"--user 0"}</code>）。带 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-k"}</code> 会保留数据，排除问题时要避免。</p>
      <p>**Q3：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"sharedUserId"}</code> 残留怎么确认？**</p>
      <p>查看 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"dumpsys package"}</code> 输出中 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"sharedUserId"}</code> 字段，以及同 UID 的其他应用状态。这是较专业的排查，一般用户只需要知道「它会影响重装判定」。</p>
      <p><strong>Q4：外部存储目录手工删除有风险吗？</strong></p>
      <p>删除的是该应用自己的目录，风险可控。注意不要误删 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Android/data"}</code> 下其他应用的目录。</p>
      <p><strong>Q5：为什么清理后还是报警？</strong></p>
      <p>可能问题不在残留，而在包本身，或者厂商安全记录的缓存没刷新（重启一次再确认）。</p>
      <p><strong>Q6：多用户 / 工作资料会导致残留吗？</strong></p>
      <p>会。应用可能只在某个用户下卸载，其他用户下的安装状态仍然存在。用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"pm list users"}</code> 查看，再按用户分别卸载。</p>
      <p><strong>Q7：签名校验看起来麻烦，有更简单的确认方式吗？</strong></p>
      <p>可以用在线哈希和指纹比对替代，但不要只看文件名和大小。</p>
      <p><strong>Q8：重装后权限变了，是残留导致的吗？</strong></p>
      <p>很可能是。权限记录可能与旧安装关联。先彻底卸载 + 重启，再重新安装验证。</p>
      <p><strong>Q9：能只清残留不清应用吗？</strong></p>
      <p>签名和 UID 层面基本做不到。需要按上面流程走卸载 + 重启。</p>
      <p><strong>Q10：最终建议？</strong></p>
      <p>先用签名指纹区分「残留假象」和「包真有问题」，只有前者才值得重装；后者请直接换来源。</p>
      <h2>小结</h2>
      <p>「卸载重装」在很多人眼里是安全问题的万能解法，但实际它只解决数据损坏这类问题。签名凭据、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"sharedUserId"}</code>、外部存储目录和厂商记录都可能残留，从而在重装后继续制造安全隐患。<strong>先判断残留、再决定重装</strong>——判断的核心不是重装几次，而是签名指纹是否与官方一致。</p>
  </>
);

export const zhPosts20261201B = [
  {
    slug: "apk-uninstall-reinstall-hidden-leftovers-security-risks",
    title: "\u5378\u8f7d\u91cd\u88c5\u8fd8\u662f\u4e0d\u5b89\u5168\uff1f\u65e7\u7b7e\u540d\u51ed\u636e\u3001\u6b8b\u7559\u6570\u636e\u4e0e\u5171\u4eab UID \u624d\u662f\u5b89\u5168\u68c0\u6d4b\u53cd\u590d\u62a5\u8b66\u7684\u771f\u51f6",
    description: "\u5f88\u591a\u4eba\u5728 APK \u51fa\u95ee\u9898\u65f6\u7684\u7b2c\u4e00\u53cd\u5e94\u662f\u300e\u5378\u8f7d\u4e86\u91cd\u88c5\u4e00\u904d\u300f\uff0c\u7ed3\u679c\u53d1\u73b0\u5b89\u5168\u68c0\u6d4b\u4f9d\u65e7\u62a5\u8b66\u3001\u5b89\u88c5\u4f9d\u65e7\u5931\u8d25\u3001\u6743\u9650\u4f9d\u65e7\u5f02\u5e38\u3002\u539f\u56e0\u662f\u5378\u8f7d\u5e94\u7528\u5e76\u4e0d\u7b49\u4e8e\u62b9\u6389\u4e00\u5207\uff1a\u7b7e\u540d\u51ed\u636e\u7f13\u5b58\u3001sharedUserId \u6b8b\u7559\u3001\u5916\u90e8\u5b58\u50a8\u6570\u636e\u3001\u5382\u5546\u767d\u540d\u5355\u8bb0\u5f55\u90fd\u53ef\u80fd\u88ab\u4fdd\u7559\u4e0b\u6765\uff0c\u5e76\u5728\u91cd\u88c5\u65f6\u7ee7\u7eed\u751f\u6548\u3002\u672c\u6587\u8bb2\u6e05\u5378\u8f7d\u5230\u5e95\u6e05\u6389\u4e86\u4ec0\u4e48\u3001\u54ea\u4e9b\u4e1c\u897f\u4f1a\u6b8b\u7559\u3001\u6b8b\u7559\u5982\u4f55\u5236\u9020\u8fde\u9501\u9690\u60a3\uff0c\u5e76\u7ed9\u51fa\u4e0d root \u7684\u5b8c\u6574\u6e05\u7406\u4e0e\u9a8c\u8bc1\u6d41\u7a0b\u3001\u5e38\u89c1\u75c7\u72b6\u5bf9\u7167\u8868\u548c 10 \u6761 FAQ\u3002",
    date: "2026-12-01",
    readTime: "11 min read",
    tags: ["APK\u5b89\u5168\u68c0\u6d4b", "\u5378\u8f7d\u91cd\u88c5", "\u7b7e\u540d\u6b8b\u7559", "sharedUserId", "\u4fa7\u8f7dAPK"],
    content: ARTICLE,
  },
];

export const zhPosts20261201BList = toList(zhPosts20261201B);
