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
      <h1>APK &quot;There Was a Problem Parsing the Package&quot; — 8 Causes and Fixes (2026)</h1>
      <p>Sooner or later every APK sideloader sees &quot;There was a problem parsing the package.&quot; Most people assume the phone or the installer is broken. In reality the problem is almost always <strong>the package itself</strong>, or a mismatch between the package and your device or environment. The message maps to the system log family <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_PARSE_FAILED_*</code> — a catch-all, which is exactly why you can't treat it with one blanket fix.</p>
      <p>Here are 8 causes ranked from most to least common, each with a way to diagnose it and what to do.</p>
      <h2>1. Incomplete download (most common)</h2>
      <p>The file was cut off mid-transfer, so Android can't parse the ZIP structure. The download looks fine but is missing its tail.</p>
      <p><strong>Check it:</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"unzip -t app.apk\n# A healthy package ends with: \"No errors detected in compressed data\""}</code></pre>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# Verify a hash if the source publishes one\nshasum -a 256 app.apk"}</code></pre>
      <p><strong>Fix:</strong> Re-download from scratch. Delete the broken file first — &quot;resuming&quot; a corrupt download just appends good bytes to bad and stays broken. Prefer a stable source over throttled mirrors that drop connections.</p>
      <h2>2. Bad encoding in names (GBK vs UTF-8)</h2>
      <p>Common with packages built by certain tools: resource filenames or ZIP entries are GBK-encoded instead of UTF-8, and the parser chokes on illegal bytes. Classic sign: <strong>the same APK installs fine for others but fails for you</strong>, or fails only on specific devices.</p>
      <p><strong>Check it:</strong> Pull the APK to a computer and run <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">unzip -l app.apk</code>. Garbled names (rows of question marks or boxes) confirm it.</p>
      <p><strong>Fix:</strong> Get a repackaged version. If you built it yourself, force UTF-8 for resource encoding in your build config. This is not a device problem — switching phones won't help.</p>
      <h2>3. minSdkVersion higher than your OS</h2>
      <p>The manifest declares a minimum Android version. If your OS is older, install can fail with a parse error — especially installing a modern app on an old device.</p>
      <p><strong>Check it:</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt dump badging app.apk | grep sdkVersion\n# e.g. sdkVersion:'24'  → requires Android 7.0+"}</code></pre>
      <p>Compare against your OS version (Settings → About phone). If your OS is older, find an older build that targets your version. You can't force it.</p>
      <h2>4. CPU ABI mismatch</h2>
      <p>Many apps ship per-architecture builds (arm64-v8a / armeabi-v7a / x86_64). An x86 package on an ARM phone (or vice versa) may fail to parse on some devices, or install but crash on launch.</p>
      <p><strong>Check it:</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt dump badging app.apk | grep native-code\n# e.g. native-code: 'arm64-v8a' 'armeabi-v7a'"}</code></pre>
      <p><strong>Fix:</strong> Download the build for your phone's ABI. Nearly all modern phones are <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">arm64-v8a</code>. An x86-only package is meant for emulators/x86 tablets — it's the wrong file for a normal phone.</p>
      <h2>5. Signature conflict (on overwrite install)</h2>
      <p>You already have the same app installed from a different source, and you try to overwrite it with a differently-signed build. Android refuses to overlay apps whose <strong>package name matches but signing key differs</strong> — it reports a parse failure or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_UPDATE_INCOMPATIBLE</code>.</p>
      <p><strong>Check it:</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apksigner verify --print-certs app.apk"}</code></pre>
      <p><strong>Fix:</strong> Uninstall the old version first. That wipes app data, so back up first (see the checklist below). Modded/patched builds and official builds are signed differently and can never overwrite each other.</p>
      <h2>6. Wrong extension or file type</h2>
      <p>What you downloaded is actually <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.zip</code>, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.apk.1</code>, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.apk.zip</code>, or the browser renamed it to <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.bin</code>. The system identifies packages by extension, so a renamed file won't parse.</p>
      <p><strong>Check it:</strong> Look at the suffix, or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">file app.apk</code> — a valid package shows <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Zip archive data</code> or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Android package</code>.</p>
      <p><strong>Fix:</strong> Strip extra suffixes so the name ends in <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.apk</code>. Downloaders sometimes append <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.1</code> or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.crdownload</code>; just rename it back.</p>
      <h2>7. Low storage or unusual directory permissions</h2>
      <p>Parsing unpacks temporary files to disk. If free space is too low, parsing fails outright but the message is vague.</p>
      <p><strong>Check it:</strong> Confirm free storage is more than ~2× the APK size.</p>
      <p><strong>Fix:</strong> Free up space. If installing from a file manager fails oddly, copy the APK into <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">/sdcard/Download</code> and install from there to sidestep permission quirks.</p>
      <h2>8. Install-source restriction / installer block</h2>
      <p>Since Android 8, &quot;install unknown apps&quot; is a per-source permission. If the source app isn't authorized, or a security suite or the OEM's &quot;pure mode / app cleaning&quot; blocks it, the result looks like a parse failure.</p>
      <p><strong>Fix:</strong> Grant the source (browser/file manager) &quot;install unknown apps&quot; permission, temporarily disable the OEM's pure mode, and retry.</p>
      <h2>Quick lookup table</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Symptom</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Likely cause</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Action</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Works for others, not me</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Encoding / ABI</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Get the right build</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Always fails</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Incomplete download</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Re-download and verify</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Overwrite fails</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Signature conflict</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Uninstall first</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Installs then crashes</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Wrong ABI</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Match the architecture</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Old OS can't install</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">minSdk too high</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Older version</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Weird filename</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Wrong extension</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Rename to .apk</td></tr></tbody>
      </table></div>
      <h2>Pinpoint it with adb</h2>
      <p>If it keeps failing and you want the exact reason, install via adb to get the real error code:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb install -r app.apk\n# On failure you'll get a specific reason, e.g.:\n# Failure [INSTALL_FAILED_INVALID_APK]\n# Failure [INSTALL_FAILED_OLDER_SDK]"}</code></pre>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_INVALID_APK</code> usually means a corrupt package, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">OLDER_SDK</code> means your OS is too old, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">UPDATE_INCOMPATIBLE</code> means a signature conflict.</p>
      <h2>Bottom line</h2>
      <p>&quot;Parse error&quot; is a bucket, not a diagnosis. Work it in order: <strong>is the package complete → does it match my device → is the environment blocking it.</strong> Run those three layers and ~90% of parse failures are solved on the spot. If not, install once via adb — the error code tells you exactly which case you're in.</p>
  </>
);

