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
      <p>前几篇我们讲过怎么用 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump permissions"}</code> 把权限列出来、怎么识别 5 类危险行为。这一篇补一个更实用的视角：<strong>不要只看有没有某个危险权限，而要看「组合」</strong>。</p>
      <p>原因：单一权限往往有正当理由——地图要位置、相册要存储、聊天要通讯录。但<strong>两种本不该同时出现的权限凑在一个包里</strong>，几乎就是答案。本文给你 4 组高频危险组合、对应的判定依据和 5 分钟自查脚本。</p>
      <p>&gt; 先说明边界：本文只做静态分析（看 Manifest 和文件结构），不做任何逆向绕过、不推广破解包。判定结论以你自己导出的 manifest 为准。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">一、为什么要看组合，不看单点</h2>
      <p>单个 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code>（读短信）在短信类 App 里完全正常；单个 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SYSTEM_ALERT_WINDOW"}</code>（悬浮窗）在录屏、输入法类 App 里也正常。</p>
      <p>但：</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INTERNET"}</code>（读短信 + 拦截 + 联网）＝ 短信验证码被自动转发给服务器</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SYSTEM_ALERT_WINDOW"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"BIND_ACCESSIBILITY_SERVICE"}</code>（悬浮窗 + 无障碍）＝ 可读取屏幕上任何内容并模拟点击</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_CONTACTS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SEND_SMS"}</code>（读通讯录 + 发短信）＝ 可被远程控制向联系人群发</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"REQUEST_INSTALL_PACKAGES"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INTERNET"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"QUERY_ALL_PACKAGES"}</code>（装包 + 联网 + 全量包名）＝ 静默下载并安装推广/恶意包</li>
      </ul>
      <p>这 4 组是我见过的真实案例里反复出现的。<strong>在正常应用里，它们几乎不会同时出现。</strong></p>
      <h2 className="text-2xl font-bold mt-10 mb-4">二、4 组危险组合与判定依据</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">#</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">组合</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">正常场景下的归属</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">风险</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">判定依据</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">1</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INTERNET"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">短信类、银行类（且必须经统一推送或原生面板）</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">验证码被劫取转发</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">非短信类应用却申请短信权限 → 直接拒绝</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">2</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SYSTEM_ALERT_WINDOW"}</code> + 无障碍服务</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">无障碍工具、录屏、输入法</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">屏幕读取 + 自动点击</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">看 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"AccessibilityService"}</code> 的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"android:permission"}</code> 是否声明</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">3</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_CONTACTS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SEND_SMS"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">通讯类（需用户逐条确认）</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">被远程群发</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">看是否有远程下发指令的 HTTP 端点</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">4</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"REQUEST_INSTALL_PACKAGES"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INTERNET"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"QUERY_ALL_PACKAGES"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">应用商店、安装器</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">静默装包、刷推广</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">看 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"package"}</code> 遍历逻辑和下载 URL 是否硬编码</td></tr></tbody>
      </table></div>
      <h2 className="text-2xl font-bold mt-10 mb-4">三、5 分钟自查脚本</h2>
      <p>把下面这段保存成 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"perm-check.sh"}</code>，传入 APK 路径即可：</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"#!/bin/bash\nAPK=\"$1\"\nAAPT=\"$ANDROID_HOME/build-tools/35.0.0/aapt2\"\n\necho \"== package ==\"\n$AAPT dump badging \"$APK\" | grep -E \"^package:|sdkVersion|targetSdkVersion\"\n\necho \"== permissions ==\"\n$AAPT dump permissions \"$APK\" | grep -E \"uses-permission\" | sed 's/.*name=//' | tr -d \"'\" | sort -u\n\necho \"== dangerous combos ==\"\nPERMS=$($AAPT dump permissions \"$APK\" | grep -cE \"READ_SMS|RECEIVE_SMS|SYSTEM_ALERT_WINDOW|BIND_ACCESSIBILITY_SERVICE|READ_CONTACTS|SEND_SMS|REQUEST_INSTALL_PACKAGES|QUERY_ALL_PACKAGES\")\necho \"高危权限命中数: $PERMS\"\n$AAPT dump xmltree \"$APK\" --file AndroidManifest.xml | grep -E \"service|accessibilityservice|exported\" | head -20"}</code></pre>
      <p>重点看三个输出：<strong>包名与 SDK</strong>（确认不是假冒）、<strong>权限清单</strong>（对照上面 4 组）、<strong>导出组件</strong>（<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"exported=true"}</code> 的服务/接收器越多，暴露面越大）。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">四、一个真实案例拆解</h2>
      <p>某个&quot;手电筒&quot;类 App：<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"targetSdkVersion=22"}</code>、申请了 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INTERNET"}</code>、<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"AndroidManifest"}</code> 里还有一个 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"exported=true"}</code> 的 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"BroadcastReceiver"}</code> 监听 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SMS_RECEIVED"}</code>。</p>
      <p>三个信号叠加，可以判定为非正常手电筒：低 targetSdk 绕过运行时权限、短信权限与功能无关、导出接收器可被外部触发。<strong>结论：不装。</strong></p>
      <h2 className="text-2xl font-bold mt-10 mb-4">五、自查清单</h2>
      <ol className="list-decimal pl-6 space-y-1">
        <li>非短信/银行/通讯类，出现短信或通讯录权限 → 直接放弃</li>
        <li>无障碍服务 + 悬浮窗同时存在 → 谨慎，看是否有明确的无障碍用途说明</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"targetSdkVersion"}</code> 低于 23（Android 6.0）→ 运行时权限可能失效，老架构，风险高</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"exported=true"}</code> 的组件数量异常 → 暴露面大</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"QUERY_ALL_PACKAGES"}</code> 出现 → 需要说明为什么遍历全部应用</li>
      </ol>
      <p>&gt; 想先看基础版？见 <Link href="/zh/blog/apk-permission-scan-dangerous-behaviors" className="text-blue-600 dark:text-blue-400 hover:underline">APK 权限扫描实战：从 AndroidManifest 识别 5 类危险行为</Link> 和 <Link href="/zh/blog/apk-permission-check-malware-detection" className="text-blue-600 dark:text-blue-400 hover:underline">APK 权限检查与恶意检测：安装前必做的 5 步自查</Link>。</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">FAQ</h2>
      <p><strong>Q：aapt2 拿到的权限和手机上显示的不一样？</strong> A：正常的。手机上看到的是系统按版本、厂商策略「翻译」后的权限列表，APK 里的是原始声明。以 <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump permissions"}</code> 的输出为准。详见 <Link href="/zh/blog/same-apk-different-device-permission-list" className="text-blue-600 dark:text-blue-400 hover:underline">同一个 APK 在两台手机上权限列表不一样</Link>。</p>
      <p><strong>Q：我已经装了，还能补救吗？</strong> A：先看权限是否被授予过、网络流量是否异常；再卸载重装。已经运行过的应用无法保证「无痕」，重要账号建议改密码。</p>
      <p><strong>Q：所有的短信权限都要拒绝吗？</strong> A：不是。短信类 App、部分银行 App 有合理需求，但要看是否有「自动填写验证码」的原生面板，而不是把短信内容上传。非此类应用一律拒绝。</p>
  </>
);

export const zhPosts20261218A = [
  {
    slug: "apk-permission-dangerous-combinations",
    title: "APK 权限检查进阶：4 种「权限组合」比单个权限更危险（2026 速查表）",
    description: "前几篇我们讲过怎么用 aapt2 dump permissions 把权限列出来、怎么识别 5 类危险行为。这一篇补一个更实用的视角：不要只看有没有某个危险权限，而要看「组合」。",
    date: "2026-12-18",
    readTime: "12 min read",
    tags: ["Android", "APK"],
    content: ARTICLE,
  },
];

export const zhPosts20261218AList = toList(zhPosts20261218A);
