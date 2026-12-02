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
      <p>One of the most maddening errors when sideloading an APK is the near-zero-information &quot;App not installed.&quot; You can see dozens of GB free, confirm the file ends in <code>.apk</code>, reboot twice — and it still won&apos;t install, with no error code.</p>
      <p>This article lays out the nine most common real causes behind &quot;App not installed,&quot; each with a way to confirm it and a fix, then an ordered troubleshooting flow so you start with the likeliest cause instead of guessing.</p>
      <p>If you haven&apos;t verified the package itself yet, start with <Link href="/en/blog/apk-download-safety-full-workflow" className="text-blue-600 dark:text-blue-400 hover:underline">the complete download safety check</Link>.</p>

      <h2>First, understand it&apos;s a catch-all</h2>
      <p>Android&apos;s <code>PackageInstaller</code> returns a specific error code when an install fails. But many system UI layers translate all those codes into one tidy &quot;App not installed,&quot; hiding the truth. So <strong>seeing &quot;App not installed&quot; doesn&apos;t mean the cause is simple — it means the UI swallowed the details.</strong> You have to force them out with real diagnostics.</p>

      <h2>1. Signature conflict (the hidden serial killer)</h2>
      <p><strong>Why</strong>: Android won&apos;t let two apps with different signatures share a package name. If you previously installed the same app from another source (Play Store, another app store) and now overwrite it with a sideloaded build, the signatures won&apos;t match and the system refuses.</p>
      <p><strong>Fix</strong>: Uninstall the old version, then install the new package; or compare the two packages&apos; certificate fingerprints with <code>apksigner verify --print-certs</code>. Details: <Link href="/en/blog/apk-apk-signature-verification-failed-fix" className="text-blue-600 dark:text-blue-400 hover:underline">signature verification failure fix</Link>.</p>

      <h2>2. Same version or a downgrade</h2>
      <p><strong>Why</strong>: By default Android won&apos;t let a lower <code>versionCode</code> overwrite a higher one, and may reject a same-version reinstall. An invalid versionCode shows as &quot;App not installed.&quot;</p>
      <p><strong>Fix</strong>: Allow downgrade with <code>adb install -r -d pkg.apk</code> (<code>-d</code> permits downgrade), or uninstall first. See <Link href="/en/blog/apk-same-version-reinstall-versioncode-explain" className="text-blue-600 dark:text-blue-400 hover:underline">same version reinstall and versionCode</Link>.</p>

      <h2>3. Manifest incompatible with the OS</h2>
      <p>Rarely, a package declares permissions or SDK config the current OS doesn&apos;t support, failing install validation. Fix: use a build matching your Android version, or upgrade the device.</p>

      <h2>4. Not total free space — /data partition space</h2>
      <p>People look at &quot;40 GB free,&quot; but apps install into the <code>/data</code> partition. If <code>/data</code> is full, you still get &quot;App not installed.&quot; Installation also needs temporary space to unpack.</p>
      <p><strong>Confirm</strong>: <code>adb shell df -h /data</code>. <strong>Fix</strong>: Clear <code>/data</code>, leaving at least twice the APK size free.</p>

      <h2>5. Install location: internal vs. SD card</h2>
      <p>Some apps are forced to external storage (SD card). If your card is dead, removed, or in an unsupported format, install fails. Fix: insert a working card, or switch the default install location back to internal storage. See <Link href="/en/blog/android-app-install-location-internal-vs-sd-card" className="text-blue-600 dark:text-blue-400 hover:underline">install to internal or SD card</Link>.</p>

      <h2>6. minSdk mismatch (OS too new or too old)</h2>
      <p>The package declares a <code>minSdkVersion</code>; if your device is below it, install fails. Very old packages can also be rejected on new systems. <strong>Confirm</strong>: <code>aapt dump badging pkg.apk | grep sdkVersion</code>. See <Link href="/en/blog/android-apk-compatibility-check-sdk-abi-density" className="text-blue-600 dark:text-blue-400 hover:underline">APK compatibility check (SDK/ABI/density)</Link>.</p>

      <h2>7. Held by device admin or Work Profile</h2>
      <p>If an app is set as a device administrator, installed in a Work Profile, or opened in a clone, normal uninstall/overwrite is blocked. Fix: deactivate device admin, or exit the Work Profile/clone before installing.</p>

      <h2>8. Corrupt package (incomplete download)</h2>
      <p>An interrupted download or truncated transfer leaves the APK tail missing; parsing fails and reports &quot;App not installed.&quot; The hash will not match. Fix: download again completely. See <Link href="/en/blog/apk-downloaded-file-is-html-not-apk-diagnosis" className="text-blue-600 dark:text-blue-400 hover:underline">downloaded file is HTML not APK</Link>.</p>

      <h2>9. Security control / antivirus blocking</h2>
      <p>Some OEM security centers, enterprise MDM, or third-party antivirus intercept &quot;risky&quot; apps at the install moment, sometimes with no prompt. Fix: after confirming the package is trustworthy, whitelist the source, or disable &quot;install protection&quot; during install (then re-enable it).</p>

      <h2>An ordered troubleshooting flow</h2>
      <ol>
        <li><strong>Verify package integrity first</strong>: compare hash to official (rules out #8)</li>
        <li><strong>Check for signature conflict</strong>: was the same package name installed before? (rules out #1)</li>
        <li><strong>Check version</strong>: downgrade / same version? (rules out #2, #6)</li>
        <li><strong>Check /data space</strong>: <code>adb shell df -h /data</code> (rules out #4)</li>
        <li><strong>Confirm install location / SD card</strong> (rules out #5)</li>
        <li><strong>Check device admin / Work Profile / clone</strong> (rules out #7)</li>
        <li><strong>Temporarily disable security blocking</strong> (rules out #9)</li>
        <li><strong>If still stuck, use adb</strong>: <code>adb install -r -d pkg.apk</code> — adb prints the real error code</li>
      </ol>
      <p>For what specific error codes mean, see <Link href="/en/blog/apk-install-failed-troubleshooting" className="text-blue-600 dark:text-blue-400 hover:underline">APK install failed troubleshooting</Link>.</p>

      <h2>Why you should really use adb to get the true error</h2>
      <p>The system UI swallows information; <code>adb install</code> returns the error code verbatim, e.g. <code>INSTALL_FAILED_UPDATE_INCOMPATIBLE</code> (signature conflict), <code>INSTALL_FAILED_VERSION_DOWNGRADE</code> (downgrade), <code>INSTALL_FAILED_INSUFFICIENT_STORAGE</code> (out of space), <code>INSTALL_FAILED_INVALID_APK</code> (corrupt), <code>INSTALL_FAILED_OLDER_SDK</code> (below minSdk). With the concrete code, 90% of problems are pinpointed on the spot.</p>

      <h2>FAQ</h2>
      <p><strong>Q1: &quot;App not installed&quot; but storage is clearly enough — why?</strong></p>
      <p>Possibly /data is full, or the real cause is a signature conflict/downgrade/corrupt package that the UI collapsed into this message. Use adb to see the real code.</p>
      <p><strong>Q2: Fastest way to know the real cause?</strong></p>
      <p>Run <code>adb install pkg.apk</code>; it prints the specific error code.</p>
      <p><strong>Q3: Installed from the store before, now sideload won&apos;t install?</strong></p>
      <p>Classic signature conflict. Uninstall the old version, then install the new package.</p>
      <p><strong>Q4: Downgrade install says not installed?</strong></p>
      <p><code>adb install -r -d pkg.apk</code> (<code>-d</code> permits downgrade), or uninstall first.</p>
      <p><strong>Q5: How to confirm a corrupt package?</strong></p>
      <p>Compare the hash to the official value or check file size; a mismatch means an incomplete download.</p>
      <p><strong>Q6: Clone/Work Profile and won&apos;t install?</strong></p>
      <p>Clones and Work Profiles are separate containers that often block overwrites. Exit them or operate inside the right container.</p>
      <p><strong>Q7: Can I tell if security software blocked it?</strong></p>
      <p>Not always with a prompt. Temporarily disable install protection, retry, and check the security-center log.</p>
      <p><strong>Q8: Does an SD card affect installing?</strong></p>
      <p>Yes. If an app is pinned to external storage and the card is unavailable, install fails.</p>
      <p><strong>Q9: Why can&apos;t an old phone install a new app?</strong></p>
      <p>Usually the <code>minSdkVersion</code> exceeds the device&apos;s OS version; find a matching build.</p>
      <p><strong>Q10: Is there one trick that fixes everything?</strong></p>
      <p>No, but &quot;verify the hash, then run adb for the real error code&quot; solves the vast majority of cases.</p>

      <h2>Bottom line</h2>
      <p>&quot;App not installed&quot; is the least useful error because it hides the real cause. Don&apos;t guess against that one string — work through the nine causes above in order, especially the step of <strong>using adb to force out the real error code</strong>. Most &quot;mysteriously won&apos;t install&quot; cases resolve immediately once you see what the system was actually refusing.</p>
  </>
);

export const enPosts20261202B = [
  {
    slug: "app-not-installed-but-plenty-of-space-nine-causes",
    title: "App Not Installed But You Have Plenty of Space? Nine Real Causes and How to Narrow Them Down",
    description: "The 'App not installed' error is the most useless message Android shows — it hides the real cause behind a generic string. Plenty of storage, a valid .apk, a reboot, and it still fails. This guide breaks down nine real causes (signature conflict, downgrade, /data partition full, SD card, minSdk mismatch, device admin/Work Profile, corrupt download, security blocking), each with a way to confirm it, plus an ordered troubleshooting flow and why running `adb install` to surface the real error code is the single most effective step. Includes 10 FAQs.",
    date: "2026-12-02",
    readTime: "11 min read",
    tags: ["android", "sideloading", "apk install", "troubleshooting", "adb"],
    content: ARTICLE,
  },
];

export const enPosts20261202BList = toList(enPosts20261202B);
