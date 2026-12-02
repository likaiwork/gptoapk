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
      <p>You install the exact same APK — same file, transferred the same way — on two Android phones. On phone A, the permission screen shows camera, location and SMS. On phone B, those permissions are gone, or new ones appear that weren&apos;t there before. The immediate fear: <em>was this package tampered with? Did I download a fake?</em></p>
      <p>Here&apos;s the conclusion up front: <strong>when the same APK shows different permissions on different devices, it is almost never the package. It&apos;s the way the OS translates and presents permissions.</strong> This article explains why the lists differ, how to actually verify the package, and when a difference is worth worrying about.</p>
      <p>If you haven&apos;t confirmed the package is even trustworthy yet, start with <Link href="/en/blog/apk-download-safety-full-workflow" className="text-blue-600 dark:text-blue-400 hover:underline">the complete download safety check</Link>.</p>

      <h2>1. The permission list is not part of the APK — it&apos;s a translation</h2>
      <p>What physically exists inside an APK is the <code>&lt;uses-permission&gt;</code> and <code>&lt;uses-permission-sdk-23&gt;</code> declarations in <code>AndroidManifest.xml</code>. These are fixed properties of the file and identical on every device.</p>
      <p>But the &quot;permission list&quot; you see in Settings → Apps → Permissions is <strong>not</strong> that raw list. It&apos;s the system <em>interpreting</em> those declarations according to the current Android version, protection levels, the app&apos;s <code>targetSdk</code>, and OEM customizations. Different interpreters produce different screens.</p>
      <p>So keep these two separate: the APK file is fixed, verifiable by hash and signature; the permission screen is dynamic and varies by OS and OEM.</p>

      <h2>2. The five real reasons permission lists differ</h2>
      <h3>Reason 1: Permission grouping and auto-grant rules change across versions</h3>
      <p>Android has managed permissions in groups since 6.0, with finer control since Android 10. An app declaring <code>READ_EXTERNAL_STORAGE</code> gets granted at install on Android 9 and older; on Android 13+, storage access is split into <code>READ_MEDIA_IMAGES</code>, <code>READ_MEDIA_VIDEO</code>, etc., and the old declaration may not apply — so it won&apos;t appear. <strong>The permission wasn&apos;t deleted — the OS switched to a different model.</strong></p>
      <h3>Reason 2: maxSdkVersion makes permissions vanish on newer devices</h3>
      <p>Lots of apps declare permissions with a ceiling: <code>&lt;uses-permission android:name=&quot;android.permission.READ_EXTERNAL_STORAGE&quot; android:maxSdkVersion=&quot;32&quot; /&gt;</code>. On Android 13+ devices the declaration is ignored — and won&apos;t be shown. Same package: visible on the old phone, absent on the new one.</p>
      <h3>Reason 3: OEM rejection and whitelisting of sensitive permissions</h3>
      <p>Chinese OEM ROMs (MIUI/HyperOS, ColorOS, OriginOS, HarmonyOS, etc.) add their own controls over SMS, call logs, background autostart, overlays and accessibility. Some automatically reject certain high-risk permissions at install; some split permissions into &quot;Other permissions,&quot; &quot;Special access,&quot; or &quot;Advanced&quot; pages; some maintain an app whitelist, showing a different set inside vs. outside it.</p>
      <h3>Reason 4: Only runtime-requested permissions become toggles</h3>
      <p>Under the runtime permission model, only permissions the app actually requested via <code>requestPermissions()</code> appear as a toggle. Declared-but-never-requested permissions may show as &quot;not granted&quot; or be hidden. Two phones with different usage histories can display different lists.</p>
      <h3>Reason 5: Work Profile, multi-user, and dual-app containers</h3>
      <p>In app cloning, Work Profile, or multi-user setups, the same package has multiple independent permission states. What you see in the &quot;main user&quot; may differ from what you see inside the clone.</p>

      <h2>3. How to verify the package itself</h2>
      <p>Since the permission screen is unreliable, judge tampering by the package&apos;s <strong>fixed, verifiable properties</strong> — not the UI. Three hard checks:</p>
      <ul>
        <li><strong>File hash</strong> — compute with <code>sha256sum</code> / <code>certutil -hashfile</code> and compare to the official value. Matching hash = byte-identical file.</li>
        <li><strong>Signature fingerprint</strong> — use <code>apksigner verify --print-certs</code> to read the certificate&apos;s SHA-256 fingerprint and compare to the official developer cert. Matching signature = not repackaged.</li>
        <li><strong>Package name and version</strong> — check <code>aapt dump badging</code>.</li>
      </ul>
      <p>If all three match, <strong>the package is safe</strong> no matter how different the permission lists look. See <Link href="/en/blog/apk-signature-verification-tutorial" className="text-blue-600 dark:text-blue-400 hover:underline">the APK signature verification tutorial</Link> for signature comparison.</p>

      <h2>4. When a permission difference is genuinely suspicious</h2>
      <ul>
        <li>An old phone shows a high-version sensitive permission that should be capped by <code>maxSdkVersion</code> — check whether the package was modified.</li>
        <li>Two same-model phones where one has a sensitive permission and the other has none at all — first rule out different patch levels, then suspect the package.</li>
        <li>Permission counts differ but hash and signature match — it&apos;s OS/OEM interpretation; safe to proceed.</li>
        <li>An app demands accessibility, device admin, or overlay permissions and the source is unclear — don&apos;t grant regardless of what the screen shows.</li>
      </ul>
      <p>Rule: <strong>verify hash and signature first, argue about permissions later.</strong></p>

      <h2>5. How to compare permissions &quot;on the same ruler&quot;</h2>
      <ol>
        <li><strong>Read the manifest directly</strong>: <code>aapt dump permissions app.apk</code> is device-independent.</li>
        <li><strong>Use phones on the same major Android version</strong> — differences shrink dramatically.</li>
        <li><strong>Compare &quot;actually granted,&quot; not &quot;declared.&quot;</strong></li>
        <li><strong>Check the special-access pages</strong> — overlays, autostart, background limits are often separated.</li>
      </ol>

      <h2>FAQ</h2>
      <p><strong>Q1: Same APK shows different permissions on different phones — is it tampered?</strong></p>
      <p>Almost never. The permission screen is a translation based on OS version and OEM policy. Verify with hash and signature.</p>
      <p><strong>Q2: Why do some permissions disappear entirely on a newer phone?</strong></p>
      <p>Usually <code>maxSdkVersion</code> caps, version-based splitting, or OEM rejection of high-risk permissions.</p>
      <p><strong>Q3: Hash and signature match but permissions still differ — is it safe?</strong></p>
      <p>Yes. A matching hash means a byte-identical file; a matching signature means no repackaging.</p>
      <p><strong>Q4: How do I see what permissions the package truly declares?</strong></p>
      <p>Run <code>aapt dump permissions filename.apk</code>.</p>
      <p><strong>Q5: My OEM hid a permission somewhere — where do I look?</strong></p>
      <p>Settings → Apps → Permission manager → Other / Special access.</p>
      <p><strong>Q6: Can I force the lists to match exactly?</strong></p>
      <p>No — OS version and OEM policy drive the display.</p>
      <p><strong>Q7: A sideloaded app wants accessibility/device-admin — should I grant it?</strong></p>
      <p>Never for an unclear source. Those permissions give total device control.</p>
      <p><strong>Q8: How do I quickly check hash and signature?</strong></p>
      <p>Hash via <code>sha256sum</code> / <code>shasum -a 256</code> / <code>certutil -hashfile</code>; signature via <code>apksigner</code>.</p>
      <p><strong>Q9: Why does the clone/dual-app show yet another permission state?</strong></p>
      <p>Clones are separate containers with independent permissions — normal.</p>
      <p><strong>Q10: If two of three checks pass but permissions look odd, should I uninstall?</strong></p>
      <p>If hash and signature both pass, the package is safe; don&apos;t uninstall over a display difference.</p>

      <h2>Bottom line</h2>
      <p>&quot;Same APK, different permissions&quot; is almost always over-panicked. Remember: <strong>the APK file is fixed; the permission screen is dynamically translated.</strong> Judge safety with the two hard rulers — hash and signature — not a soft indicator that changes with the environment.</p>
  </>
);

export const enPosts20261202A = [
  {
    slug: "same-apk-different-permission-lists-two-phones",
    title: "Same APK, Different Permission Lists on Two Phones? It's Android Version and OEM Policy, Not a Modified Package",
    description: "Install the exact same APK on two Android phones and the permission list can look completely different — one shows SMS access, the other doesn't. This almost never means the package was tampered with. Permission screens are dynamically translated from the manifest using the OS version, protection levels, targetSdk and OEM policy. This guide explains the five real causes of permission display differences, how to verify the package itself with hash and signature (the only reliable test), when a difference is genuinely suspicious, and gives 10 FAQs.",
    date: "2026-12-02",
    readTime: "10 min read",
    tags: ["android", "sideloading", "apk security", "permissions", "troubleshooting"],
    content: ARTICLE,
  },
];

export const enPosts20261202AList = toList(enPosts20261202A);
