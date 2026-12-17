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
      <p>Part one covered the six-layer checklist. Part two covered the silent hops between browser and file manager. This post handles the last high-frequency case: <strong>the file was never modified in transit — the &quot;official&quot; site you used is a mirror, or what you downloaded is a repacked build with the same package name and version but a different signer.</strong> The SHA-256 matches the number on the page, your browser doesn't block it, and nothing looks wrong on screen.</p>
      <p>Here are three reproducible detection methods plus a comparison table. All of it runs locally.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">1. Three kinds of fake-official</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Type</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Signature</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Risk</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">What catches it</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Clean mirror (relays the real APK)</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">unchanged</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Low–medium</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">hash comparison</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Repacked (resigned + payload added)</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2"><strong>different</strong></td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">High</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">certificate fingerprint</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Same-name impostor (a different app entirely)</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">new, versionCode differs</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">High</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">package + versionCode + signer</td></tr></tbody>
      </table></div>
      <p>Most guides only tell you to compare hashes. That catches type 1 and is <strong>nearly useless against types 2 and 3</strong> — because the distributor usually publishes the hash of *their own* modified build.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">2. Method 1: the identity triplet (package, versionCode, signer)</h2>
      <p>These three fields together are an APK's identity. Any one alone is not enough.</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"AAPT=$ANDROID_HOME/build-tools/35.0.0/aapt2\n$AAPT dump badging app.apk | grep -E \"^package:|sdkVersion|targetSdkVersion\"\napksigner verify --print-certs app.apk | grep -E \"SHA-256|DN\""}</code></pre>
      <p>Decision rules:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"package"}</code> matches the official one, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"versionCode"}</code> matches the release record → <strong>still not enough</strong>. Check the signer.</li>
        <li><strong>Certificate SHA-256 fingerprint matches the official value</strong> → trustworthy.</li>
        <li>Same package name, different certificate → repacked. Delete it.</li>
      </ul>
      <p>A very common mistake: <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"keytool -printcert -jarfile app.apk"}</code> only reads the V1 signing block. If the APK is signed only with V2/V3, that command can print nothing and people conclude &quot;no signature, must be fine.&quot; Use <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner"}</code> instead. Checking only V1 is equivalent to not checking.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">3. Method 2: look for files that shouldn't be there</h2>
      <p>Repacks almost always inject something the original doesn't ship:</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"unzip -l app.apk | grep -iE \"\\.jar$|\\.dex$|assets/.*\\.(apk|zip|bin)$|lib/.*\\.so$\" | head -40\nunzip -l app.apk | tail -1"}</code></pre>
      <p>Signals worth worrying about:</p>
      <ol className="list-decimal pl-6 space-y-1">
        <li><strong><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".jar"}</code> or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".dex"}</code> files under <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"assets/"}</code></strong> in addition to the normal <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"classes*.dex"}</code> — a classic shell/packer or plugin payload carrier.</li>
        <li><strong><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".so"}</code> files under <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"lib/"}</code> that the vendor never shipped</strong> — native-layer injection, effectively invisible to an average user.</li>
        <li><strong>Unexpected certificate files in <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"META-INF/"}</code></strong> — multiple signing blocks or nonstandard signing.</li>
        <li><strong>Another <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".apk"}</code> or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".zip"}</code> inside <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"assets/"}</code></strong> — a second-stage payload.</li>
      </ol>
      <p>Then compare the totals against the official release:</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"unzip -l app.apk | tail -1   # file count + uncompressed size"}</code></pre>
      <p>A noticeably larger file count (hundreds of extra entries) or expanded size means it was tampered with.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">4. Method 3: read the signing scheme report</h2>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"apksigner verify --verbose --print-certs app.apk"}</code></pre>
      <p>Look at:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Verified using v1/v2/v3/v4 scheme"}</code> — a modern APK should verify on at least v2. <strong>V1 only</strong>, or everything disabled, is an old build or a stripped signature.</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Number of signers: 1"}</code> — more than one signer means joint signing; verify provenance.</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"WARNING: META-INF/... not protected by signature"}</code> — a file exists outside the signed coverage, meaning content could be appended.</li>
      </ul>
      <p>Also compare the two different values:</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"apksigner verify --print-certs app.apk | grep -i \"SHA-256\"   # signer identity\nshasum -a 256 app.apk                                        # file integrity"}</code></pre>
      <p><strong>File hash answers &quot;was this file altered?&quot; Certificate fingerprint answers &quot;who produced it?&quot;</strong> You need both.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">5. Reading a mirror site: from domain to download chain</h2>
      <p>Even if the mirror serves the genuine APK, its wrapper may not. Three commands:</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"# 1. full redirect chain and final source\ncurl -sIL \"https://example-mirror.com/app.apk\" | grep -iE \"^(HTTP/|location:|content-length:)\"\n\n# 2. headers revealing CDN / object storage relay\ncurl -sI \"https://example-mirror.com/app.apk\" | grep -iE \"server|x-cache|via\"\n\n# 3. compare against the official hash\nshasum -a 256 downloaded.apk"}</code></pre>
      <p>Heuristics:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Final <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"location"}</code> host differs from the advertised host → unknown source, don't download yet.</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"content-length"}</code> differs from the official build by several MB → something was added.</li>
        <li>The page's &quot;official hash&quot; has no independent source (GitHub Release, vendor page, forum sticky) → treat as unverified.</li>
      </ul>
      <h2 className="text-2xl font-bold mt-10 mb-4">6. The 60-second self-check</h2>
      <p>Run in order; stop at the first failure.</p>
      <ol className="list-decimal pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"package"}</code> matches official? (No → discard)</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"versionCode"}</code> matches the release record? (No → discard)</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner verify --print-certs"}</code> SHA-256 matches official? (No → discard)</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"unzip -l"}</code> shows no stray <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".jar"}</code>, nested <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".apk"}</code>, or extra <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".so"}</code>? (Yes shows → discard)</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner verify --verbose"}</code> reports v2/v3 and no unprotected files? (No → treat as untrusted)</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"shasum -a 256"}</code> matches the official published value? (No → discard)</li>
      </ol>
      <p>Passing all six still earns you a habit: keep the installer file somewhere so you can re-verify later, and don't enable auto-install for anything beyond what you chose.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">7. FAQ</h2>
      <p><strong>The official source doesn't publish a hash. Now what?</strong> Cross-check two independent channels: the checksums in the official GitHub Release and the signing fingerprint published by the vendor/support page. If neither exists, prefer the Play Store or vendor store build.</p>
      <p><strong>If the signature matches, is it automatically safe?</strong> It means the package came from a trusted producer. It doesn't protect against a compromised producer (supply-chain). Use release records, channel provenance, and a sandboxed trial install to reduce that residual risk.</p>
      <p><strong>The hash on the download page matches the file I got. Why is that still a trap?</strong> Because the mirror published the hash of *its own* modified build. A hash proves the file didn't change in transit. It doesn't prove who built it. Always pair it with the certificate fingerprint.</p>
      <p><strong>I only have a phone, no computer. Can I still check?</strong> Yes — use an APK analysis app that displays the signing certificate fingerprint, or inspect the signature details your installer shows before confirming. Otherwise, stick to the official store build.</p>
      <p><strong>Is V1-only signing a problem?</strong> V1-only means an older build with weaker covered scope, and content can be appended more easily. For an APK from an unknown source, treat it as a high-risk signal.</p>
  </>
);

export const enPosts20261217A = [
  {
    slug: "apk-download-safety-mirror-site-repack-detection",
    title: "APK Download Safety Check, Part 3: Spotting Mirror Sites, Repacked APKs, and Same-Name Impostors (2026)",
    description: "Part one was the six-layer checklist, part two was the browser-to-file-manager gap. This one covers the case nobody checks: the package was never modified in transit — the 'official' site is a mirror, or the file is a repacked build with the same package name and version but a different signer. Includes three copy-paste detection methods (package/versionCode/certificate fingerprint, unzip -l anomaly scan, apksigner scheme check) and a 60-second checklist.",
    date: "2026-12-17",
    readTime: "12 min read",
    tags: ["Android", "APK", "Security", "Sideloading"],
    content: ARTICLE,
  },
];

export const enPosts20261217AList = toList(enPosts20261217A);
