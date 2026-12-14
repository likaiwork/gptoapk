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
      <h1>APK 安装提示「解析包出错」怎么办？8 类原因逐个排查（2026）</h1>
      <p>装了无数个 APK，总有几个会弹出「解析程序包时出现问题」或者「解析包出错」。很多人第一反应是手机坏了、安装器出 bug 了，其实绝大多数情况问题出在<strong>安装包本身</strong>，或者它和你的设备/环境不匹配。这条错误信息翻译成系统日志就是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_PARSE_FAILED_*</code>，是一大类错误的统称——所以不能笼统处理，得先分清是哪一类。</p>
      <p>本文按发生频率从高到低列出 8 类原因，每类都给你判断方法和解决办法。看完对着排查，基本能一次定位。</p>
      <h2>一、下载不完整（最常见）</h2>
      <p>包下到一半断了，或者文件传输过程中被截断，Android 在解析 ZIP 结构时发现尾部缺失，直接报解析失败。</p>
      <p><strong>判断方法：</strong>对比文件大小和源站标注的大小；或者用命令行看包完整性。</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# Linux/macOS\nunzip -t app.apk\n# 正常结尾会输出 \"No errors detected in compressed data\""}</code></pre>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# 校验哈希（如果源站给了 SHA-256）\nshasum -a 256 app.apk"}</code></pre>
      <p><strong>解决：</strong> 重新下载。把原来的删干净再下，别让下载器&quot;续传&quot;到一个已经损坏的文件上——这种情况续传只会越描越黑。下载时优先用稳定的源，避开限速严重、经常断流的镜像。</p>
      <h2>二、中文包名 / 文件名导致的乱码</h2>
      <p>这个坑在国内特别常见：某些打包工具生成的 APK 里，资源文件名或 ZIP 条目用了 GBK 编码而不是 UTF-8，系统解析时遇到非法字符就报错。表现是<strong>同一个包，别人能装、你装报解析错</strong>，或者特定机型才出问题。</p>
      <p><strong>判断方法：</strong> 把 APK 传到电脑，用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">unzip -l app.apk</code> 看有没有乱码文件名（一堆问号、方块）。</p>
      <p><strong>解决：</strong> 换一个重新打包的版本。如果是自己打的包，在打包配置里强制 UTF-8 编码资源。这不是设备问题，你换手机也装不上。</p>
      <h2>三、minSdkVersion 高于你的系统版本</h2>
      <p>APK 的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">AndroidManifest.xml</code> 里声明了最低支持的系统版本。如果你的系统比它低，安装时同样可能报解析错误（尤其是老系统装新包）。</p>
      <p><strong>判断方法：</strong> 用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">aapt</code> 或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apkanalyzer</code> 读包的元信息。</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# aapt 在 Android SDK build-tools 里\naapt dump badging app.apk | grep sdkVersion\n# 输出类似: sdkVersion:'24'  —— 表示最低 Android 7.0"}</code></pre>
      <p>对照你的系统版本（设置 → 关于手机）。系统版本低了，只能找适配旧系统的历史版本，硬装是不行的。</p>
      <h2>四、CPU 架构不匹配</h2>
      <p>现在很多应用会出分架构包（arm64-v8a / armeabi-v7a / x86_64）。如果你下的是 x86 包却装在 arm 手机上，或者反过来，有的包会直接解析失败，有的能装上但一启动就闪退。</p>
      <p><strong>判断方法：</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt dump badging app.apk | grep native-code\n# 输出 native-code: 'arm64-v8a' 'armeabi-v7a'"}</code></pre>
      <p><strong>解决：</strong> 下载和你手机架构匹配的包。绝大多数现代手机是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">arm64-v8a</code>。如果你的包只给了 x86，那就是给模拟器/平板用的，装到普通手机上就是错的。</p>
      <h2>五、签名冲突（覆盖安装时）</h2>
      <p>你已经装了同一个应用（哪怕包名相同但来源不同），现在想覆盖安装另一个签名的版本。Android 不允许<strong>不同签名的同包名应用互相覆盖</strong>，会报解析失败或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_UPDATE_INCOMPATIBLE</code>。</p>
      <p><strong>判断方法：</strong> 报错伴随&quot;已存在&quot;或版本冲突。用签名工具对比两个包的签名：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apksigner verify --print-certs app.apk"}</code></pre>
      <p><strong>解决：</strong> 先卸载旧版本再装新版本。注意卸载会清掉应用数据，如果里面有重要东西，先做备份（见下方第七节延伸）。官改版、破解版和官方版签名肯定不同，互相覆盖必然失败。</p>
      <h2>六、扩展名或文件类型不对</h2>
      <p>下载下来其实是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.zip</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.apk.1</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.apk.zip</code>，或者浏览器给改成了 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.bin</code>。系统按扩展名识别，改错就解析不了。</p>
      <p><strong>判断方法：</strong> 看文件名后缀；或者用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">file app.apk</code> 看真实类型，正常应显示 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Zip archive data</code> 或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Android package</code>。</p>
      <p><strong>解决：</strong> 把多余的尾缀删掉，恢复成 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.apk</code>。有些下载器会自动加 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.1</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.crdownload</code> 之类，手动改回来即可。</p>
      <h2>七、存储空间不足或目录权限异常</h2>
      <p>解析过程需要在磁盘上解压临时文件，可用空间不足时会直接解析失败，但错误提示往往含糊。</p>
      <p><strong>判断方法：</strong> 看可用存储是否小于包大小的 2 倍以上。</p>
      <p><strong>解决：</strong> 清理出至少几倍于 APK 大小的空间再装。另外，如果从&quot;文件管理&quot;直接点击安装失败，可以试着把 APK 放到 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">/sdcard/Download</code> 目录再装，避开某些文件管理器的权限限制。</p>
      <h2>八、系统来源限制 / 安装器拦截</h2>
      <p>从 Android 8 开始，「安装未知应用」是一个需要单独授权的权限。如果来源应用没被授权，或者被安全软件、厂商&quot;纯净模式/应用净化&quot;拦截，表现也可能是解析失败或安装被中止。</p>
      <p><strong>解决：</strong> 设置里给对应来源（浏览器/文件管理器）开启&quot;允许安装未知应用&quot;；临时关闭厂商的纯净模式；再试一次。</p>
      <h2>一张速查表</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">症状</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">最可能原因</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">处理</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">别人能装我不能</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">编码 / 架构不匹配</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">换包</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">一直提示解析错</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">下载不完整</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">重下并校验</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">覆盖安装失败</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名冲突</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">先卸载</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">装完闪退</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">架构不对</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">下对的架构</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">老系统装不上</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">minSdk 过高</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">找历史版本</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">文件名怪</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">扩展名错误</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">改回 .apk</td></tr></tbody>
      </table></div>
      <h2>用 adb 精确定位（进阶）</h2>
      <p>如果反复失败又想知道确切原因，用 adb 装一遍能拿到真实错误码：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb install -r app.apk\n# 失败会返回具体原因，例如:\n# Failure [INSTALL_FAILED_INVALID_APK]\n# Failure [INSTALL_FAILED_OLDER_SDK]"}</code></pre>
      <p>对照错误码，上面对应哪一类一目了然。<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_INVALID_APK</code> 多指包损坏，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">OLDER_SDK</code> 是系统太旧，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">UPDATE_INCOMPATIBLE</code> 是签名冲突。</p>
      <h2>小结</h2>
      <p>「解析包出错」是个筐，什么都能往里装。真正的处理逻辑是：<strong>先看包完不完整、再看包和设备匹不匹配、最后看环境有没有拦</strong>。把这三层过一遍，90% 的解析失败都能当场解决。实在搞不定，用 adb 装一次，错误码会直接告诉你答案。</p>
  </>
);