export const enPosts20261214A = [
  {
    slug: "apk-parse-error-fix",
    title: "APK 'There Was a Problem Parsing the Package' — 8 Causes and Fixes (2026)",
    description: "Installing an APK and hitting 'There was a problem parsing the package' or PARSE_FAILED? The installer isn't broken — the package or the environment is. This guide ranks 8 real causes from most to least common, with a way to identify each and a fix: truncated downloads, GBK-encoded filenames, minSdk too high, CPU ABI mismatch, signature conflict, wrong extension, low storage, and blocked install sources. Includes adb commands to read the exact error code.",
    date: "2026-12-14",
    readTime: "14 min read",
    tags: ["APK install", "Android tips", "parse error", "troubleshooting"],
    content: ARTICLE_A,
  },
];

export const enPosts20261214AList = toList(enPosts20261214A);


const ARTICLE_B = (
  <>
      <h1>How to Update an APK Without Losing Data: Overwrite Install, Downgrades & Backups (2026)</h1>
      <p>You downloaded the new version of an APK and want to replace the old one. The easy mistake is to <strong>uninstall the old app first, then install the new one</strong> — and just like that, your chat history, login state, local files, and game saves are gone.</p>
      <p>The good news: on Android you almost never need to uninstall to update. Here's why overwrite installs keep your data, when you're forced to uninstall, and how to back up three ways before you do.</p>
      <h2>Why an overwrite install keeps your data</h2>
      <p>Android gives every app its own sandbox at <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">/data/data/&lt;package&gt;/</code> holding databases, settings, cache, and login tokens. <strong>When you update (overwrite), the system replaces only the APK and code — the data directory stays put.</strong> So as long as you <em>update</em> rather than *uninstall-and-reinstall*, your data is safe.</p>
      <p>The system decides &quot;update&quot; vs &quot;new install&quot; based on <strong>package name + signature</strong>:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Same package name, same signature → treated as an update, data preserved.</li>
        <li>Same package name, different signature → refused (conflict).</li>
        <li>Different package name → a different app entirely, data untouched.</li>
      </ul>
      <p>So the whole game reduces to two rules: <strong>don't uninstall, and make the signature match.</strong></p>
      <h2>The correct overwrite install</h2>
      <h3>Option A: just tap install</h3>
      <p>Copy the new APK to the phone and tap it. If you see &quot;update existing app?&quot;, tap update — data carries over.</p>
      <h3>Option B: adb overwrite (for power users)</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# -r means \"replace\" and PRESERVES data — this is the key flag\nadb install -r new-version.apk\n\n# Force a downgrade while keeping data (use with care)\nadb install -r -d older-version.apk"}</code></pre>
      <p><strong>Important:</strong> with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">adb install</code>, the flag that preserves data is <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">-r</code>. Never run <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">adb uninstall</code> then <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">adb install</code> — that's an uninstall and reinstall, data included.</p>
      <h2>When you're forced to uninstall</h2>
      <p>A few cases block overwrite installs, and only then do you need a backup:</p>
      <ol className="list-decimal pl-6 space-y-1">
        <li><strong>Signature changed</strong> — official vs signed-mod build, or the developer rotated keys. Overwrite fails with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_UPDATE_INCOMPATIBLE</code>.</li>
        <li><strong>Downgrade</strong> — reinstalling an older version is refused by default (<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_VERSION_DOWNGRADE</code>). adb <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">-d</code> can force it and keep data; a normal tap install cannot.</li>
        <li><strong>Different package name</strong> — that's a different app; it's not an &quot;update.&quot;</li>
        <li><strong>The old build is corrupted</strong> — clean slate is the only path.</li>
      </ol>
      <p>If a signature conflict forces an uninstall, do the backup below first.</p>
      <h2>Three-layer backup before you wipe</h2>
      <h3>Layer 1: the app's own cloud sync</h3>
      <p>Chat apps (WhatsApp, Telegram), note apps, and many games have built-in cloud backup. Trigger a manual sync/backup in the app's settings before updating — the cheapest insurance there is.</p>
      <h3>Layer 2: adb local backup (no root)</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# Back up a specific app's data (a confirmation dialog appears on the phone)\nadb backup -f app-backup.ab -apk com.example.app\n\n# Restore later\nadb restore app-backup.ab"}</code></pre>
      <p>Note: since Android 12 many apps disable <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">allowBackup</code>, so <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">adb backup</code> may produce an empty archive. Treat this layer as best-effort, not guaranteed.</p>
      <h3>Layer 3: file-level export (for critical data)</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# With root or a debuggable app, pull the data directory directly\nadb shell run-as com.example.app tar -cf /sdcard/app-data.tar .\nadb pull /sdcard/app-data.tar"}</code></pre>
      <p>For most users the realistic version is simpler: use the app's own &quot;export to file&quot; feature (common in notes, finance, and reading apps) and save to cloud storage or a PC. This layer doesn't depend on the system and is the most universal.</p>
      <h2>Downgrades without losing data</h2>
      <p>To roll back while keeping data:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb install -r -d older-version.apk"}</code></pre>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">-d</code> permits the downgrade, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">-r</code> keeps data. Caveat: <strong>downgrades don't guarantee data compatibility.</strong> The newer version may have migrated the database schema, and the old version reading the new format can crash or reset. Before downgrading, copy the whole data directory out so you can restore if it goes wrong.</p>
      <h2>Pre- and post-update checklist</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>[ ] Confirm the new package has the <strong>same package name</strong> (<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">aapt dump badging | grep package</code>)</li>
        <li>[ ] Confirm the <strong>same signature</strong> (<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner verify --print-certs</code>, compare)</li>
        <li>[ ] Note the old version number so you can roll back</li>
        <li>[ ] Manually sync/export critical apps first</li>
        <li>[ ] Overwrite install — <strong>do not uninstall first</strong></li>
        <li>[ ] Open the app after updating and verify login and data are intact</li>
      </ul>
      <h2>Common myths</h2>
      <p><strong>&quot;Store updates keep data, manual APK installs don't.&quot;</strong> False. With matching package name and signature, a manual overwrite is identical to a store update in how it treats data.</p>
      <p><strong>&quot;Uninstalling first is cleaner.&quot;</strong> Cleaner, yes — and empty. Unless you actually want a reset, don't.</p>
      <p><strong>&quot;An <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.ab</code> backup file means I'm safe.&quot;</strong> Not necessarily. Android 12+ disables adb backup for many apps, and restores need matching versions. For important data, in-app export or cloud sync is more reliable.</p>
      <h2>Bottom line</h2>
      <p>Updating an APK without losing data comes down to one sentence: <strong>overwrite install, don't uninstall, and make the signature match.</strong> Normal updates are a single tap. When a signature conflict forces an uninstall, run the three-layer backup (cloud sync → adb backup → file export) first. Checking the package name and signature before every update prevents almost every &quot;my data is gone&quot; disaster.</p>
  </>
);

export const enPosts20261214B = [
  {
    slug: "apk-update-keep-data",
    title: "How to Update an APK Without Losing Data: Overwrite Install, Downgrades & Backups (2026)",
    description: "Updating to a new APK shouldn't wipe your chats, logins, or game saves — and it doesn't, as long as you overwrite instead of uninstalling. This guide explains Android's update rules, the exact adb flags that keep data, when you're forced to uninstall, why signatures must match, and a three-layer backup routine (cloud sync, adb backup, file export) for the cases where you really must start clean.",
    date: "2026-12-14",
    readTime: "14 min read",
    tags: ["APK update", "Android tips", "data backup", "overwrite install"],
    content: ARTICLE_B,
  },
];

export const enPosts20261214BList = toList(enPosts20261214B);
