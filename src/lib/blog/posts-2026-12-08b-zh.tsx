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
      <p># 安卓 APK 兼容性检查：装之前怎么确认这个包能在你手机上跑（2026）</p>
      <p>&quot;应用未安装&quot;&quot;解析软件包时出现问题&quot;&quot;已安装但一打开就闪退&quot;——这三类报错里，很大一部分不是包坏了，而是<strong>不兼容</strong>。APK 是一个包含多种硬件架构、多个版本目标的打包结果，下错架构、版本要求过高、或者下到 Split APK 的其中一片，都会在安装或启动阶段失败。</p>
      <p>本文给出六个维度的兼容性检查清单，每个维度都能用一条命令验证。全部用 Android SDK Build-Tools 的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2"}</code> 与 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb"}</code>，部分场景用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apkanalyzer"}</code>。</p>
      <h2>一、先搞清楚&quot;兼容&quot;包含哪六件事</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">维度</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">检查字段</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">不匹配的后果</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">1. CPU 架构</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"native-code"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">装上但启动即崩，或根本装不上</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">2. 最低系统版本</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"sdkVersion"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;解析软件包出现问题&quot;</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">3. 目标系统版本</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"targetSdkVersion"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">装上但运行异常、通知失效</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">4. 屏幕密度</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"densities"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">图标/布局错乱，一般不致命</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">5. 分包结构</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"split"}</code> 字段</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">只装了部分资源，报缺 split 错误</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">6. 签名与来源限制</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名、安装来源授权</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;未安装&quot;、被系统拦截</td></tr></tbody>
      </table></div>
      <h2>二、先查你的手机：架构、系统版本、密度</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell getprop ro.product.cpu.abilist\n# 例：arm64-v8a,armeabi-v7a,armeabi  ← 64 位优先，兼容 32 位\n\nadb shell getprop ro.build.version.sdk\n# 例：34  （Android 14）\n\nadb shell getprop ro.build.version.release\n# 例：14\n\nadb shell wm density\n# 例：Physical density: 480\n\nadb shell wm size"}</code></pre>
      <p>没有 adb 时，用开发者选项里的&quot;关于手机&quot;看 Android 版本，用 AIDA64 / DevCheck 这类工具看 ABI。</p>
      <p>关键点：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"abilist"}</code> 的<strong>第一项</strong>是系统首选架构。2019 年后的中高端机几乎都是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a"}</code> 开头；部分入门机、平板、模拟器是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86_64"}</code> 或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"armeabi-v7a"}</code>。</p>
      <h2>三、维度 1：CPU 架构（ABI）</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | grep -i \"native-code\"\n# native-code: 'arm64-v8a' 'armeabi-v7a'"}</code></pre>
      <p>对照表：</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">手机 abilist</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">需要的 native-code</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">说明</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a, armeabi-v7a"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a"}</code> 或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"armeabi-v7a"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">最常见，两者都能用</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"armeabi-v7a, armeabi"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">必须含 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"armeabi-v7a"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">老 32 位机，纯 64 位包装不上</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86_64"}</code>（模拟器/部分平板）</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">必须有 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86_64"}</code>（<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86"}</code> 在 64 位系统上常无法运行）</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Play 版通常含 x86</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">无 native-code 输出</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">纯 Java/Kotlin 应用</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">任何架构都能跑</td></tr></tbody>
      </table></div>
      <p>判断口诀：<strong>包的 native-code 列表 ∩ 手机的 abilist ≠ 空集</strong>。没有交集就是装不上，不用重试。</p>
      <p>注意 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump badging"}</code> 对某些包输出为空但 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"lib/"}</code> 下确有 so 文件，用这条更保险：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"unzip -l app.apk | grep -E \"lib/[^/]+/\" | awk -F'/' '{print $2}' | sort -u\n# arm64-v8a\n# armeabi-v7a"}</code></pre>
      <h2>四、维度 2 与 3：系统版本</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | grep -E \"^(sdkVersion|targetSdkVersion)\"\n# sdkVersion:'24'\n# targetSdkVersion:'35'"}</code></pre>
      <ul className="list-disc pl-6 space-y-1"><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"sdkVersion"}</code>（即 minSdk）：<strong>必须 ≤ 你的 Android API 等级</strong>。minSdk 26 的包装在 Android 7（API 24）上会报&quot;解析软件包出现问题&quot;。</li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"targetSdkVersion"}</code>：不影响能否安装，但影响运行时行为。targetSdk 过低（&lt;23）在新系统上常遇到权限被拒（尤其是存储、通知），targetSdk 过高（高于系统）极少见但同样有风险。</li></ul>
      <p>版本号对照：</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Android</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">API</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Android</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">API</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">7.0</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">24</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">13</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">33</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">8.0</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">26</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">14</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">34</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">9</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">28</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">15</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">35</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">10</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">29</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">16</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">36</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">11</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">30</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"></td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">12</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">31</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"></td></tr></tbody>
      </table></div>
      <h2>五、维度 4：屏幕密度</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | grep -i \"densities\"\n# densities: '160' '240' '320' '480' '640'"}</code></pre>
      <p>一般不会导致安装失败，但如果包只带 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"xxhdpi"}</code> 而设备是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"lowdpi"}</code> 的老设备，个别应用会出现资源缺失崩溃。密度不匹配优先从视觉问题排查，而不是安装问题。</p>
      <h2>六、维度 5：Split APK 与 ABI split（最常被忽略）</h2>
      <p>Play 分发的应用经常拆成多个包：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"base.apk"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"config.arm64_v8a.apk"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"config.zh.apk"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"config.xxhdpi.apk"}</code>。你只下到 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"base.apk"}</code> 时会出现：</p>
      <ul className="list-disc pl-6 space-y-1"><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_MISSING_SPLIT"}</code></li><li>装上后闪退，日志里有 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Resources$NotFoundException"}</code></li><li>图标显示但一打开就退出</li></ul>
      <p>检查方法：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging base.apk | grep -E \"^(package|split)\"\n# package: name='com.foo.bar' ... split=''      ← 不带 split 名称说明不是分片"}</code></pre>
      <p>安装分片必须用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"install-multiple"}</code>：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb install-multiple base.apk config.arm64_v8a.apk config.zh.apk config.xxhdpi.apk"}</code></pre>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".apks"}</code> / <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".xapk"}</code> / <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".apkm"}</code> 是这些分片的打包封装，需要专用安装器或先解压再 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"install-multiple"}</code>。</p>
      <h2>七、维度 6：签名与安装来源</h2>
      <p>即使前五维都通过，也可能卡在系统策略：</p>
      <ol className="list-decimal pl-6 space-y-1"><li><strong>签名冲突</strong>：设备上已有同包名但签名不同的版本 → <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_UPDATE_INCOMPATIBLE"}</code>。先卸载旧的（注意会丢数据）。</li><li><strong>降级安装</strong>：versionCode 低于已装版本 → <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_VERSION_DOWNGRADE"}</code>。需要 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb install -r -d"}</code>。</li><li><strong>未知来源授权</strong>：Android 8+ 需要为&quot;来源应用&quot;单独授予安装未知应用权限。</li><li><strong>Play Protect 拦截</strong>：见站内 <Link href="/zh/blog/google-play-protect-blocking-apk-explained" className="text-blue-600 dark:text-blue-400 hover:underline">Google Play Protect 详解</Link>。</li><li><strong>企业设备策略</strong>：设备管理器或 MDM 阻止侧载。</li></ol>
      <h2>八、一条命令生成兼容性报告</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"#!/usr/bin/env bash\nAPK=\"$1\"\necho \"== badging ==\"\naapt2 dump badging \"$APK\" | grep -E \"^(package|sdkVersion|targetSdkVersion|native-code|densities|application-label)\"\necho \"== size/layout ==\"\nunzip -l \"$APK\" | grep -E \"lib/[^/]+/\" | awk -F'/' '{print \"abi:\", $2}' | sort -u\necho \"== signature ==\"\napksigner verify --print-certs \"$APK\" | head -3\necho \"== device ==\"\nadb shell getprop ro.product.cpu.abilist\nadb shell getprop ro.build.version.sdk"}</code></pre>
      <p>输出贴在一起，五个维度一眼看完。</p>
      <h2>九、常见报错 → 病因对照</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">报错</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">大概率病因</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">处理</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">解析软件包出现问题</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">minSdk 过高 / 包损坏 / 架构不匹配</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">查 sdkVersion、重新下载、查 abi</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">应用未安装</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名冲突 / 降级 / 存储不足</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">卸载旧版、加 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-d"}</code>、清理空间</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_INVALID_APK"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">文件不完整或非 ZIP</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">重新下载并校验哈希</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_MISSING_SPLIT"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">缺分片</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"install-multiple"}</code> 全部分片</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_NO_MATCHING_ABIS"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">架构不匹配</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">下载对应 ABI 版本</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">装上闪退</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">targetSdk 行为变化 / 缺 so / 缺资源</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">抓 logcat 看首个 FATAL</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">提示&quot;与不兼容的应用冲突&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">同包名不同签名的另一版本存在</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">卸载冲突版本</td></tr></tbody>
      </table></div>
      <p>抓闪退日志：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb logcat -d | grep -A 20 \"FATAL EXCEPTION\""}</code></pre>
      <p>看 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"java.lang.UnsatisfiedLinkError"}</code>（缺 so）还是 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Resources$NotFoundException"}</code>（缺资源），定性很快。</p>
      <h2>FAQ</h2>
      <p><strong>Q：怎么知道我手机是 32 位还是 64 位？</strong></p>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb shell getprop ro.product.cpu.abilist"}</code>。或者开发者选项里看。注意很多 64 位系统地 abilist 同时含 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"armeabi-v7a"}</code>，能跑 32 位应用，但反过来不行。</p>
      <p><strong>Q：同一个应用，为什么华为、小米、三星的包大小不同？</strong></p>
      <p>渠道号、预装 SDK、分发形态（完整包 vs Split）不同，内容和签名主体通常一致，但校验哈希会不同，这是正常的。</p>
      <p><strong>Q：minSdk 满足，为什么还是装不上？</strong></p>
      <p>优先考虑三点：架构没交集、缺分片、签名冲突。这三者都不在 badging 的前几行里明显呈现，要按本文第三、六、七节排查。</p>
      <p><strong>Q：x86_64 平板能装 arm64 的包吗？</strong></p>
      <p>一般不能，除非系统带 ARM 翻译层（部分 Intel 平板的 Windows Subsystem 或特定 Android x86 发行版）。不要指望。</p>
      <p><strong>Q：apkanalyzer 和 aapt2 用哪个？</strong></p>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apkanalyzer manifest min-sdk"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apkanalyzer files list"}</code> 更语义化，适合脚本；<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2"}</code> 兼容性最好。两者结论应当一致。</p>
      <h2>延伸阅读</h2>
      <ul className="list-disc pl-6 space-y-1"><li><Link href="/zh/blog/apk-download-security-check-methods" className="text-blue-600 dark:text-blue-400 hover:underline">APK 下载安全检测方法</Link></li><li><Link href="/zh/blog/apk-parse-error-fix" className="text-blue-600 dark:text-blue-400 hover:underline">APK 解析错误（Parse error）完整修复</Link></li><li><Link href="/zh/blog/how-to-install-apk-on-any-android-phone" className="text-blue-600 dark:text-blue-400 hover:underline">如何在任何安卓手机安装 APK</Link></li><li><Link href="/zh/blog/aab-to-apk-converter-guide" className="text-blue-600 dark:text-blue-400 hover:underline">AAB 转 APK 完整指南</Link></li></ul>
  </>
);

export const zhPosts20261208BList = [
  {
    slug: "apk-android-compatibility-check",
    title: "安卓 APK 兼容性检查：装之前怎么确认这个包能在你手机上跑（2026）",
    description: "下载了 APK 却提示\\\"应用未安装\\\"\\\"解析软件包出现问题\\\"或装上后闪退？多数是兼容性问题。本文教你从架构（arm64-v8a / armeabi-v7a / x86_64）、minSdk / targetSdk、屏幕密度、Split APK 与 ABI split、签名与安装来源限制六个维度做兼容性检查，附 aapt2、apkanalyzer、adb 可执行命令与完整对照表、常见报错排查与 FAQ。",
    date: "2026-12-08",
    readTime: "13 min read",
    tags: ["APK兼容性","ABI架构","minSdk","安装失败","Android"],
    content: ARTICLE,
  },
];

export const zhPosts20261208BListList = toList(zhPosts20261208BList);