export const zhPosts20261214A = [
  {
    slug: "apk-parse-error-fix",
    title: "APK 安装提示「解析包出错」怎么办？8 类原因逐个排查（2026）",
    description: "安装 APK 时弹出「解析程序包时出现问题」「解析包出错」或 PARSE_FAILED——这不是安装器坏了，而是包本身或环境有问题。本文按从高发到低频列出 8 类真实原因，每类给出判断方法和解决办法，涵盖中文包名乱码、下载残缺、minSdk 过高、签名冲突、扩展名错误、存储空间不足等，附 adb 命令验证，帮你精准定位。",
    date: "2026-12-14",
    readTime: "14 min read",
    tags: ["APK安装", "Android技巧", "解析包出错", "安装失败"],
    content: ARTICLE_A,
  },
];

export const zhPosts20261214AList = toList(zhPosts20261214A);


const ARTICLE_B = (
  <>
      <h1>APK 升级怎么不丢数据？覆盖安装、分区更新与备份还原全攻略（2026）</h1>
      <p>从 GitHub、官网或镜像下载了新版本 APK，准备替换手机上那个旧版——这时候最容易犯的错，就是顺手把旧版<strong>卸载</strong>了再装新版。一旦卸载，应用数据（聊天记录、登录态、本地文件、游戏存档）通常一起灰飞烟灭。</p>
      <p>好消息是：在 Android 上，<strong>正常情况下升级根本不需要卸载</strong>。本文讲清楚覆盖安装为什么能保数据、什么情况下必须卸载、以及万一要卸载前怎么做好三层备份。</p>
      <h2>一、为什么覆盖安装不丢数据</h2>
      <p>Android 给每个应用分配一个独立的沙盒目录（<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">/data/data/&lt;包名&gt;/</code>），里面存着数据库、设置、缓存、登录凭证。<strong>覆盖安装（更新）时，系统只替换了 APK 本体和代码，沙盒数据目录保持不变。</strong> 所以只要用的是&quot;更新&quot;而不是&quot;卸载再装&quot;，数据就是安全的。</p>
      <p>系统区分&quot;更新&quot;和&quot;新装&quot;的依据是<strong>包名（package name）+ 签名</strong>：</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>包名相同、签名相同 → 视为更新，保留数据。</li>
        <li>包名相同、签名不同 → 无法覆盖，报冲突。</li>
        <li>包名不同 → 视为另一个应用，数据互不相干。</li>
      </ul>
      <p>这就是为什么升级的核心原则只有两条：<strong>别卸载、签名要对得上</strong>。</p>
      <h2>二、正确的覆盖安装姿势</h2>
      <h3>方法 A：直接点击安装</h3>
      <p>把新 APK 拷到手机，点击安装。如果系统提示&quot;是否更新现有应用&quot;，点更新即可，数据原样保留。</p>
      <h3>方法 B：adb 覆盖安装（推荐给折腾党）</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# -r 表示替换（保留数据），这是关键参数\nadb install -r new-version.apk\n\n# 想连测试包一起换、且保留数据\nadb install -r -d new-version.apk"}</code></pre>
      <p><strong>注意：</strong> 用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">adb install</code> 时<strong>千万别加 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">-r</code> 以外的卸载类操作</strong>，也别先 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">adb uninstall</code> 再 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">adb install</code>——那等于卸载重装。<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">-r</code> 才是保留数据的那一个参数。</p>
      <h2>三、什么情况下不得不卸载</h2>
      <p>有些场景覆盖安装行不通，只能卸载重装，这时才需要做备份：</p>
      <ol className="list-decimal pl-6 space-y-1">
        <li><strong>签名变了</strong>：官方版换成第三方签名版、或开发者换了签名密钥，覆盖会失败（<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_UPDATE_INCOMPATIBLE</code>）。</li>
        <li><strong>版本降级</strong>：从高版本装回低版本，系统默认拒绝（<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_VERSION_DOWNGRADE</code>）。adb 可以用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">-d</code> 强制降级并保数据，但普通点装不行。</li>
        <li><strong>包名不同</strong>：那本质是另一个应用，谈不上&quot;升级&quot;。</li>
        <li><strong>彻底损坏</strong>：旧版本本身坏了，只能清空重来。</li>
      </ol>
      <p>遇到签名冲突要卸载时，务必先做下面第四节的备份。</p>
      <h2>四、三层备份，卸之前先上保险</h2>
      <h3>第一层：应用自带的云同步</h3>
      <p>聊天类（微信/Telegram）、笔记类、部分游戏都自带云端备份。升级前先在应用设置里手动触发一次同步/备份，这是最省事的保险。</p>
      <h3>第二层：adb 本地备份（不需要 root）</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# 备份指定应用的数据（会弹出手机上的确认框，需手动点\"备份\"）\nadb backup -f app-backup.ab -apk com.example.app\n\n# 恢复时\nadb restore app-backup.ab"}</code></pre>
      <p>注意：从 Android 12 起，很多应用默认禁用了 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">allowBackup</code>，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">adb backup</code> 可能拿到空包。所以这一层只对部分应用有效，别把它当唯一指望。</p>
      <h3>第三层：文件级导出（重要数据）</h3>
      <p>对关键数据，直接导出文件最稳：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# 有 root 或 debuggable 应用时，可直接拉取数据目录\nadb shell run-as com.example.app tar -cf /sdcard/app-data.tar .\nadb pull /sdcard/app-data.tar"}</code></pre>
      <p>对普通用户，更现实的是：在应用内把数据&quot;导出为文件&quot;（很多笔记、记账、阅读类应用都有导出功能），存到网盘或电脑。这一层不依赖系统，最通用。</p>
      <h2>五、降级与&quot;保数据&quot;的特殊情况</h2>
      <p>想装回旧版本又不想丢数据，用 adb 强制降级：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb install -r -d old-version.apk"}</code></pre>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">-d</code> 允许降级，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">-r</code> 保留数据。但要提醒：<strong>降级不保证数据兼容</strong>。新版本可能升级了数据库结构，旧版本读到新格式可能崩溃或清空。降级前务必把数据目录整个拷出来，出问题还能还原。</p>
      <h2>六、升级前后检查清单</h2>
      <p>升级这种操作，养成习惯就不容易翻车：</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>[ ] 确认新包<strong>包名与旧版一致</strong>（<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">aapt dump badging</code> 看 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">package: name=</code>）</li>
        <li>[ ] 确认新包<strong>签名与旧版一致</strong>（<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner verify --print-certs</code> 对比）</li>
        <li>[ ] 记录旧版本号，方便出问题时回滚</li>
        <li>[ ] 关键应用先手动做一次云同步/导出</li>
        <li>[ ] 用覆盖安装，<strong>不要先卸载</strong></li>
        <li>[ ] 升级后打开应用，验证登录态和数据还在</li>
      </ul>
      <h2>七、常见误区</h2>
      <p><strong>&quot;应用商店更新不会丢数据，手动装 APK 会丢&quot;</strong> —— 错。只要包名和签名一致，手动覆盖安装和商店更新对数据的处理完全一样。</p>
      <p><strong>&quot;卸载了再装更干净&quot;</strong> —— 干净是真的，但数据也没了。除非你确实想重置，否则别这么做。</p>
      <p><strong>&quot;备份了 .ab 文件就万无一失&quot;</strong> —— 不一定。Android 12+ 大量应用禁用了 adb backup，且恢复时版本要匹配。重要数据还是靠应用内导出或云同步更靠谱。</p>
      <h2>小结</h2>
      <p>升级 APK 保数据的核心就一句话：<strong>用覆盖安装，别卸载，签名要对得上</strong>。日常场景点一下就完事；真遇到签名冲突必须卸载时，按&quot;云同步 → adb 备份 → 文件导出&quot;三层保险先备好，再动手。养成升级前看一眼包名和签名的习惯，能省掉绝大多数&quot;数据没了&quot;的悲剧。</p>
  </>
);

export const zhPosts20261214B = [
  {
    slug: "apk-update-keep-data",
    title: "APK 升级怎么不丢数据？覆盖安装、分区更新与备份还原全攻略（2026）",
    description: "换新版 APK 时最怕数据清零、聊天记录丢失、登录态失效。其实只要理解 Android 的覆盖安装规则，绝大多数应用升级都不会丢数据。本文讲清覆盖安装的正确姿势、什么情况下必须卸载重装、签名一致性的重要性，并给出 adb 备份、本地备份、云端同步三层保险的实操方法。",
    date: "2026-12-14",
    readTime: "14 min read",
    tags: ["APK升级", "Android技巧", "数据备份", "覆盖安装"],
    content: ARTICLE_B,
  },
];

export const zhPosts20261214BList = toList(zhPosts20261214B);
