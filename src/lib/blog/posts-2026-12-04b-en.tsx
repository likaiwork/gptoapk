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
      <p>"Downloaded the APK, failed halfway through installing" — most of these problems are predictable the moment you download. APK compatibility isn't magic; it rests on five hard conditions: <strong>architecture, Android version, resource density/splits, signature, and storage/integrity</strong>. This guide shows how to check each one and what the results mean, so you can filter out the wrong packages before wasting time.</p>
      <h2>Why compatibility problems are so common</h2>
      <p>Android's fragmentation means the same app may need <strong>different packages</strong> for different phones. Common causes:</p>
      <ul>
        <li><strong>CPU architecture</strong> differs (arm64, armeabi-v7a, x86) and native libraries (<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.so</code>) don't match;</li>
        <li>The <strong>Android version</strong> is below the app's minimum;</li>
        <li>The app was shipped as an <strong>App Bundle</strong>, so a single split APK contains only part of the resources;</li>
        <li>A <strong>signature mismatch</strong> blocks over-the-top installs.</li>
      </ul>
      <p>Checking ahead saves repeated downloads and failed attempts.</p>
      <h2>Check 1: CPU architecture (the most common cause)</h2>
      <p>Apps with native code (games, media, some utilities) compile <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.so</code> libraries for multiple architectures. If the phone's ABI isn't in the package, you get <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_NO_MATCHING_ABIS</code> or a runtime crash.</p>
      <p><strong>Check the package:</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"unzip -l com.example.app.apk | grep \"lib/\"\n# sample output:\n#   lib/arm64-v8a/libnative.so\n#   lib/armeabi-v7a/libnative.so"}</code></pre>
      <p><strong>Check the phone:</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"adb shell getprop ro.product.cpu.abi\n# modern phones: arm64-v8a\n# older: armeabi-v7a\n# emulator: x86_64"}</code></pre>
      <p><strong>How to decide:</strong></p>
      <ul>
        <li>Phone is <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">arm64-v8a</code> → package must include <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">arm64-v8a</code>, or it can only run via a 32-bit compatibility layer (removed on some systems);</li>
        <li>Phone is 32-bit <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">armeabi-v7a</code> → can't install an <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">arm64-v8a</code>-only package;</li>
        <li>No <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">lib/</code> directory at all → pure Java/Kotlin app, architecture-agnostic, no issue here.</li>
      </ul>
      <h2>Check 2: Minimum Android version (minSdk)</h2>
      <p>Every app declares the minimum supported Android version. Below it, installation is rejected.</p>
      <p><strong>Check the package:</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"aapt dump badging com.example.app.apk | grep sdkVersion\n# sdkVersion:'24'          \u2190 requires Android 7.0 min\n# targetSdkVersion:'34'"}</code></pre>
      <p><strong>Check the phone:</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"adb shell getprop ro.build.version.sdk\n# e.g. 34 \u2192 Android 14"}</code></pre>
      <p><strong>Quick mapping:</strong></p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">sdkVersion</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Android version</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">21</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">5.0</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">23</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">6.0</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">24</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">7.0</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">26</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">8.0</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">29</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">10</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">31</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">12</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">33</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">13</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">34</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">14</td></tr></tbody></table></div>
      <p>The phone's <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">ro.build.version.sdk</code> must be ≥ the package's <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">sdkVersion</code>. Also glance at <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">targetSdkVersion</code>: a very low value (say below 28) means an abandoned app that installs but may misbehave on newer systems (permission and background limits).</p>
      <h2>Check 3: Density and resources (the split-APK trap)</h2>
      <p>When distributing via Google Play, apps are split into multiple APKs by <strong>screen density, language, and architecture</strong>. If you grab just one split from somewhere, you may see:</p>
      <ul>
        <li>The app installs but the UI looks broken or icons are missing (missing density resources);</li>
        <li>Errors about missing <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">config.arm64_v8a</code> or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">config.zh</code> splits;</li>
        <li>Immediate crashes on launch (missing base split).</li>
      </ul>
      <p><strong>Check:</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"aapt dump badging com.example.app.apk | grep -E \"densities|splits\""}</code></pre>
      <p>If <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">splits=</code> includes <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">config.xxx</code>, it's a split package: you need the base plus all splits, or an <strong>unsplit universal APK</strong>. Download sites usually offer the universal build — prefer it for widest compatibility.</p>
      <h2>Check 4: Signature consistency (the requirement for updating)</h2>
      <p>If the same package name is already installed, the new APK must be signed with the <strong>same certificate</strong> to install over it. Otherwise you get <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_UPDATE_INCOMPATIBLE</code>.</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"apksigner verify --print-certs new.apk"}</code></pre>
      <p>Compare with the installed app's signature (visible in app info on some phones, or via tools like MT Manager). On a mismatch, you must uninstall the old version first — but <strong>uninstalling wipes data</strong>, so back up first.</p>
      <p>This is also the usual reason "an APK from elsewhere won't update the official app" — not a corrupted package, just a different signer.</p>
      <h2>Check 5: Storage and integrity</h2>
      <p>Architecture and version both check out, but it still won't install? Look here:</p>
      <ul>
        <li><strong>Free space</strong> — installation needs the package plus roughly 2–3× in unpacked space. <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_INSUFFICIENT_STORAGE</code> often means <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">/data</code> is full, not total storage;</li>
        <li><strong>File integrity</strong> — an incomplete download (especially a failed resume) fails to parse. Compare with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">shasum -a 256</code> against the official hash, or re-download.</li>
      </ul>
      <h2>A one-shot combined command</h2>
      <p>Chain the core checks together to judge quickly:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"APK=com.example.apk\necho \"== architecture ==\"; unzip -l $APK | grep \"lib/\" | head\necho \"== requirements ==\"; aapt dump badging $APK | grep -E \"sdkVersion|splits\"\necho \"== signature ==\"; apksigner verify --print-certs $APK | head -3\necho \"== phone ==\"; adb shell getprop ro.product.cpu.abi; adb shell getprop ro.build.version.sdk"}</code></pre>
      <p>If all four line up, it should install.</p>
      <h2>Common mistakes</h2>
      <ul>
        <li><strong>"Bigger package = more features"</strong> — not necessarily; it may be a universal build with multiple ABIs and densities, which is actually the most compatible;</li>
        <li><strong>"If it installed, there's no compatibility issue"</strong> — some ABI mismatches crash at runtime, not install time, so the architecture check still matters;</li>
        <li><strong>"An update failing means the package is malicious"</strong> — usually just a different signature; confirm that before concluding;</li>
        <li><strong>"Old phones can run newer apps"</strong> — the reverse is far more common; newer apps often raise minSdk.</li>
      </ul>
      <h2>Summary</h2>
      <p>An APK compatibility check only needs five things: <strong>architecture, minSdk, split packages, signature, and storage/integrity</strong>. After downloading, one <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">aapt dump badging</code> plus a couple of <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">adb</code> commands tells you in a minute whether it'll install — avoiding the "downloaded a bunch, hit an error installing" loop. Prefer universal APKs for the most stable cross-device compatibility.</p>
  </>
);

export const enPosts20261204B = [
  {
    slug: "android-apk-compatibility-check",
    title: "Android APK Compatibility Check: How to Tell If an APK Will Install Before You Try",
    description: "Half-installed apps and 'app not installed' errors are usually predictable before you download. APK compatibility comes down to five hard conditions: CPU architecture, minimum Android version, split APKs, signature, and storage/integrity. This guide shows how to check each one with aapt and adb, how to interpret the results, and the mistakes that cause false 'incompatible' conclusions.",
    date: "2026-12-04",
    readTime: "9 min read",
    tags: ["android", "apk", "compatibility", "sideloading", "guide"],
    content: ARTICLE,
  },
];

export const enPosts20261204BList = toList(enPosts20261204B);
