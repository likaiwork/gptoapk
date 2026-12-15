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
      <h1>APK Won't Install? Check the Device Environment First: 8 Pre-Install Checks (2026)</h1>
      <p>The same APK installs in seconds on a friend's phone, but on yours you get &quot;app not installed,&quot; &quot;not compatible,&quot; or the install button does nothing. Your first instinct is to blame the package — but often <strong>the package is fine and your device environment just doesn't meet a requirement.</strong></p>
      <p>Here are 8 commonly overlooked environment factors, each with a way to check it and what to look for. Run them in order and you'll usually find the answer.</p>
      <h2>1. OS version (minSdkVersion)</h2>
      <p>The APK's manifest declares its minimum Android version. If your device is older, the install is rejected.</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt dump badging app.apk | grep sdkVersion\n# sdkVersion:'24'  → requires Android 7.0+"}</code></pre>
      <p>Compare against your OS version (Settings → About phone). Below that, it won't install — find an older build that supports your version.</p>
      <p><strong>The reverse problem:</strong> a very low <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">targetSdkVersion</code> (e.g., &lt; 23) may install on Android 14+ but behave badly or crash.</p>
      <h2>2. CPU architecture (ABI)</h2>
      <p>Modern APKs often ship per-architecture: <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">arm64-v8a</code>, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">armeabi-v7a</code>, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">x86_64</code>, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">x86</code>. Installing the wrong ABI can cause crashes — or fail outright.</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell getprop ro.product.cpu.abi\n# arm64-v8a"}</code></pre>
      <p>Then check what the package actually contains:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"unzip -l app.apk | grep -E \"^ *[0-9]+.*lib/\""}</code></pre>
      <p>If the only native libs in the APK are <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">x86</code> and your phone is <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">arm64-v8a</code>, it won't work. Most real Android phones are <strong>arm64-v8a</strong>; emulators are usually <strong>x86_64</strong>.</p>
      <h2>3. Storage space</h2>
      <p>&quot;App not installed&quot; often has the most frustrating cause: not enough room. The system needs space to unpack, verify, and write — <strong>often several times the APK's size.</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell df -h /data"}</code></pre>
      <p>If free space is less than 3–5× the package size, clean up first.</p>
      <h2>4. &quot;Install unknown apps&quot; permission</h2>
      <p>Since Android 8.0 there's no global &quot;allow unknown sources&quot; toggle — it's <strong>per source app</strong>. Whether you downloaded via browser, file manager, or a chat app, that specific app needs the permission.</p>
      <p>Path: Settings → Apps → Special app access → Install unknown apps → pick the source app → Allow.</p>
      <p><strong>Symptom:</strong> tapping the APK does nothing or shows &quot;install blocked.&quot;</p>
      <h2>5. Device admin / work profile restrictions</h2>
      <p>Installs can be blocked by the package's own <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">deviceAdmin</code> declaration, an MDM policy, a work profile, or parental controls.</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell dumpsys device_policy | grep -i admin"}</code></pre>
      <p>If a device administrator is restricting installs, remove that restriction in Settings → Security → Device admin apps, or sign out of the work profile account.</p>
      <h2>6. Multiple users / work profile</h2>
      <p>A device can have several users (guest, work profile, system user). <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">adb install</code> targets the <strong>primary user</strong> by default — if you're looking in the work profile, the app won't be there.</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell pm list users\n# UserInfo{0:Owner:13}  UserInfo{10:Work profile:30}"}</code></pre>
      <p>To install for a specific user:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb install --user 0 app.apk"}</code></pre>
      <h2>7. Install location policy</h2>
      <p>Some packages declare an internal- or external-only install location that conflicts with a system policy. Check Developer options for install location settings.</p>
      <h2>8. Signature conflict</h2>
      <p>Not strictly &quot;environment,&quot; but easy to confuse with the above: <strong>same package name, different signature</strong>.</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell pm dump com.example.app | grep -i sign"}</code></pre>
      <p>If the new APK's signature differs from the installed version, overwrite install fails with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_UPDATE_INCOMPATIBLE</code>. That's not an environment issue — it's a signature conflict, and the only fix is uninstalling the old version, which <strong>loses data</strong>.</p>
      <h2>Quick adb cheat sheet</h2>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb install -r app.apk                # overwrite install (keeps data)\nadb install -r -d app.apk             # allow downgrade, keeps data\nadb install --user 0 app.apk          # install to a specific user\nadb shell pm list users               # list users\nadb shell getprop ro.product.cpu.abi  # CPU architecture\nadb shell df -h /data                 # free space\naapt dump badging app.apk             # minSdk / ABI / package name"}</code></pre>
      <h2>Pre-install checklist</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>[ ] OS version ≥ the APK's minSdk</li>
        <li>[ ] CPU ABI matches the package's <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">lib/</code> directories</li>
        <li>[ ] Free storage ≥ 3–5× the APK size</li>
        <li>[ ] Source app is allowed to &quot;install unknown apps&quot;</li>
        <li>[ ] No device admin / MDM install restriction</li>
        <li>[ ] You're installing to the right user (primary vs. work profile)</li>
        <li>[ ] No install-location policy conflict</li>
        <li>[ ] Signature matches any already-installed version of the same package</li>
      </ul>
      <h2>Bottom line</h2>
      <p>When an APK won't install, <strong>&quot;the file is corrupt&quot; is rarely the answer</strong> — an unmet environment requirement is far more common. Walk through &quot;OS version → ABI → storage → permission → restrictions → user → location → signature&quot; and you'll pin down most install failures in about thirty seconds.</p>
  </>
);

export const enPosts20261215B = [
  {
    slug: "apk-install-environment-check",
    title: "APK Won't Install? Check the Device Environment First: 8 Pre-Install Checks (2026)",
    description: "The same APK installs fine on someone else's phone but yours says 'not compatible,' fails with 'app not installed,' or does nothing when you tap install. Often the package is fine — the device environment is the problem. Here are 8 factors people overlook (minSdk, CPU ABI, storage, unknown sources, device admin, multi-user, install location, signature conflict) with commands to check each.",
    date: "2026-12-15",
    readTime: "13 min read",
    tags: ["APK install", "Android tips", "install failed", "troubleshooting"],
    content: ARTICLE_A,
  },
];

export const enPosts20261215BList = toList(enPosts20261215B);
