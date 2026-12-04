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
      <p>The biggest misunderstanding about APK safety is thinking that picking a reputable site is the end of the story. In reality, <strong>the site only shapes the odds — what actually keeps you safe is what you do with the file after you have it</strong>. This guide gives you an executable verification flow: file type, hash, signature, package name, and permissions, each with the exact command. Follow it and most tampered or repackaged builds never make it to the install screen.</p>
      <h2>Why "choose a good site" isn't enough</h2>
      <p>Even well-known sites carry three practical risks:</p>
      <ul>
        <li><strong>Aggregated uploads</strong> — packages come from many uploaders with uneven review;</li>
        <li><strong>Incentive downloaders</strong> — the big "download now" button may lead to an ad redirect, not the real file;</li>
        <li><strong>Repackaging</strong> — someone unpacks the original, injects ad or analytics SDKs, re-signs with their own certificate, and republishes. It installs normally, but behaves differently.</li>
      </ul>
      <p>So the right mindset is: <strong>verify the package itself after downloading from any site</strong>. Safety = site trust + package verification. Two layers, not one.</p>
      <h2>Step 1: Confirm you got a real file</h2>
      <p>Check the name and size first. Useful patterns:</p>
      <ul>
        <li>The official package name and version are usually in the filename, e.g. <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">com.example.app_1.2.3.apk</code>;</li>
        <li>Red flags: <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">xxx_mod.apk</code>, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">xxx_premium.apk</code>, size wildly smaller or larger than usual, or an <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.apk.zip</code> / <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">.exe</code> extension.</li>
      </ul>
      <p>Use <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">file</code> to confirm the format:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"file com.example.app.apk\n# expected: Zip archive data, at least v2.0 to extract"}</code></pre>
      <p>If <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">file</code> says anything other than a ZIP archive (e.g. HTML), you downloaded a webpage or an error/interstitial page, not an APK.</p>
      <h2>Step 2: Compute a hash and compare to the source</h2>
      <p>A hash proves the file hasn't been altered. SHA-256 is standard:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"# macOS / Linux\nshasum -a 256 com.example.app.apk\n# or\nsha256sum com.example.app.apk"}</code></pre>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"# Windows PowerShell\nGet-FileHash com.example.app.apk -Algorithm SHA256"}</code></pre>
      <p>You get a 64-character hex string. If the official site, GitHub Release, or developer page publishes a SHA-256, compare it character by character — <strong>not one character can differ</strong>. If there's no official hash, at least record this value so you can later tell if the same version was swapped.</p>
      <h2>Step 3: Verify the signature (the most important step)</h2>
      <p>Every installable APK must be digitally signed. A repackager can only re-sign with their own certificate, so <strong>the signature is the single best way to spot a modified build</strong>.</p>
      <p>Check the certificate:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"# requires JDK or Android SDK Build-Tools\napksigner verify --print-certs com.example.app.apk\n# or the older tool\nkeytool -printcert -jarfile com.example.app.apk"}</code></pre>
      <p>Look at two things:</p>
      <ul>
        <li><strong>DN (certificate subject)</strong> — should be a company name, e.g. <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">CN=Google Inc.</code>; blank, random, or a personal name is suspicious;</li>
        <li><strong>SHA-256 fingerprint</strong> — compare to the certificate fingerprint the developer publishes.</li>
      </ul>
      <p>The reliable comparison: take an APK you *trust* to be the official build, compute its fingerprint with the same command, and confirm it matches. A mismatch means it was signed by a different party — very high risk.</p>
      <p>Tip: <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner</code> is stricter than <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">keytool</code> and handles v2/v3/v4 signature schemes. Old <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">keytool</code> can give misleading results on newer signing; prefer <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner</code>.</p>
      <h2>Step 4: Verify the package name (to catch impersonators)</h2>
      <p>Some malicious packages copy the icon and name of a popular app but use a different package name. Check before installing:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"aapt dump badging com.example.apk | grep package:\n# output: package: name='com.example.app' versionCode='123' versionName='1.2.3'"}</code></pre>
      <p>The <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">name=</code> value should match exactly what you expect — <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">com.example.app</code> and <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">com.example.app.pro</code> are entirely different apps. Display names can be faked; package names can't.</p>
      <h2>Step 5: Read the permissions (before you install)</h2>
      <p>Permissions are the app's statement of intent. Dump them:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded overflow-x-auto text-sm my-4"><code>{"aapt dump permissions com.example.apk"}</code></pre>
      <p>Compare "what it asks for" to "what it should need":</p>
      <ul>
        <li>A flashlight app requesting contacts, SMS, and location? Clearly wrong;</li>
        <li>A single-player game requesting background location, boot-start, and accessibility service? Be cautious — accessibility permissions are frequently abused for clickjacking;</li>
        <li>A normal utility usually needs storage, camera (for scanning), and network only.</li>
      </ul>
      <p>Also check <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">targetSdkVersion</code> via <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">aapt dump badging</code>. A very low target SDK usually means an abandoned app — poor compatibility and security.</p>
      <h2>Three post-install checks</h2>
      <p>Installing isn't the finish line. Two more minutes:</p>
      <ol>
        <li><strong>Review granted permissions</strong> — Settings → Apps → Permissions, confirm nothing sensitive was quietly granted;</li>
        <li><strong>Watch background behavior</strong> — the built-in data usage and battery stats reveal unusual background activity;</li>
        <li><strong>Verify installed-app signature</strong> — tools like MT Manager or AppCheck show the signature of installed apps for comparison.</li>
      </ol>
      <h2>Quick reference</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Step</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Command</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Pass criterion</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">1 File</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">file</code>, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">ls -lh</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">ZIP type, sensible size</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">2 Hash</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">shasum -a 256</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Matches official</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">3 Signature</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner verify --print-certs</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Certificate DN and fingerprint match</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">4 Package</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">aapt dump badging</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">package: name=</code> matches</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">5 Permissions</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">aapt dump permissions</code></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Permissions match function</td></tr></tbody></table></div>
      <h2>Common mistakes</h2>
      <ul>
        <li><strong>"My antivirus scanned it, so it's fine"</strong> — mobile AV misses many new or low-severity injections; signature comparison is more reliable;</li>
        <li><strong>"If it installs, it's safe"</strong> — repackaged builds install perfectly; that's the disguise;</li>
        <li><strong>"It's from an official store, so it's definitely safe"</strong> — stores can host impersonators too; checking package name and developer is still good practice;</li>
        <li><strong>"Same hash = clean"</strong> — a hash proves integrity, not innocence; it must be compared to a hash from a <strong>trusted</strong> source.</li>
      </ul>
      <h2>Summary</h2>
      <p>The skeleton of APK safety is simple: <strong>is the file real → was it altered (hash) → who signed it (signature) → is it the right app (package name) → what does it want (permissions)</strong>. Run these five steps and the vast majority of injected, impersonating, and repackaged builds can't hide. Five minutes now beats a cleanup later.</p>
  </>
);

export const enPosts20261204A = [
  {
    slug: "how-to-safely-download-apk-files-on-android",
    title: "How to Safely Download APK Files on Android: 5 Verification Steps (with Commands)",
    description: "Downloading an APK is the easy part — the real question is whether the file you got is clean. This guide walks through a 5-step verification flow you can run on any APK: file type, SHA-256 hash, signature certificate, package name, and declared permissions. Every step includes the exact command, plus the three risks that make 'pick a good site' insufficient and the mistakes people make when trusting antivirus or 'it installed fine'.",
    date: "2026-12-04",
    readTime: "9 min read",
    tags: ["android", "apk security", "sideloading", "apk download", "guide"],
    content: ARTICLE,
  },
];

export const enPosts20261204AList = toList(enPosts20261204A);
