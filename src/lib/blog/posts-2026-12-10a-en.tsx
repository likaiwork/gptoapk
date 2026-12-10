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
      <p>{"Previous articles covered verifying a downloaded file and choosing trusted sources. This one goes one layer deeper: "}<strong>{"open the package and read what it asks for."}</strong></p>
      <p>{"The logic is simple — malicious behavior needs permissions. A calculator that wants to read your SMS, a flashlight that wants an accessibility service, "}<em>{"is"}</em>{" the answer. You don't need to run it. A static look at the Manifest filters out most bad packages before install."}</p>
      <p>Here is a practical workflow: dump permissions, inspect components, check five dangerous patterns, decide in three minutes.</p>
      <h2>1. Three commands to open the package</h2>
      <p>{"You don't need Android Studio — just "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2"}</code>{" (from SDK build-tools) or "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apkanalyzer"}</code>{"."}</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# 1. Every permission\naapt2 dump permissions app.apk\n\n# 2. Danger/runtime permission summary\naapt2 dump badging app.apk | grep -E 'uses-permission|sdkVersion|package'\n\n# 3. Components and export status\naapt2 dump xmltree app.apk --file AndroidManifest.xml | grep -E 'activity|service|receiver|provider|exported|permission'"}</code></pre>
      <p>{"Or, with "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apkanalyzer"}</code>{":"}</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apkanalyzer manifest permissions app.apk\napkanalyzer manifest print app.apk | less"}</code></pre>
      <p>Save the output — you'll compare against the table below.</p>
      <h2>2. Start with the high-risk permissions</h2>
      <p>Normal permissions (internet, vibrate, notifications) are not worth agonizing over. These are the ones that cause real damage once granted:</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Permission</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Legit use</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Red flag</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code>{" / "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">OTP auto-fill apps</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Any non-SMS/banking app</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"CALL_PHONE"}</code>{" / "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_CALL_LOG"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Dialers, caller ID</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Utility apps hiding it</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"BIND_ACCESSIBILITY_SERVICE"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Accessibility, automation</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">"Battery saver", "cleaner", "booster" apps</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SYSTEM_ALERT_WINDOW"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Floating widgets, screen recorders</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Apps with no overlay feature</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"REQUEST_INSTALL_PACKAGES"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">App stores</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Non-store apps installing other APKs</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PACKAGE_USAGE_STATS"}</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Screen-time managers</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Unrelated to the app's function</td></tr></tbody>
      </table></div>
      <p><strong>{"The rule: any permission the feature doesn't need is a candidate attack surface."}</strong></p>
      <h2>3. Five dangerous behavior patterns</h2>
      <p>Permissions alone aren't enough — combine them with components. These five patterns cover most malware.</p>
      <h3>Behavior 1: SMS and OTP hijacking</h3>
      <p>Signs:</p>
<ul className="list-disc pl-6 space-y-1"><li>{"Requests "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_SMS"}</code>{" + "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"READ_SMS"}</code>{"."}</li><li>{"Registers a "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"receiver"}</code>{" for "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"android.provider.Telephony.SMS_RECEIVED"}</code>{" with high "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"android:priority"}</code>{"."}</li><li>{"The receiver is "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"exported=\"true\""}</code>{"."}</li></ul>
      <p>{"Verdict: a non-financial, non-SMS app requesting SMS permissions "}<em>{"and"}</em>{" registering a receive broadcast is a strong red flag. This is how OTP theft and 2FA bypass work."}</p>
      <h3>Behavior 2: Accessibility service abuse (the stealthiest)</h3>
      <p>Signs:</p>
<ul className="list-disc pl-6 space-y-1"><li>{"A "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"service"}</code>{" declaring "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"android.permission.BIND_ACCESSIBILITY_SERVICE"}</code>{"."}</li><li>{"Under "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"res/xml/"}</code>{", an "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"accessibility-service"}</code>{" config with "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"canRetrieveWindowContent=\"true\""}</code>{" or "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"canPerformGestures=\"true\""}</code>{"."}</li></ul>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump xmltree app.apk --file res/xml/accessibility_service_config.xml"}</code></pre>
      <p>{"Verdict: "}<strong>{"cleaners, boosters and battery savers have no reason to request accessibility."}</strong>{" Once granted, it can read everything on screen and simulate taps — one of the most dangerous permission combinations on Android today."}</p>
      <h3>Behavior 3: Overlay clickjacking</h3>
      <p>Signs:</p>
<ul className="list-disc pl-6 space-y-1"><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"SYSTEM_ALERT_WINDOW"}</code>{" together with an accessibility service."}</li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"TYPE_APPLICATION_OVERLAY"}</code>{" references in code or resources."}</li></ul>
      <p>Verdict: overlay + accessibility = draw a fake UI over a real banking app, then simulate a transfer tap. In practice this combo almost only shows up in malicious code.</p>
      <h3>Behavior 4: Background auto-start, keep-alive and silent installs</h3>
      <p>Signs:</p>
<ul className="list-disc pl-6 space-y-1"><li>{"Many implicit broadcast receivers ("}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"BOOT_COMPLETED"}</code>{", "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"CONNECTIVITY_CHANGE"}</code>{")."}</li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"RECEIVE_BOOT_COMPLETED"}</code>{" + "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"FOREGROUND_SERVICE"}</code>{" + "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"WAKE_LOCK"}</code>{"."}</li><li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"REQUEST_INSTALL_PACKAGES"}</code>{" while not being an app store."}</li><li>{"Heavy "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"JobScheduler"}</code>{" / "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"AlarmManager"}</code>{" scheduling."}</li></ul>
      <p>Verdict: together, this is "install one, get the whole bundle". Silent install permission on a non-store app is a strong signal.</p>
      <h3>Behavior 5: Dynamic Dex loading (dropper)</h3>
      <p>Signs:</p>
