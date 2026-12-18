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
      <p>A large package dies at 80% and the progress bar resets to zero. Or you lock the phone, switch from Wi-Fi to cellular, and come back to &quot;Download failed, try again.&quot; Re-downloading means paying twice in time and data. This post explains <strong>when resume is possible, how to make it work, and how to be sure the file you end up with is intact</strong>.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">1. Three different &quot;breaks&quot;</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Symptom</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">What actually happened</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Resumable?</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Progress stays, button says Continue</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">connection dropped, server supports Range</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">yes</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Progress resets to zero</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">server doesn't support Range, or client didn't record progress</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">no</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Download completes but verification fails</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">data corrupted in transit</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">no — re-download</td></tr></tbody>
      </table></div>
      <p>The deciding factor is the HTTP <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Range"}</code> header. If the server returns <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Accept-Ranges: bytes"}</code>, any capable client can resume. <strong>If it doesn't, no client can save you.</strong></p>
      <h2 className="text-2xl font-bold mt-10 mb-4">2. Test resumability in three seconds</h2>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"curl -I -r 0-1023 \"https://example.com/app.apk\" | head -20"}</code></pre>
      <p>Read the response:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"HTTP/1.1 206 Partial Content"}</code> with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Content-Range: bytes 0-1023/123456789"}</code> → resumable</li>
        <li><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"HTTP/1.1 200 OK"}</code> with the full <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Content-Length"}</code> → not resumable</li>
        <li>no <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Accept-Ranges"}</code> header → assume not resumable</li>
      </ul>
      <h2 className="text-2xl font-bold mt-10 mb-4">3. Three ways to keep a download resumable</h2>
      <p><strong>1. Use a client that speaks Range.</strong> Browser download, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"curl -C -"}</code>, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"wget -c"}</code>, and aria2 all do. The requirement is the same URL, the same file path, the same device.</p>
      <p><strong>2. <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"curl -C -"}</code> (on a computer or in Termux)</strong></p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"curl -L -o app.apk \"https://example.com/app.apk\"\n# after a break, run the same command in the same directory\ncurl -L -C - -o app.apk \"https://example.com/app.apk\""}</code></pre>
      <p><strong>3. aria2c with parallel connections and auto-resume (most reliable)</strong></p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"aria2c -x 8 -s 8 -c -o app.apk \"https://example.com/app.apk\"\n# -c continue, -x 8 up to 8 connections per server, -s 8 split into 8 segments"}</code></pre>
      <p>aria2c writes an <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{".aria2"}</code> control file, so even a killed process can pick up where it stopped on the next <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"-c"}</code>.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">4. Why a resumed APK still fails to install — always verify</h2>
      <p>The most common resume failure is a few dozen bytes lost at a splice point. The size looks right; the package is broken. Verify after any resume:</p>
      <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm"><code>{"ls -l app.apk                    # compare with the published size\nshasum -a 256 app.apk            # compare with the published SHA-256\nunzip -t app.apk | tail -5       # look for CRC errors\naapt2 dump badging app.apk >/dev/null && echo \"structure ok\""}</code></pre>
      <p>If <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"unzip -t"}</code> reports a CRC error, <strong>re-download</strong>. Don't gamble.</p>
      <h2 className="text-2xl font-bold mt-10 mb-4">5. Four traps</h2>
      <ol className="list-decimal pl-6 space-y-1">
        <li><strong>CDN node changed mid-resume</strong>: the second half may come from a different build. Check <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"ETag"}</code> with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"curl -I"}</code> before resuming.</li>
        <li><strong>Screen lock kills the download</strong>: allow background activity and disable battery optimization for the downloader; add it to the OEM whitelist.</li>
        <li><strong>Wi-Fi to cellular switch</strong>: some clients restart. Turn off &quot;Wi-Fi only&quot; or stay on Wi-Fi.</li>
        <li><strong>Client ignores <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Content-Range"}</code></strong>: switch to aria2c or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"curl -C -"}</code>.</li>
      </ol>
      <h2 className="text-2xl font-bold mt-10 mb-4">6. When resume is impossible, lose as little as possible</h2>
      <ul className="list-disc pl-6 space-y-1">
        <li>Try another mirror for the same package — many sources serve the same file and some support Range</li>
        <li>Probe a 1MB range first with <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"curl -I -r 0-1023"}</code>; only commit if you see 206</li>
        <li>If the bytes already on disk are &gt;90% and verify clean, most clients will skip ahead</li>
      </ul>
      <h2 className="text-2xl font-bold mt-10 mb-4">FAQ</h2>
      <p><strong>The browser download died — can I resume?</strong> Chrome and Edge show a Continue button in the downloads panel, provided the server supports Range. If the button is gone, it's gone.</p>
      <p><strong>Same file size after resume, but the app crashes on launch?</strong> Nine times out of ten the splice is corrupt. Run <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"unzip -t"}</code> and compare hashes. Re-downloading is faster than debugging.</p>
      <p><strong>Three attempts all die at 70% on mobile?</strong> Likely server-side throttling or a connection timeout. Move to a computer with aria2c, or try another mirror.</p>
      <p>&gt; Related: <Link href="/en/blog/apk-download-speed-slow-troubleshooting" className="text-blue-600 dark:text-blue-400 hover:underline">APK download speed: layer-by-layer troubleshooting</Link> and <Link href="/en/blog/apk-download-safety-mirror-site-repack-detection" className="text-blue-600 dark:text-blue-400 hover:underline">APK download safety check: mirror sites and repacked APKs</Link>.</p>
  </>
);

export const enPosts20261218B = [
  {
    slug: "android-apk-download-resume-interrupted",
    title: "Resuming an Interrupted APK Download on Android: Range Requests, aria2c, and the Check That Saves You a Re-download (2026)",
    description: "A 600MB download dies at 80% and the progress bar resets. Whether you can resume is not up to the browser — it is up to the server returning Accept-Ranges. This guide shows how to test for resumability with a single curl call, three ways to keep a download resumable (curl -C -, aria2c -c, browser continue), why a resumed file must still be hash-checked, and the four traps that corrupt resumed APKs.",
    date: "2026-12-18",
    readTime: "12 min read",
    tags: ["Android", "APK", "Download", "Troubleshooting"],
    content: ARTICLE,
  },
];

export const enPosts20261218BList = toList(enPosts20261218B);
