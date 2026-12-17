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
      <p>前两篇讲了兼容性判断的 7 个约束，以及「系统版本够、架构也对却仍然装不上」的原因。这一篇换成实操视角：<strong>不猜原因，直接拿报错原文去查</strong>。</p>
      <p>兼容性问题最大的浪费是&quot;反复试错&quot;。其实安卓在不同环节抛出的错误文案是<strong>有固定字面</strong>的，几乎每个报错都能唯一映射到一两条原因。下面这张决策树，照着一行一行对，两分钟内能定位。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">一、先看报错出现在哪一关</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">阶段</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">典型报错原文</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">指向</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">下载/打开</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;解析包时出现问题&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">文件损坏、下载不完整、后缀被改</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">安装确认</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;应用未安装&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名、versionCode、包名冲突</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">安装确认</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;应用与设备不兼容&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">minSdk、ABI、屏幕密度</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">安装确认</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;软件包似乎无效&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名缺失、ZIP 结构异常</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">安装中</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;INSTALL_FAILED_*&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">权限、空间、系统策略</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">安装后</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;已停止运行&quot; / 闪退</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">native 库、ABI、targetSdk 行为变更</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">安装后</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">黑屏 / 白屏</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">图形、资源、密度适配</td></tr></tbody>
      </table></div>
      <p>先定阶段，再进下面的分支。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">二、分支 A：「应用未安装」</h2>
      <p>这是最高频的一句。三个子分支按可能性排序：</p>
      <p><strong>A1. 同名包冲突（最常见）</strong></p>
      <p>设备上已装同包名但签名不同的版本。安卓不允许覆盖：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"adb shell pm list packages | grep your.package\nadb uninstall your.package        # 会清数据，先备份"}</code></pre>
      <p>判断依据：之前装过同一 App 的&quot;破解版/改版/不同渠道版&quot;，签名不一致，必然报错。</p>
      <p><strong>A2. versionCode 回退</strong></p>
      <p>已装的 versionCode 更高，装低版本会失败。查：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"adb shell dumpsys package your.package | grep -E \"versionCode|versionName\"\n$ANDROID_HOME/build-tools/35.0.0/aapt2 dump badging app.apk | grep -E \"versionCode\""}</code></pre>
      <p><strong>A3. 签名不一致</strong></p>
      <p>用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner verify --print-certs app.apk"}</code> 比对证书 SHA-256。不一致就是 A2 之外的另一个原因，且<strong>不能通过卸载&quot;另一个版本&quot;以外的办法绕过</strong>。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">三、分支 B：「应用与设备不兼容」</h2>
      <p><strong>B1. minSdk 高于系统</strong></p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"$ANDROID_HOME/build-tools/35.0.0/aapt2 dump badging app.apk | grep sdkVersion\nadb shell getprop ro.build.version.sdk"}</code></pre>
      <p>两者比较，前者是硬性下限，低于即拒绝安装。</p>
      <p><strong>B2. ABI 不匹配</strong></p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"adb shell getprop ro.product.cpu.abilist\nunzip -l app.apk | grep \"^.*lib/\""}</code></pre>
      <p>APK 里 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"lib/"}</code> 下只有 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a"}</code>，而设备只支持 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"armeabi-v7a"}</code>（或反之），会报此错误。<strong>空 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"lib/"}</code> 表示纯 Java/Kotlin，无 ABI 限制。</strong></p>
      <p><strong>B3. 屏幕密度 / 分屏资源</strong></p>
      <p>少数包做了严格 density 限制。可用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump badging"}</code> 看 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"densities"}</code> 字段。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">四、分支 C：「软件包似乎无效」与「解析包时出现问题」</h2>
      <p>这两句常被混用，但根因不同：</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>解析包</strong> → 文件本身不是合法 ZIP。检查文件头：</li>
      </ul>
      <p>```bash xxd -l 4 app.apk        # 应为 50 4b 03 04 file app.apk</p>
      <p>``` 常见原因：下载不完整、被改名成 .apk 的其他类型文件、损坏压缩包。</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>软件包似乎无效</strong> → 是合法 ZIP 但缺签名或结构异常。检查：</li>
      </ul>
      <p>```bash unzip -l app.apk | head -20 apksigner verify --verbose app.apk</p>
      <p>``<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{" 缺 "}</code>AndroidManifest.xml<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"、无 "}</code>META-INF`、签名校验失败都会触发。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">五、分支 D：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_*"}</code> 系列</h2>
      <p>用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb install app.apk"}</code> 会给出准确原因码，比手机界面清晰得多：</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">原因码</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">含义</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">处置</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_INSUFFICIENT_STORAGE"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">空间不足</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">清 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"/data"}</code> 空间</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_UPDATE_INCOMPATIBLE"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名冲突</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">卸载旧版</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_VERSION_DOWNGRADE"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">versionCode 回退</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">卸载或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-d"}</code></td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_NO_MATCHING_ABIS"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">ABI 不匹配</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">换 arm64/armv7 包</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_OLDER_SDK"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">minSdk 过高</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">换版本</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_INVALID_APK"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">包结构异常</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">重新获取</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_USER_RESTRICTED"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">系统限制</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">关闭 MIUI/EMUI 的&quot;手机管家&quot;阻止</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_TEST_ONLY"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">测试包</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-t"}</code> 参数</td></tr></tbody>
      </table></div>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb install -r -d app.apk"}</code> 是最省事的诊断命令：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-r"}</code> 覆盖安装、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-d"}</code> 允许降级。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">六、分支 E：装上了，但闪退 / 黑屏</h2>
      <p>这是&quot;能装&quot;与&quot;能跑&quot;的分界线。</p>
      <p><strong>E1. 看崩溃日志</strong></p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"adb logcat -c && adb install app.apk && adb logcat | grep -iE \"FATAL|AndroidRuntime\""}</code></pre>
      <p>关键字：</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"ClassNotFoundException"}</code> / <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"NoClassDefFoundError"}</code> → 缺少依赖或 dex 被拆</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"UnsatisfiedLinkError: dlopen failed"}</code> → native 库 ABI 不匹配（16KB 页对齐也在此列）</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SecurityException"}</code> → targetSdk 提升后权限模型变更</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Resources$NotFoundException"}</code> → 屏幕密度/资源缺失</li>
      </ul>
      <p><strong>E2. 16KB 内存页对齐</strong></p>
      <p>Android 15+ 在特定设备上要求 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".so"}</code> 按 16KB 对齐，老的 native 库会直接 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"dlopen"}</code> 失败。查包内 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"lib/"}</code> 段落：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"unzip -l app.apk | grep \"\\.so$\""}</code></pre>
      <p><strong>E3. targetSdk 行为变更</strong></p>
      <p>包 targetSdk 低，但系统更高时，后台限制、存储权限、通知权限按<strong>新系统规则</strong>走，表现为&quot;能打开但某个功能永远不可用&quot;。类似问题见 <Link href="https://www.gptoapk.com/zh/blog/android-15-16-sideload-limits-zh" className="text-blue-600 dark:text-blue-400 hover:underline">Android 15/16 侧载新限制</Link>。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">七、一条命令走完全流程</h2>
      <p>把上面的判断压缩成一行排查：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | grep -E \"package:|sdkVersion|targetSdkVersion|native-code|densities\" \\\n&& echo \"--- devices ---\" \\\n&& adb shell getprop ro.build.version.sdk \\\n&& adb shell getprop ro.product.cpu.abilist \\\n&& adb install -r app.apk"}</code></pre>
      <p>输出里已经包含了 minSdk、ABI、密度、设备系统版本和真实安装结果，99% 的兼容性问题看这一屏就够。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">八、常见问答</h2>
      <p><strong>问：报&quot;应用未安装&quot;时，直接卸旧版靠谱吗？</strong> 除非确认是同包名同 App 的冲突版本，否则不要卸。先跑 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"pm list packages | grep 包名"}</code> 确认。</p>
      <p><strong>问：为什么手机上装失败，用 adb 装却能成功？</strong> 手机界面会拦&quot;未知来源&quot;、&quot;测试包&quot;、&quot;系统管家&quot;等限制；adb 只报真实原因。遇到莫名的失败，优先用 adb 复现。</p>
      <p><strong>问：ABI 怎么看有没有多余库？</strong> <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"unzip -l app.apk | grep lib/"}</code>。如果一个 ABI 目录里出现不属于该架构的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".so"}</code>，或者只有部分 ABI，基本是打包疏漏。</p>
      <p><strong>问：targetSdk 低但系统高，能装能用，算兼容吗？</strong> 能装、能用，但受新系统策略约束。某些功能（后台、存储、通知）表现异常是预期行为，不是 Bug。</p>
      <p><strong>问：闪退但没日志怎么办？</strong> 用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb logcat"}</code> 在安装后立刻抓；或者先卸旧版清数据再装（脏数据常导致启动即崩），再不行把包放到另一个设备上复现。</p>
  </>
);

export const zhPosts20261217B = [
  {
    slug: "apk-compatibility-check-error-message-decision-tree",
    title: "APK 版本兼容性判断（三）：用\"报错原文\"定位兼容性问题的决策树（2026）",
    description: "前两篇讲了兼容性判断的 7 个约束，以及「系统版本够、架构也对却仍然装不上」的原因。这一篇换成实操视角：不猜原因，直接拿报错原文去查。",
    date: "2026-12-17",
    readTime: "12 min read",
    tags: ["Android", "APK"],
    content: ARTICLE,
  },
];

export const zhPosts20261217BList = toList(zhPosts20261217B);
