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
      <p>You download an APK from [[gptoapk]], and because you are sensible you scan it. Your phone's built-in security center says <strong>safe</strong>. You upload the same file to an online multi-engine platform and it reports <strong>3 engines flagged this</strong>. You copy it to a desktop and run a local antivirus, which says <strong>no threat found</strong> — and maybe even &quot;file reputation: unknown&quot;.</p>
      <p>Three tools, three answers, one file. The instinct is to trust the most alarming result, or to go with the majority. Both approaches are wrong. The first makes you throw away perfectly good apps over a heuristic false positive; the second can wave through a genuinely bad file because a dozen engines shared the same blind spot.</p>
      <p>The useful move is not to pick a winner but to understand what each class of tool actually checks — and then, when they disagree, to settle it with evidence that does not depend on any of them.</p>
      <p>If you are earlier in the process and just want the full step-by-step flow, start with <Link href="/en/blog/apk-download-safety-full-workflow" className="text-blue-600 dark:text-blue-400 hover:underline">the complete APK download safety check</Link> and [source trust tiers](/en/blog/apk-download-safety-source-trust-tiers).<Link href="/en/blog/apk-download-safety-source-trust-tiers" className="text-blue-600 dark:text-blue-400 hover:underline">source trust tiers</Link></p>
      <h2>1. The three tools are not doing the same job</h2>
      <p>&quot;Scanning an APK&quot; sounds like a single action. It is actually three different detection dimensions being compared as if they were one.</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Tool class</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Typical example</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">What it actually checks</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">What it cannot see</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Phone vendor scanner</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Built-in security center</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Whether the signature matches a registered official one; known malware sample library; high-risk permission combos</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">New samples, non-mainstream signatures, apps with no records</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Online multi-engine platform</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">VirusTotal-style aggregators</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Hash and feature matching across dozens of engines</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Runtime behaviour, privacy abuse, brand-new packages</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Desktop antivirus</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Local AV software</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Signature match, heuristics, cloud reputation lookup</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Android-specific permission combinations, mobile compatibility risks</td></tr></tbody></table></div>
      <p>The first disagreement becomes obvious from this table: <strong>a vendor scanner saying &quot;safe&quot; usually means &quot;we found no bad record&quot;, not &quot;we verified this file is clean.&quot;</strong> And &quot;3 engines flagged it&quot; may simply mean three heuristics are twitchy about unsigned or unpacked small-developer builds. &quot;Unknown&quot; from a desktop AV most often just means it has never seen that hash — and desktop AV engines barely inspect APK internals at all.</p>
      <p>So the three answers are frequently compatible. They are replies to three different questions.</p>
      <h2>2. Translate each verdict into plain language</h2>
      <p>When results conflict, stop comparing numbers and translate every verdict first.</p>
      <p><strong>Vendor scanner: &quot;Safe&quot;</strong> → &quot;Your signature is on our list, or our malware library has no record of it.&quot; Good at blocking mass-distributed known malware; essentially blind to a targeted impersonation build created yesterday.</p>
      <p><strong>Online platform: &quot;N engines flagged this&quot;</strong> → &quot;N engines consider it suspicious based on features or heuristics.&quot; The key word is *suspicious*. Check which engines and which labels. If the flags are <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PUA"}</code>, <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Riskware"}</code>, or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Hacktool"}</code>, that is a grey-area behaviour label, not a trojan verdict.</p>
      <p><strong>Desktop AV: &quot;No threat found&quot; / &quot;Unknown reputation&quot;</strong> → &quot;Nothing matched my signature database.&quot; For APKs this is the normal case, not a reassurance.</p>
      <p>Once translated, most &quot;conflicts&quot; dissolve: no bad record on the vendor list, a few heuristic flags, and no local match are entirely consistent with each other.</p>
      <h2>3. When they disagree, go from hard evidence to soft conclusions</h2>
      <p>Every scanner verdict is *soft* — it depends on a sample library and history. The file's own properties are *hard*. When results conflict, work from hard to soft:</p>
      <p><strong>Step 1 — Prove the file is the file you think it is.</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"shasum -a 256 app.apk\nGet-FileHash app.apk -Algorithm SHA256"}</code></pre>
      <p>Compare against the hash published by the official source or shown on the scanning platform. If the hashes differ, you are not looking at the same package and every scan result is void.</p>
      <p><strong>Step 2 — Check the signature fingerprint.</strong></p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"apksigner verify --print-certs app.apk"}</code></pre>
      <p>Compare the certificate SHA-256 fingerprint with the official one from the developer's site or a legitimate store listing. This is the strongest available evidence about whether the package is the original build — stronger than any engine's guess.</p>
      <p><strong>Step 3 — Read the scan details, not the count.</strong> On an online platform, open the report and look at *what* was flagged. Several engines flagging <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PUA"}</code> or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Adware"}</code>? Discount it. Multiple independent engines flagging a specific family like <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Trojan.Android.Sms"}</code> or <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Banking"}</code>? Take that seriously.</p>
      <p><strong>Step 4 — Review the permissions.</strong> A calculator requesting SMS sending, contact reading, and boot autostart is a red flag that requires no scanner at all. For a systematic permission review, see <Link href="/en/blog/apk-pre-install-permission-checklist" className="text-blue-600 dark:text-blue-400 hover:underline">the pre-install permission checklist</Link>.</p>
      <p>The value of this order: <strong>even if all three tools disagree, steps 1 and 2 give you a reproducible answer that does not depend on any of them.</strong></p>
      <h2>4. The four disagreement scenarios you will actually hit</h2>
      <p>Almost every real conflict falls into one of these:</p>
      <p><strong>A. Vendor says safe, online platform has a few flags.</strong> Most common. Usually a niche app or fresh build that has not propagated into sample libraries, with a couple of sensitive heuristics firing. Confirm the signature matches the official one and proceed.</p>
      <p><strong>B. Vendor flags risk, online platform is all green.</strong> Also common. The vendor is usually comparing your signature against its own registered official signature — you got a repackaged build, so it flags &quot;risk&quot;. Read it as &quot;signature mismatch&quot;, which is a genuine repackaging signal worth acting on.</p>
      <p><strong>C. Online platform names a specific trojan family, desktop AV finds nothing.</strong> Desktop AV is simply weak on APKs. Trust the online platform here, especially when multiple independent engines agree on a family name.</p>
      <p><strong>D. All three say &quot;unknown / no record&quot;.</strong> Normal for niche apps. It does not mean dangerous, and it does not mean safe — it means nobody has looked. Signature and source become the entire basis for your decision.</p>
      <h2>5. Turn it into a reusable SOP</h2>
      <ol className="list-decimal pl-6 space-y-1"><li>Compute SHA-256 to establish file identity.</li><li>Run <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"apksigner verify --print-certs"}</code> and compare the fingerprint with the official one.</li><li>Fingerprint matches → review the permission list → install if nothing is obviously overreaching.</li><li>Fingerprint differs → treat the file as untrusted regardless of any scan result, and re-download from a trusted source.</li><li>Only if the fingerprint matches *and* scans show serious warnings, drill into the specific engines and families.</li></ol>
      <p>In other words: <strong>scan results are supporting evidence; signature and source are the primary judge.</strong> This mirrors the reasoning in <Link href="/en/blog/apk-download-safety-source-trust-tiers" className="text-blue-600 dark:text-blue-400 hover:underline">source trust tiers</Link>.</p>
      <h2>6. Common misconceptions</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4"><thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Belief</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">Reality</th></tr></thead><tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;Most engines say safe, so it's safe&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Most engines share the same public sample libraries, so dozens of verdicts carry very little independent information</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;The vendor scanner said safe, so it's definitely safe&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">It relies mainly on blocklists and is blind to new campaigns</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;One engine flagged it, so it's malware&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Many flags are <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PUA"}</code>/<code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Riskware"}</code> — &quot;unwanted&quot;, not &quot;malicious&quot;</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;If my antivirus never saw it, it's a new virus&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">More likely your antivirus simply does not inspect APKs</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">&quot;Filename and size are enough to judge&quot;</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">Impersonation builds match both perfectly; only hash and signature are reliable</td></tr></tbody></table></div>
      <h2>FAQ</h2>
      <p><strong>Q1: Zero engines flagged it — is it definitely safe?</strong></p>
      <p>No. Zero flags means no known feature matched. It says little about a new or targeted build. Pair it with signature verification for a complete answer.</p>
      <p><strong>Q2: The vendor says safe but apksigner shows a mismatch. Now what?</strong></p>
      <p>Trust the mismatch. The vendor verdict can be affected by caching or whitelist logic. An unmatched signature is a repackaging signal.</p>
      <p><strong>Q3: All three say unknown — is that a signal?</strong></p>
      <p>Only that no sample record exists. It does not indicate risk level. Source trust and signature consistency become your entire evidence base.</p>
      <p>**Q4: What is the practical difference between <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PUA"}</code> and <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Trojan"}</code>?**</p>
      <p><code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"PUA"}</code> means potentially unwanted — ads, bundling, aggressive data collection. <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{"Trojan"}</code> is outright malicious. Evaluate whether you accept the behaviour in the first case; drop the file in the second.</p>
      <p><strong>Q5: The platform shows a different hash than mine. What does that mean?</strong></p>
      <p>You are not looking at the same file. Either the platform report is for a different build, or your file was altered somewhere in transit.</p>
      <p><strong>Q6: Can I just trust one tool?</strong></p>
      <p>You can trust signature verification as your single hard check. Do not trust any single scan verdict as your only basis.</p>
      <p><strong>Q7: Why does the same file get flagged one day and cleared the next?</strong></p>
      <p>Sample libraries and heuristics update constantly, and flags are added and withdrawn all the time. That is exactly why hard evidence — hash and signature — is what stays stable.</p>
      <p><strong>Q8: Do I need to run this every single install?</strong></p>
      <p>For apps from unfamiliar sources or new channels, yes. For a stable, long-used source you can simplify, but keep the signature check.</p>
      <p><strong>Q9: Signature matches but permissions look odd. Install anyway?</strong></p>
      <p>You can, as long as you accept the actual capabilities involved. See <Link href="/en/blog/apk-permission-check-malware-detection" className="text-blue-600 dark:text-blue-400 hover:underline">permission-based malware checks</Link>.</p>
      <p><strong>Q10: One-line rule?</strong></p>
      <p>Signature and source decide whether you can trust it; scan verdicts only decide how careful to be. They are different jobs.</p>
      <h2>Bottom line</h2>
      <p>Arguing about which scanner is &quot;right&quot; is the least useful thing you can do with three conflicting verdicts. The useful thing is the order: <strong>prove the file is the one you meant to download (hash), prove it is the original build (signature), and only then let scan verdicts inform your caution.</strong> Once the first two line up, the noise mostly disappears.</p>
  </>
);

export const enPosts20261201A = [
  {
    slug: "three-security-scanners-disagree-on-same-apk",
    title: "Three Security Scanners, Three Verdicts on the Same APK: Which One Do You Trust?",
    description: "You run an APK through your phone's built-in scanner, an online multi-engine platform, and a desktop antivirus \u2014 and get three different answers: safe, risky, and unknown. None of them is lying; the tools are answering different questions with different sample libraries. This guide explains what each class of tool actually checks, why disagreements are normal, and how to make a reproducible decision using hashes and signature fingerprints when the results conflict. Includes a cross-check workflow, a false-positive reference table, and 10 FAQs.",
    date: "2026-12-01",
    readTime: "11 min read",
    tags: ["android", "sideloading", "apk security", "malware scanning", "signature verification"],
    content: ARTICLE,
  },
];

export const enPosts20261201AList = toList(enPosts20261201A);
