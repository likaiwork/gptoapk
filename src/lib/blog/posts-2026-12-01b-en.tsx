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
      <p>When a sideloaded APK won't install, behaves oddly, or keeps tripping security warnings, the most repeated advice on every forum is: *uninstall it and install it again*. So you do that. Reboot. Install. And the exact same problem returns — sometimes with a new one on top.</p>
      <p>The usual conclusion is &quot;this package must be bad.&quot; But there is a premise being skipped: <strong>uninstalling does not erase everything.</strong> Android clears some state on uninstall, but signature credentials tied to the package name, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"sharedUserId"}</code> associations, external storage directories, and vendor security records often survive. They apply again the moment you reinstall, carrying the old installation's fingerprints into what you think is a clean install.</p>
      <p>This article covers three things: what uninstall genuinely removes, what survives, and how those leftovers produce symptoms people mistake for malware — then a root-free cleanup and verification workflow.</p>
      <p>Not sure whether this is even a leftover problem? Start with <Link href="/en/blog/apk-download-safety-full-workflow" className="text-blue-600 dark:text-blue-400 hover:underline">the complete download safety check</Link>. If the error is a signature mismatch that blocks install, see [signature verification failure fix](/en/blog/apk-apk-signature-verification-failed-fix).<Link href="/en/blog/apk-apk-signature-verification-failed-fix" className="text-blue-600 dark:text-blue-400 hover:underline">signature verification failure fix</Link></p>
      <h2>1. What uninstall actually clears</h2>
      <p>Build an accurate mental model first. A standard uninstall (long-press → uninstall, or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb uninstall"}</code>) removes:</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Category</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Removed on uninstall?</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Notes</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">APK payload</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ Yes</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Files under <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"/data/app"}</code> are deleted</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">App-private data</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ Yes</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"/data/data/<package>"}</code> directory</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">App-private cache</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ Yes</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"/data/user/0/<package>/cache"}</code></td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Runtime permission grants</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ Generally yes</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Re-granted on reinstall</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Signature credential (bound to package name)</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">⚠️ Sometimes survives</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Depends on device and uninstall path</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"sharedUserId"}</code> association</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">⚠️ Can survive</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Multi-app shared UID behaviour is complex</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">External storage directory</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">❌ Usually kept</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"/sdcard/Android/data/<package>"}</code> kept on some devices</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Vendor whitelist / signature registry</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">❌ Kept</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">System-level record</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">System audit info (first-install timestamps)</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">❌ May be kept</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Varies by vendor ROM</td></tr></tbody></table></div>
      <p>The point of the table: <strong>&quot;clean uninstall&quot; is largely an illusion.</strong> Several of the factors that determine whether a package should be trusted are outside the scope of uninstall.</p>
      <h2>2. The three leftovers that cause most problems</h2>
      <h3>Leftover one: signature credential cache</h3>
      <p>Android remembers which signing certificate belongs to a package name. It normally clears this on uninstall — but there are cases where the association lingers, especially with multi-user/work profiles, system apps, and packages you previously force-overwrote via adb.</p>
      <p>The consequence is direct. You uninstall the official build and install a differently-signed version (say, someone's repack). The system sees a mismatch against its recorded signature and blocks the install. You see &quot;App not installed&quot; or a signature error — but the real cause is a <strong>leftover record</strong>, not necessarily a malicious package. The same APK might install fine on a clean device.</p>
      <p>Which means: <strong>if a tool reports a signature mismatch, first confirm it is not a leftover artefact before judging the file's authenticity.</strong></p>
      <h3>Leftover two: sharedUserId and shared UIDs</h3>
      <p>Some apps declare <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"android:sharedUserId"}</code>, letting multiple apps share one Linux UID and therefore data and permissions. The side effect: leftover state in one app can affect the install and permission evaluation of its UID siblings.</p>
      <p>Typical symptoms: you uninstall app A, then related app B develops permission anomalies, or A fails persistently on reinstall. Nothing in the UI mentions UIDs, but it is happening nonetheless.</p>
      <h3>Leftover three: external storage and vendor records</h3>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"/sdcard/Android/data/<package>"}</code> is sometimes retained after uninstall on certain devices, holding configuration, telemetry logs, or stale plugin files. A freshly installed version reading those old files can behave strangely or trip a scanner's &quot;unexpected file&quot; warning.</p>
      <p>Vendor security registries and whitelist entries are system-level and do not disappear with an uninstall. This explains the &quot;no matter how many times I reinstall, the warning stays&quot; experience: the system's record of the old signature is still there.</p>
      <h2>3. Symptom triage: leftover or bad package?</h2>
      <p>Before doing any cleanup, attribute the symptom:</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Symptom</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Likely leftover</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Likely package problem</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Uninstall/reinstall cycles produce the same error every time</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ Often a stale credential</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Investigate</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Installing on a clean device works fine</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ Yes</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">—</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Signature fingerprint differs from official</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Rule out leftovers first</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ Mismatch means repackaged</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Permissions repeatedly auto-revoked</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ Common with UID/permission leftovers</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">—</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Scanners keep warning, but signature and permissions are normal</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ Likely leftover data or vendor record</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">—</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Scans name a specific malware family</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">❌</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">✅ Drop the file</td></tr></tbody></table></div>
      <p>One rule of thumb: <strong>&quot;installs fine on another device&quot; almost always means a leftover problem; &quot;another device reports the same specific trojan&quot; means the package itself is the problem.</strong></p>
      <h2>4. Root-free cleanup and verification workflow</h2>
      <p>Run these in order. No root required.</p>
      <p><strong>Step 1 — Confirm the current signature fingerprint.</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apksigner verify --print-certs app.apk"}</code></pre>
      <p>Record the certificate SHA-256.</p>
      <p><strong>Step 2 — Establish the official baseline.</strong> Get the same version from an official channel, compute its fingerprint the same way, and compare. This is the only step that truly separates &quot;leftover-induced signature conflict&quot; from &quot;repackaged build&quot;.</p>
      <p><strong>Step 3 — Uninstall thoroughly, including associated data.</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb uninstall com.example.app\nadb shell pm uninstall --user 0 com.example.app"}</code></pre>
      <p>Then clear external storage manually:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell rm -rf /sdcard/Android/data/com.example.app"}</code></pre>
      <p><strong>Step 4 — Reboot.</strong> Some signature and UID caches only release fully after a restart. Do not skip this.</p>
      <p><strong>Step 5 — Reinstall and re-verify immediately.</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb install app.apk\nadb shell dumpsys package com.example.app | grep -i signature"}</code></pre>
      <p>Confirm the installed signature matches expectations.</p>
      <p><strong>Step 6 — Continue only if signature and permissions look right.</strong> If everything is clean after a reboot and the signature matches, any remaining issue is a compatibility problem with the package itself — see <Link href="/en/blog/apk-side-load-crash-on-launch-diagnosis" className="text-blue-600 dark:text-blue-400 hover:underline">crash-on-launch diagnosis</Link>.</p>
      <h2>5. When &quot;just reinstall&quot; is the wrong move</h2>
      <p>Reinstall advice persists because it genuinely fixes data corruption. It is useless for:</p>
      <ul className="list-disc pl-6 space-y-1"><li><strong>Signature mismatch</strong> — reinstalling never changes a package's signature.</li><li><strong>OS version or architecture incompatibility</strong> — you need a different build, not a reinstall.</li><li><strong>Policy-restricted permissions</strong> — a system setting issue, not an install issue.</li><li><strong>Clearly identified malware</strong> — drop it, do not reinstall it.</li></ul>
      <p>Put &quot;uninstall and reinstall&quot; back where it belongs: a way to rule out one specific cause, not a universal cure.</p>
      <h2>FAQ</h2>
      <p><strong>Q1: The app is gone from Settings. Isn't that clean?</strong></p>
      <p>No. Settings only reflects installed state, not signature credentials, external storage, or vendor records.</p>
      <p>**Q2: Is <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"adb uninstall"}</code> different from the UI uninstall?**</p>
      <p>Without <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-k"}</code> it behaves much like the UI path, but it lets you target all users explicitly (<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"--user 0"}</code>). Avoid <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-k"}</code> when troubleshooting, since it preserves data.</p>
      <p><strong>Q3: How do I confirm a sharedUserId leftover?</strong></p>
      <p>Check the <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"sharedUserId"}</code> field in <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"dumpsys package"}</code> output and the state of other apps sharing that UID. This is advanced troubleshooting; most users only need to know it affects reinstall evaluation.</p>
      <p><strong>Q4: Is deleting the external storage directory risky?</strong></p>
      <p>Risk is low — it is the app's own directory. Just be careful not to delete other apps' directories under <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Android/data"}</code>.</p>
      <p><strong>Q5: I cleaned everything and it still warns. Why?</strong></p>
      <p>Either the package itself is the issue, or the vendor record cache has not refreshed. Reboot and check once more.</p>
      <p><strong>Q6: Do multi-user or work profiles cause leftovers?</strong></p>
      <p>Yes. An app may be uninstalled for one user while another still holds an install. Check with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"pm list users"}</code> and uninstall per user.</p>
      <p><strong>Q7: Signature verification feels heavy. Is there a simpler check?</strong></p>
      <p>You can compare published hashes and fingerprints, but never rely on filename and size.</p>
      <p><strong>Q8: Permissions changed after reinstall. Is that a leftover?</strong></p>
      <p>Quite possibly — permission records can be tied to the previous install. Do a full uninstall plus reboot, then reinstall and verify.</p>
      <p><strong>Q9: Can I clear leftovers without uninstalling?</strong></p>
      <p>Not at the signature and UID level. Follow the uninstall-plus-reboot sequence.</p>
      <p><strong>Q10: One-line takeaway?</strong></p>
      <p>Use signature fingerprints to separate a leftover artefact from a genuinely bad package — only the former is worth reinstalling.</p>
      <h2>Bottom line</h2>
      <p>&quot;Uninstall and reinstall&quot; is treated as a universal answer to security problems, but it only addresses data corruption. Signature credentials, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"sharedUserId"}</code> associations, external storage directories, and vendor records can all survive, continuing to cause trouble after the reinstall. <strong>Diagnose the leftover first, then decide whether to reinstall</strong> — and the decisive check is not how many times you reinstall, but whether the signature fingerprint matches the official one.</p>
  </>
);

export const enPosts20261201B = [
  {
    slug: "apk-uninstall-reinstall-leftover-security-risks",
    title: "Still Unsafe After Uninstall and Reinstall? Old Signatures, sharedUserId and Leftover Data Are the Real Culprits",
    description: "When an APK misbehaves, the standard advice is 'uninstall it and install it again'. It rarely fixes the problem \u2014 and sometimes makes it worse. Uninstalling does not erase signature credentials, sharedUserId associations, external storage directories, or vendor whitelist records, all of which keep applying when you reinstall. This guide explains what uninstall actually removes, what survives, how leftovers create the exact symptoms people misread as malware, and gives a root-free cleanup and verification workflow with a symptom table and 10 FAQs.",
    date: "2026-12-01",
    readTime: "11 min read",
    tags: ["android", "sideloading", "apk security", "troubleshooting", "adb"],
    content: ARTICLE,
  },
];

export const enPosts20261201BList = toList(enPosts20261201B);
