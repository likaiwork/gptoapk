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
      <p>Part one listed the seven constraints. Part two explained why a correct OS version and ABI still fail. This post flips it to the practical view: <strong>don't guess the cause — read the error text.</strong> Android raises a small set of fixed strings at each stage, and almost every one maps to one or two root causes. Work through the tree below and you'll usually locate the problem in two minutes.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">1. First, identify the stage the error happened at</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Stage</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Typical error text</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Points to</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Download / open</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;There was a problem parsing the package&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">corrupt file, incomplete download, renamed extension</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Install confirm</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;App not installed&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">signature, versionCode, package conflict</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Install confirm</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;App isn't compatible with this device&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">minSdk, ABI, screen density</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Install confirm</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;Package appears to be invalid&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">missing signature, broken ZIP structure</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">During install</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_*"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">permissions, storage, system policy</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">After install</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;has stopped&quot; / crash</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">native libs, ABI, targetSdk behavior change</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">After install</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">black or white screen</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">graphics, resources, density</td></tr></tbody>
      </table></div>
      <p>Fix the stage first, then take the matching branch.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">2. Branch A: &quot;App not installed&quot;</h2>
      <p>The most common message by far. Three sub-branches, in likelihood order.</p>
      <p><strong>A1 — same-package conflict (most frequent)</strong></p>
      <p>The device already has a build with the same package name and a *different* signature. Android will not overwrite:</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"adb shell pm list packages | grep your.package\nadb uninstall your.package        # wipes data — back it up first"}</code></pre>
      <p>Tell-tale sign: you previously installed a modified/cracked/different-channel build of the same app.</p>
      <p><strong>A2 — versionCode downgrade</strong></p>
      <p>An installed build has a higher versionCode, so installing a lower one fails:</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"adb shell dumpsys package your.package | grep -E \"versionCode|versionName\"\n$ANDROID_HOME/build-tools/35.0.0/aapt2 dump badging app.apk | grep -E \"versionCode\""}</code></pre>
      <p><strong>A3 — signature mismatch</strong></p>
      <p>Compare the certificate SHA-256 with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner verify --print-certs app.apk"}</code>. A mismatch is a distinct cause and cannot be worked around except by removing the conflicting build.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">3. Branch B: &quot;App isn't compatible with this device&quot;</h2>
      <p><strong>B1 — minSdk above the device level</strong></p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"$ANDROID_HOME/build-tools/35.0.0/aapt2 dump badging app.apk | grep sdkVersion\nadb shell getprop ro.build.version.sdk"}</code></pre>
      <p>minSdk is a hard floor. Below it, installation is refused.</p>
      <p><strong>B2 — ABI mismatch</strong></p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"adb shell getprop ro.product.cpu.abilist\nunzip -l app.apk | grep \"^.*lib/\""}</code></pre>
      <p>If <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"lib/"}</code> contains only <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a"}</code> and the device is <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"armeabi-v7a"}</code> (or vice versa), you get this error. <strong>An empty <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"lib/"}</code> means pure Java/Kotlin — no ABI constraint at all.</strong></p>
      <p><strong>B3 — density / screen-shape resources</strong></p>
      <p>A few packages restrict densities strictly; <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump badging"}</code> shows them in the <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"densities"}</code> field.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">4. Branch C: parse errors vs &quot;package appears to be invalid&quot;</h2>
      <p>These two are often conflated but have different roots.</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Parse error</strong> → the file is not a valid ZIP:</li>
      </ul>
      <p>```bash xxd -l 4 app.apk        # must be 50 4b 03 04 file app.apk</p>
      <p>``<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{" Common causes: truncated download, a non-APK file renamed to "}</code>.apk`, a broken archive.</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><strong>Package appears to be invalid</strong> → a valid ZIP but missing signature or malformed structure:</li>
      </ul>
      <p>```bash unzip -l app.apk | head -20 apksigner verify --verbose app.apk</p>
      <p>``<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{" Missing "}</code>AndroidManifest.xml<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{", no "}</code>META-INF`, or a failed signature verification triggers this.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">5. Branch D: the <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_*"}</code> codes</h2>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb install app.apk"}</code> gives the precise reason code — far clearer than the phone UI.</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Code</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Meaning</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Action</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_INSUFFICIENT_STORAGE"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Not enough space</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Free up <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"/data"}</code></td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_UPDATE_INCOMPATIBLE"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Signature conflict</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Uninstall the old build</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_VERSION_DOWNGRADE"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">versionCode too low</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Uninstall, or pass <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-d"}</code></td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_NO_MATCHING_ABIS"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">ABI unsupported</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Get the arm64/armv7 build</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_OLDER_SDK"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">minSdk too high</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Get an older build</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_INVALID_APK"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Malformed package</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Re-acquire the file</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_USER_RESTRICTED"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">System policy block</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Disable OEM &quot;security manager&quot; interception</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"INSTALL_FAILED_TEST_ONLY"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Test-only build</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Pass <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-t"}</code></td></tr></tbody>
      </table></div>
      <p>The single most useful diagnostic:</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"adb install -r -d app.apk"}</code></pre>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-r"}</code> reinstalls over an existing copy, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-d"}</code> permits a version downgrade.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">6. Branch E: installs, but crashes or shows a black screen</h2>
      <p>This is the border between &quot;installs&quot; and &quot;behaves&quot;.</p>
      <p><strong>E1 — read the crash log</strong></p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"adb logcat -c && adb install app.apk && adb logcat | grep -iE \"FATAL|AndroidRuntime\""}</code></pre>
      <p>Signatures to filter on:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"ClassNotFoundException"}</code> / <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"NoClassDefFoundError"}</code> → missing dependency or stripped dex</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"UnsatisfiedLinkError: dlopen failed"}</code> → native library ABI mismatch (16 KB page alignment lands here too)</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SecurityException"}</code> → permission model change from a higher targetSdk</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Resources$NotFoundException"}</code> → missing density- or shape-specific resource</li>
      </ul>
      <p><strong>E2 — 16 KB page alignment</strong></p>
      <p>Android 15+ on certain hardware requires <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".so"}</code> files aligned to 16 KB; older native libraries fail to <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"dlopen"}</code>. Check what's in the package:</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"unzip -l app.apk | grep \"\\.so$\""}</code></pre>
      <p><strong>E3 — targetSdk behavior changes</strong></p>
      <p>A low targetSdk installed on a newer system still follows the *new* system rules for background limits, storage, and notifications. Symptom: it opens, but one feature never works. Related reading: <Link href="https://www.gptoapk.com/en/blog/android-15-16-sideload-limits" className="text-blue-600 dark:text-blue-400 hover:underline">Android 15/16 sideload limits</Link>.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">7. One command for the whole flow</h2>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | grep -E \"package:|sdkVersion|targetSdkVersion|native-code|densities\" \\\n&& echo \"--- device ---\" \\\n&& adb shell getprop ro.build.version.sdk \\\n&& adb shell getprop ro.product.cpu.abilist \\\n&& adb install -r app.apk"}</code></pre>
      <p>That one screen contains minSdk, ABI, densities, device SDK level, and the actual install result. For most compatibility problems, it is enough on its own.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">8. FAQ</h2>
      <p><strong>&quot;App not installed&quot; — can I just uninstall the old version?</strong> Only if you've confirmed it's a conflicting build of the same package. Run <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"pm list packages | grep"}</code> first.</p>
      <p><strong>Why does the phone fail but <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb install"}</code> succeeds?</strong> The UI intercepts unknown-source, test-only, and OEM security blocks. <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb"}</code> reports the real reason. When an install fails mysteriously, reproduce with adb.</p>
      <p><strong>How do I spot stray libraries per ABI?</strong> <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"unzip -l app.apk | grep lib/"}</code>. Libraries in an architecture folder they don't belong to, or a partially populated ABI set, usually indicate a packaging mistake.</p>
      <p><strong>Low targetSdk on a newer system — is that &quot;compatible&quot;?</strong> It installs and runs, but under new system policy. Abnormal background, storage, or notification behavior is expected, not a bug.</p>
      <p><strong>It crashes and I get no log. What now?</strong> Capture with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb logcat"}</code> immediately after install. If needed, uninstall and clear data (stale data often causes a crash at launch), then try on a second device to reproduce.</p>
  </>
);

export const enPosts20261217B = [
  {
    slug: "apk-compatibility-check-error-message-decision-tree",
    title: "APK Compatibility Check, Part 3: A Decision Tree That Starts From the Exact Error Message (2026)",
    description: "Part one covered the seven constraints, part two explained why a correct OS version and ABI still fail. This one is the practical version: don't guess — read the error text. Android emits a small set of fixed strings, and each one maps to one or two root causes. Covers 'App not installed', 'App isn't compatible with this device', parse errors, the INSTALL_FAILED_* codes, and post-install crashes, plus a single diagnostic command.",
    date: "2026-12-17",
    readTime: "12 min read",
    tags: ["Android", "APK", "Compatibility", "Troubleshooting"],
    content: ARTICLE,
  },
];

export const enPosts20261217BList = toList(enPosts20261217B);