<ul className="list-disc pl-6 space-y-1"><li>{"Hardcoded network download + "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"DexClassLoader"}</code>{" / "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"InMemoryDexClassLoader"}</code>{"."}</li><li>{"A clean Manifest but the "}<em>{"capability"}</em>{" to load external dex/jar."}</li><li>{"Encrypted blobs or suspicious dex fragments in "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"assets/"}</code>{"."}</li></ul>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"unzip -l app.apk | grep -E '\\.dex|assets/'\nstrings classes.dex | grep -iE 'DexClassLoader|loadDex|http'"}</code></pre>
      <p>Verdict: looks benign statically, then downloads the real payload at runtime. Because it's nearly harmless before it runs, you can only catch it by code signatures.</p>
      <h2>4. A worked teardown</h2>
      <p>{"Say you downloaded \"XX Phone Cleaner Pro\" and "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump permissions"}</code>{" returns:"}</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"uses-permission: name='android.permission.SYSTEM_ALERT_WINDOW'\nuses-permission: name='android.permission.RECEIVE_BOOT_COMPLETED'\nuses-permission: name='android.permission.REQUEST_INSTALL_PACKAGES'\nuses-permission: name='android.permission.QUERY_ALL_PACKAGES'\nservice ... android.permission.BIND_ACCESSIBILITY_SERVICE"}</code></pre>
      <p>{"A \"cleaner\" wants overlays, boot auto-start, install-other-apps, and an accessibility service. "}<strong>{"None of these has anything to do with cleaning."}</strong>{" Verdict: don't run it — delete it."}</p>
      <h2>5. The 3-minute check</h2>
<ol className="list-decimal pl-6 space-y-1"><li><strong>{"Dump permissions"}</strong>{" with "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump permissions app.apk"}</code>{"; circle anything the feature doesn't need."}</li><li><strong>{"Inspect components"}</strong>{" with "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"aapt2 dump xmltree ... | grep exported"}</code>{"; confirm no sensitive service/receiver is exported."}</li><li><strong>{"Check accessibility"}</strong>{": is there "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"BIND_ACCESSIBILITY_SERVICE"}</code>{", and does its config use "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"canRetrieveWindowContent=\"true\""}</code>{"?"}</li><li><strong>{"Scan dynamic loading"}</strong>{": "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"strings classes.dex | grep -iE 'DexClassLoader|http'"}</code>{"."}</li><li><strong>{"Decide"}</strong>{": any dangerous combo → don't install; clean → proceed, but still verify the file first (see the file-verification article)."}</li></ol>
      <h2>6. The limits of static scanning</h2>
      <p>{"To be honest: static permission scanning filters out ~80% of low-quality and obvious malware, but "}<strong>{"it can't guarantee a clean package"}</strong>{". Obfuscation, runtime payloads and packers bypass string matching. To be safer, combine it with:"}</p>
<ul className="list-disc pl-6 space-y-1"><li>Pre-install hash verification.</li><li>A sandbox/isolated first run.</li><li>VirusTotal as a cross-check — don't trust a single engine.</li></ul>
      <h2>FAQ</h2>
      <p><strong>{"Q: Can I check permissions without a computer?"}</strong>{" Some file-manager apps show APK info, but nothing as complete as aapt2. The OS \"App info → Permissions\" screen only shows runtime permissions of installed apps, not the full Manifest."}</p>
      <p><strong>{"Q: Fewer permissions means it's safe, right?"}</strong>{" No. A dropper can request permissions or exploit the OS at runtime. Few permissions is a plus, not a guarantee."}</p>
      <p><strong>{"Q: Where do I get aapt2?"}</strong>{" In the Android SDK "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"build-tools/<version>/"}</code>{" folder, or the standalone command-line tools. "}<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apkanalyzer"}</code>{" ships in cmdline-tools."}</p>
      <p><strong>{"Q: Why do legit apps request so many permissions?"}</strong>{" Legacy code and bundled third-party SDKs. What matters isn't "}<em>{"how many"}</em>{", but whether each one "}<em>{"fits the feature"}</em>{"."}</p>
      <h2>Bottom line</h2>
      <p>Source trust, file verification and permission scanning are one system. Permission scanning has the best effort-to-value ratio: a few commands and one table filter out most bad packages before install. Treat "a permission the feature doesn't need" as a hard red line, and the list of packages you need to worry about shrinks fast.</p>
  </>
);

export const enPosts20261210AList = [
  {
    slug: "apk-permission-scan-dangerous-behaviors",
    title: "APK Permission Scanning (2026): Spot 5 Dangerous Behaviors in AndroidManifest.xml",
    description: "After verifying files and choosing trusted sources, the most direct check is permissions. This guide shows how to dump every permission and component from an APK with aapt2 and apkanalyzer, then map them against five dangerous behavior patterns: SMS/OTP abuse, accessibility service abuse, overlay clickjacking, background auto-start and silent installs, and dynamic Dex loading. Includes copy-paste commands, a worked teardown and a 3-minute check.",
    date: "2026-12-10",
    readTime: "9 min read",
    tags: ["APK security","Android permissions","malware detection","AndroidManifest"],
    content: ARTICLE,
  },
];

export const enPosts20261210AListList = toList(enPosts20261210AList);
