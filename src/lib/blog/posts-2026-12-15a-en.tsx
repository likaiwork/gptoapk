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
      <h1>How to Verify an APK Signature: V1/V2/V3/V4 Explained + 4 Methods (2026)</h1>
      <p>You grabbed an APK from a third-party site. Package name matches, icon looks right, version number shows the latest build. So it must be the official package, right? Not necessarily. Package names, icons, and version strings can all be edited in a repackaged file. <strong>The one thing that can't be faked is the digital signature.</strong></p>
      <p>A signature is the APK's tamper-proof seal: generated from the developer's private key, with the certificate bundled inside. Verifying it confirms two things: the package really came from that certificate's holder, and the contents weren't modified in transit.</p>
      <p>Here's how the four signature schemes differ and four ways to actually check.</p>
      <h2>What a signature protects</h2>
      <p>Android signatures guarantee:</p>
      <ol className="list-decimal pl-6 space-y-1">
        <li><strong>Authenticity</strong> — the APK was signed by the private key matching the certificate.</li>
        <li><strong>Integrity</strong> — the signature hashes the APK contents, so any byte change breaks verification.</li>
      </ol>
      <p>Note what it does <strong>not</strong> tell you: whether the app is &quot;good.&quot; It tells you whether the package is the same one the developer shipped. That's exactly what you need to detect re-packaging or tampering.</p>
      <h2>V1/V2/V3/V4: the four signature schemes</h2>
      <p>Scheme — Introduced — What it signs — Notes</p>
      <p><strong>V1 (JAR signing)</strong> — Android 1.0 — Each ZIP entry individually — Best compatibility, but weaker ZIP-level coverage</p>
      <p><strong>V2 (APK Signature Scheme v2)</strong> — Android 7.0 — Whole-file digest — Faster, stronger, covers the entire file</p>
      <p><strong>V3 (key rotation)</strong> — Android 9 — V2 plus key rotation — Lets a developer rotate their signing key under the same package name</p>
      <p><strong>V4 (incremental)</strong> — Android 11 — fs-verity-based incremental hashes — Mainly for incremental/streamed installs; comes with a companion file</p>
      <p>An APK can carry several schemes at once (e.g., V1+V2+V3). <strong>Android 7.0+ prefers V2/V3</strong> and falls back to V1 on older systems. When judging validity, look at the highest scheme the target device would actually use.</p>
      <h2>Method 1: apksigner (authoritative)</h2>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner</code> ships with Android SDK build-tools and is Google's official verifier.</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# Path after installing build-tools\n# $ANDROID_HOME/build-tools/34.0.0/apksigner\n\napksigner verify --verbose --print-certs app.apk"}</code></pre>
      <p>Example output:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"Verifies\nVerified using v1 scheme (JAR signing): false\nVerified using v2 scheme (APK Signature Scheme v2): true\nVerified using v3 scheme (APK Signature Scheme v3): true\nVerified using v4 scheme (APK Signature Scheme v4): false\nVerifies all expected signatures of the given APK.\n\nSigner #1 certificate DN: CN=Example, O=Example Inc, C=US\nSigner #1 certificate SHA-256 digest: 3a7f9c..."}</code></pre>
      <p><strong>How to read it:</strong></p>
      <ul className="list-disc pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Verifies</code> at the top → signatures are valid.</li>
        <li>A <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">false</code> on one scheme is fine as long as at least one is <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">true</code> (older packages may be V1-only).</li>
        <li><strong>Compare the SHA-256 digest to the developer's published fingerprint</strong> — that's the real identity check.</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">DOES NOT VERIFY</code> or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Signature verification failed</code> → the file was modified or the signature is broken. <strong>Don't install it.</strong></li>
      </ul>
      <h2>Method 2: Android Studio</h2>
      <p>Drag the APK into <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Build → Analyze APK</code>. The signing details panel shows the certificate fingerprints and which schemes are present. Good if you don't want to touch a terminal.</p>
      <h2>Method 3: keytool (no SDK needed)</h2>
      <p>If you only have a JDK:</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"# Extract the signing cert\nunzip -p app.apk META-INF/CERT.RSA > cert.rsa\n\n# Read the cert and fingerprint\nkeytool -printcert -file cert.rsa"}</code></pre>
      <p>The <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">SHA256:</code> line is the certificate fingerprint. This only covers V1 signing, and the filename may be <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">CERT.RSA</code>, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">CERT.EC</code>, or something else — list <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">unzip -l app.apk | grep META-INF</code> first.</p>
      <h2>Method 4: on-device info tools</h2>
      <p>Install the APK and use an app-info viewer to see its signature fingerprint. Fine for a quick comparison, but <strong>don't make this your only check</strong> — installing first defeats the purpose. Use a spare device or emulator if you go this route.</p>
      <h2>What happens when signatures don't match</h2>
      <p>This is the most common install failure: <strong>same package name, different signature</strong>.</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Overwrite install is refused with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">INSTALL_FAILED_UPDATE_INCOMPATIBLE</code>.</li>
        <li>Typical causes: official version swapped for a modded/cracked build, or the developer changed signing keys.</li>
        <li>The only fix is uninstalling the old one — which <strong>loses data</strong>.</li>
      </ul>
      <p>So if a &quot;new official release&quot; has a signature that doesn't match your installed version, treat that as a red flag rather than rushing to uninstall and reinstall. A changed signature almost always means it's not the same publisher.</p>
      <h2>Verification checklist</h2>
      <p>For any APK from a less-than-certain source:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>[ ] <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">apksigner verify --verbose --print-certs</code> prints <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">Verifies</code></li>
        <li>[ ] Certificate SHA-256 digest matches the developer's published value</li>
        <li>[ ] Certificate DN looks legitimate</li>
        <li>[ ] At least one scheme reports <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">true</code></li>
        <li>[ ] Signature digest matches the previous version of the same package name</li>
      </ul>
      <h2>Bottom line</h2>
      <p>The signature is the one piece of an APK that can't be forged. Verification boils down to two steps: <strong>confirm the signature is valid with apksigner, then confirm the source with the SHA-256 fingerprint.</strong> If the fingerprint doesn't match, don't install it — no matter how perfect the name, icon, and version look.</p>
  </>
);

export const enPosts20261215A = [
  {
    slug: "apk-signature-verify",
    title: "How to Verify an APK Signature: V1/V2/V3/V4 Explained + 4 Methods (2026)",
    description: "Downloaded an APK and want to know if it's the real thing? A matching package name, icon, and version number prove nothing — only the digital signature can't be faked. This guide explains the four APK signature schemes (V1/V2/V3/V4), why the same package name with a different signature gets rejected, and four ways to verify: apksigner, Android Studio, keytool, and on-device tools — with the commands and pass/fail criteria.",
    date: "2026-12-15",
    readTime: "14 min read",
    tags: ["APK signature", "Android security", "apksigner", "APK verification"],
    content: ARTICLE_A,
  },
];

export const enPosts20261215AList = toList(enPosts20261215A);
