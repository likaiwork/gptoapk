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
      <p># APK Install Compatibility Checklist (2026): Know If It Will Run Before You Install</p>
      <p>&quot;App not installed&quot;, &quot;There was a problem parsing the package&quot;, &quot;This app isn't compatible with your device&quot; — a large share of these failures can be predicted <strong>before you download</strong>. Five minutes with the checklist below saves repeated downloads and repeated failures.</p>
      <h2>1. Checklist overview</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Check</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Failure symptom</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">How to check</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">1. CPU architecture</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Installs, then crashes instantly</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump badging"}</code>, native-code</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">2. minSdk</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;Parsing the package&quot; error</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">sdkVersion</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">3. targetSdk</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Broken features on new Android</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">targetSdkVersion</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">4. Screen &amp; density</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Misaligned UI</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">usually skip</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">5. Storage</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;Insufficient storage&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">APK size × 3</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">6. Signature</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Over-install fails</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">apksigner verify</td></tr></tbody>
      </table></div>
      <h2>2. CPU architecture (the most common hidden trap)</h2>
      <p>Most phones are <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a"}</code>; older devices are <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"armeabi-v7a"}</code>; emulators are often <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86_64"}</code>. Apps with native libraries (.so) that don't ship your architecture will install but crash on launch.</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | grep native-code"}</code></pre>
      <p>Example output:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"native-code: 'arm64-v8a' 'armeabi-v7a'"}</code></pre>
<ul className="list-disc pl-6 space-y-1"><li>Only <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86"}</code>/<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"x86_64"}</code>: likely instant crash on a real phone</li><li>Only <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"arm64-v8a"}</code>: won't install on a pre-2016 32-bit device</li><li>No <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"native-code"}</code> line: pure Java/Kotlin, architecture-independent, no problem</li></ul>
      <h2>3. Minimum and target SDK</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | grep -E 'sdkVersion|targetSdkVersion'"}</code></pre>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"sdkVersion:'24'\ntargetSdkVersion:'34'"}</code></pre>
      <p>minSdk map: <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"24"}</code>=Android 7.0, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"26"}</code>=8.0, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"28"}</code>=9, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"29"}</code>=10, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"30"}</code>=11, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"31"}</code>=12, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"33"}</code>=13, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"34"}</code>=14, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"35"}</code>=15, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"36"}</code>=16.</p>
<ul className="list-disc pl-6 space-y-1"><li>Your OS &lt; minSdk → <strong>will not install</strong>, parsing error</li><li>targetSdk far below your OS (e.g. 28 on Android 15) → installs, but new permission models may break features</li><li>targetSdk above your OS → usually installs, some new APIs may crash</li></ul>
      <p>Check your OS: Settings → About phone → Android version, or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb shell getprop ro.build.version.release"}</code>.</p>
      <h2>4. Screen and density</h2>
      <p>Normal apps: ignore this. Only legacy games and niche vertical apps may need landscape- or resolution-specific checks.</p>
      <h2>5. Storage</h2>
      <p>Installation extracts the package, so real usage is typically 2-3× the APK size. For a 500 MB APK, keep 1.5 GB free. The &quot;insufficient storage&quot; error with gigabytes showing free usually means you are right at the edge.</p>
      <h2>6. Signature integrity (for over-install)</h2>
      <p>If you already have the same package name installed, the new build must be signed with the same key or it fails with &quot;App not installed&quot;:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apksigner verify --print-certs new.apk\napksigner verify --print-certs old.apk"}</code></pre>
      <p>Different certificate SHA-256 → uninstall the old version first (you lose data, so back it up).</p>
      <h2>7. Symptom-to-cause table</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Symptom</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Most likely cause</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Problem parsing the package</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">minSdk higher than device / corrupted file</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Crashes immediately on open</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">CPU architecture mismatch / missing .so</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">App not installed</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Signature conflict / higher version already present</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Insufficient storage</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Free space &lt; 3× APK size</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Buttons do nothing</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">targetSdk too low, permission blocked by new OS</td></tr></tbody>
      </table></div>
      <h2>8. FAQ</h2>
      <p><strong>Q: How does an app store know if my device is compatible?</strong></p>
      <p>A: It reads your CPU architecture and OS version and filters builds. When sideloading, you do that filtering yourself.</p>
      <p><strong>Q: There are several APKs for the same app — which one?</strong></p>
      <p>A: Prefer arm64-v8a with the highest targetSdk your OS supports.</p>
      <p><strong>Q: I installed it and it doesn't work. Now what?</strong></p>
      <p>A: Uninstall and run this checklist. Check native-code and minSdk first — they explain roughly 70-80% of failures.</p>
      <h2>9. One-line self-check</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | grep -E 'package:|sdkVersion|targetSdkVersion|native-code'"}</code></pre>
      <p>Compare the output with your phone's OS version and you will know in five minutes whether it installs and whether it will crash. Spend the five minutes up front instead of an hour debugging later.</p>
  </>
);

export const enPosts20261209BList = [
  {
    slug: "apk-install-compatibility-checklist",
    title: "APK Install Compatibility Checklist (2026): Know If It Will Run Before You Install",
    description: "The cheap way to fix 'app not installed' or instant crashes is to predict them before downloading. This checklist covers CPU architecture (arm64/armv7/x86), minSdk, targetSdk, storage, signatures and screen density. Includes copy-paste aapt2 commands, a symptom-to-cause table and an FAQ, covering Android 13/14/15/16.",
    date: "2026-12-09",
    readTime: "9 min read",
    tags: ["APK compatibility","Android install","CPU architecture","minSdk"],
    content: ARTICLE,
  },
];

export const enPosts20261209BListList = toList(enPosts20261209BList);
