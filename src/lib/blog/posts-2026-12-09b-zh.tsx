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
      <p># APK 安装前兼容性快速自查清单：5 分钟确认能不能装（2026）</p>
      <p>&quot;应用未安装&quot;&quot;解析包时出现问题&quot;&quot;此应用与您的设备不兼容&quot;——这三种报错里，有相当一部分在<strong>下载之前</strong>就能预判。花 5 分钟按下面清单查一遍，能省掉反复下载、反复失败的折腾。</p>
      <h2>一、清单总览</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">检查项</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">不通过的表现</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">怎么查</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">1. CPU 架构</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">装上了但秒闪退</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump badging"}</code> 看 native-code</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">2. 最低系统版本</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;解析包错误&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">minSdkVersion</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">3. 目标系统版本</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">新系统上功能异常</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">targetSdkVersion</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">4. 屏幕与密度</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">界面错位</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">一般无需管</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">5. 存储空间</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;存储空间不足&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">安装包 ×3</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">6. 签名完整性</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">覆盖安装失败</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">apksigner verify</td></tr></tbody>
      </table></div>
      <h2>二、1. CPU 架构（最常见的隐形坑）</h2>
      <p>Android 手机多为 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a"}</code>，老设备为 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"armeabi-v7a"}</code>，模拟器常为 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86_64"}</code>。带原生库（.so）的应用如果没打包对应架构，装得上但一打开就闪退。</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | grep native-code"}</code></pre>
      <p>输出示例：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"native-code: 'arm64-v8a' 'armeabi-v7a'"}</code></pre>
<ul className="list-disc pl-6 space-y-1"><li>只写了 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86"}</code>/<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86_64"}</code>：真机大概率闪退</li><li>只写了 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a"}</code>：2016 年前的老 32 位机装不了</li><li>没有 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"native-code"}</code> 行：纯 Java/Kotlin，架构无关，放心</li></ul>
      <h2>三、2 &amp; 3. 最低与目标系统版本</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | grep -E 'sdkVersion|targetSdkVersion'"}</code></pre>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"sdkVersion:'24'\ntargetSdkVersion:'34'"}</code></pre>
      <p>minSdk 对照：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"24"}</code>=Android 7.0，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"26"}</code>=8.0，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"28"}</code>=9，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"29"}</code>=10，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"30"}</code>=11，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"31"}</code>=12，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"33"}</code>=13，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"34"}</code>=14，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"35"}</code>=15，<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"36"}</code>=16。</p>
<ul className="list-disc pl-6 space-y-1"><li>你的系统版本 &lt; minSdk → <strong>一定装不上</strong>，报解析错误</li><li>targetSdk 远低于你的系统（比如 28 装在 Android 15 上）→ 能装，但可能因新权限模型出问题</li><li>targetSdk 高于你的系统 → 一般能装，个别新 API 调用会崩</li></ul>
      <p>查本机系统版本：设置 → 关于手机 → Android 版本，或 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb shell getprop ro.build.version.release"}</code>。</p>
      <h2>四、4. 屏幕与密度</h2>
      <p>普通应用基本忽略这一项。只有老游戏、定制行业软件需要留意是否只适配横屏 / 特定分辨率。</p>
      <h2>五、5. 存储空间</h2>
      <p>安装时系统要解压，实际占用通常是 APK 的 2-3 倍。APK 500MB，请留 1.5GB 以上。空间刚够时最容易报&quot;存储空间不足&quot;却显示还有几 G。</p>
      <h2>六、6. 签名完整性（覆盖安装场景）</h2>
      <p>如果你之前装过同包名应用，新版签名必须一致，否则报&quot;应用未安装&quot;：</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apksigner verify --print-certs new.apk\napksigner verify --print-certs old.apk"}</code></pre>
      <p>两次输出的证书 SHA-256 不同 → 必须卸载旧版再装（会丢数据，先备份）。</p>
      <h2>七、不兼容表现对照表</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">现象</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">最可能原因</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">解析包时出现问题</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">minSdk 高于本机 / 包损坏</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">打开即闪退</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">CPU 架构不匹配 / 缺 so</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">应用未安装</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">签名冲突 / 已存在更高版本</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">提示存储不足</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">剩余空间 &lt; 包体 3 倍</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">功能按钮点击无反应</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">targetSdk 过低，权限被新系统拦截</td></tr></tbody>
      </table></div>
      <h2>八、FAQ</h2>
      <p><strong>Q：应用商店怎么知道我的设备能不能装？</strong></p>
      <p>A：商店读你的 CPU 架构和系统版本，筛掉不兼容的版本。侧载时这个筛选要靠你自己做。</p>
      <p><strong>Q：同一个应用有多个 APK 怎么挑？</strong></p>
      <p>A：优先 arm64-v8a + 你系统版本能过的最高 targetSdk。</p>
      <p><strong>Q：装完才发现不兼容怎么办？</strong></p>
      <p>A：卸载后按本清单逐项排查，重点先看 native-code 和 minSdk 两项，它们覆盖了七八成的失败。</p>
      <h2>九、一键自查脚本</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | grep -E 'package:|sdkVersion|targetSdkVersion|native-code'"}</code></pre>
      <p>把输出和你手机的系统版本对一下，5 分钟就能判断&quot;能不能装、装完会不会崩&quot;。装前多花这点时间，比装后折腾一小时划算。</p>
  </>
);

export const zhPosts20261209BList = [
  {
    slug: "apk-preinstall-compatibility-checklist",
    title: "APK 安装前兼容性快速自查清单：5 分钟确认能不能装（2026）",
    description: "装之前就判断 APK 能不能在你的手机上跑，比装完闪退再排查省事得多。本文给出一份 5 分钟自查清单：查 CPU 架构（arm64/armv7/x86）、最低系统版本 minSdk、目标版本 targetSdk、屏幕与权限、签名与存储空间。附 aapt2 命令、常见不兼容表现对照表和 FAQ，覆盖 Android 13/14/15/16。",
    date: "2026-12-09",
    readTime: "9 min read",
    tags: ["APK兼容性","Android安装","CPU架构","minSdk"],
    content: ARTICLE,
  },
];

export const zhPosts20261209BListList = toList(zhPosts20261209BList);
