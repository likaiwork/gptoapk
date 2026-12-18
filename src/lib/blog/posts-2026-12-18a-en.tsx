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
      <p>Earlier posts covered how to list every permission with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump permissions"}</code> and how to spot five classes of dangerous behavior. This post adds a more practical angle: **don't ask whether a dangerous permission exists — ask whether a *combination* exists.**</p>
      <p>A single permission usually has a legitimate justification. A map app needs location. A gallery needs storage. A messenger needs contacts. But when two permissions that should never coexist show up in the same package, that is usually the answer.</p>
      <p>One boundary up front: this is static analysis only — manifest and file structure. No reverse engineering, no bypass operations.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">1. Why combinations, not single points</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code> in a banking app is legitimate. <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INTERNET"}</code> in a flashlight app is not.</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SYSTEM_ALERT_WINDOW"}</code> in a screen recorder is legitimate. Plus an accessibility service it can read and tap anything on screen.</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_CONTACTS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SEND_SMS"}</code> is a mass SMS capability with no visible trigger.</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"REQUEST_INSTALL_PACKAGES"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INTERNET"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"QUERY_ALL_PACKAGES"}</code> is a silent installer with a full app inventory.</li>
      </ul>
      <p>These four patterns show up again and again in real samples. In legitimate apps they almost never appear together.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">2. The four combination table</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">#</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Combination</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Legitimate owner</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Risk</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Evidence to look for</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">1</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INTERNET"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">SMS apps, banks (with native autofill)</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">OTP interception and forwarding</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">SMS permission in a non-SMS app → reject outright</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">2</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SYSTEM_ALERT_WINDOW"}</code> + accessibility service</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Accessibility tools, recorders, keyboards</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">screen reading + synthetic taps</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"accessibilityservice"}</code> with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"exported=true"}</code> or no permission guard</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">3</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_CONTACTS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SEND_SMS"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">messaging apps (per-message confirmation)</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">remote-triggered mass SMS</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">an HTTP endpoint that pushes commands</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">4</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"REQUEST_INSTALL_PACKAGES"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INTERNET"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"QUERY_ALL_PACKAGES"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">app stores, installers</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">silent install, ad-push</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">hardcoded download URL + package enumeration loop</td></tr></tbody>
      </table></div>
      <h2 className="text-2xl font-bold mt-10 mb-4">3. The five-minute script</h2>
      <p>Save as <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"perm-check.sh"}</code>:</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"#!/bin/bash\nAPK=\"$1\"\nAAPT=\"$ANDROID_HOME/build-tools/35.0.0/aapt2\"\n\necho \"== package ==\"\n$AAPT dump badging \"$APK\" | grep -E \"^package:|sdkVersion|targetSdkVersion\"\n\necho \"== permissions ==\"\n$AAPT dump permissions \"$APK\" | grep -E \"uses-permission\" | sed 's/.*name=//' | tr -d \"'\" | sort -u\n\necho \"== exported components ==\"\n$AAPT dump xmltree \"$APK\" --file AndroidManifest.xml | grep -E \"exported|accessibilityservice\" | head -20"}</code></pre>
      <p>Read three outputs: <strong>package and SDK</strong> (confirm it is not an impostor), <strong>permission list</strong> (check against the four patterns above), and <strong>exported components</strong> (every <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"exported=true"}</code> service or receiver widens the attack surface).</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">4. A short case study</h2>
      <p>A &quot;flashlight&quot; app: <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"targetSdkVersion=22"}</code>, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code> + <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INTERNET"}</code>, and an <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"exported=true"}</code> receiver listening for <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SMS_RECEIVED"}</code>.</p>
      <p>Three signals stack: an old targetSdk that predates runtime permissions, an SMS permission with no functional link, and an exported receiver reachable from outside. Conclusion: <strong>do not install</strong>.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">5. The checklist</h2>
      <ol className="list-decimal pl-6 space-y-1">
        <li>Non-SMS / non-bank / non-messenger app requesting SMS or contacts → drop it</li>
        <li>Accessibility service and overlay window both present → scrutinize the stated purpose</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"targetSdkVersion"}</code> below 23 → runtime permission model may not apply</li>
        <li>A surprisingly large number of <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"exported=true"}</code> components → wide surface</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"QUERY_ALL_PACKAGES"}</code> present → needs a stated reason</li>
      </ol>
      <p>&gt; Background reading: <Link href="/en/blog/apk-permission-scan-dangerous-behaviors" className="text-blue-600 dark:text-blue-400 hover:underline">APK permission scanning: five classes of dangerous behavior</Link> and <Link href="/en/blog/apk-permission-check-malware-detection" className="text-blue-600 dark:text-blue-400 hover:underline">APK permission check: five checks before installing</Link>.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">FAQ</h2>
      <p><strong>The permission list on my phone differs from <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump permissions"}</code> — why?</strong> That's normal. The phone UI shows the OS's translation of the manifest for its version and OEM policy. The manifest is the ground truth. See <Link href="/en/blog/same-apk-different-device-permission-list" className="text-blue-600 dark:text-blue-400 hover:underline">why the same APK shows different permissions on two phones</Link>.</p>
      <p><strong>I already installed it. What now?</strong> Check which permissions were granted and whether network traffic looks abnormal, then uninstall. For anything you logged into, change the password.</p>
      <p><strong>Should I always reject SMS permissions?</strong> No. SMS apps and some banks need it — but the right pattern is an in-app autofill prompt, not upload.</p>
  </>
);

export const enPosts20261218A = [
  {
    slug: "apk-dangerous-permission-combinations",
    title: "APK Permission Check, Part 2: Four Dangerous Permission Combinations That Matter More Than Any Single Permission (2026)",
    description: "A single permission rarely tells you anything — a map app needs location, a messenger needs contacts. But two permissions that should never appear in the same package almost always answer the question. This guide covers four high-risk combination patterns, the exact manifest evidence to look for, and a five-minute shell script you can run on any APK.",
    date: "2026-12-18",
    readTime: "12 min read",
    tags: ["Android", "APK", "Security", "Permissions"],
    content: ARTICLE,
  },
];

export const enPosts20261218AList = toList(enPosts20261218A);
