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

const CODE =
  "bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono";

const PLAY_PROTECT = (
  <>
    <p>
      When you side-load an APK, the install itself usually works. Then you get
      &quot;This app may be harmful,&quot; or the app simply doesn&apos;t show
      up and you suspect it was silently blocked. The culprit is almost always{" "}
      <strong>Google Play Protect</strong>. It&apos;s not an antivirus and it&apos;s
      not a suggestion — it&apos;s a scanning and blocking layer baked into the
      device. This guide covers what it checks, when it blocks, how to clear up
      false positives, and why you should not just switch it off to install one
      package.
    </p>

    <h2>What Play Protect actually is</h2>
    <p>
      Play Protect is Google&apos;s built-in security component that ships with
      Android via Google Play services. It does four things: local scanning of
      installed and pending APKs, cloud verification against known-malware
      databases, real-time detection of abnormal behavior, and periodic
      re-scans of apps already on the device.
    </p>
    <p>
      Crucially, it protects <strong>every app on the device</strong>, not just
      apps from the Play Store. That&apos;s why a package you side-loaded still
      gets flagged.
    </p>

    <h2>Why it blocks you and not someone else</h2>
    <ul className="list-disc pl-6 space-y-1 my-4">
      <li>
        <strong>Signature and provenance</strong> — packages not reviewed by
        Google Play and installed by very few users score high risk;
      </li>
      <li>
        <strong>Known-malware signatures</strong> — code matching threat samples
        (obfuscated loaders, accessibility-abusing modules);
      </li>
      <li>
        <strong>Dangerous permission sets</strong> — SMS + Accessibility + Device
        Admin is a classic trojan combo;
      </li>
      <li>
        <strong>Downgrade installs</strong> — replacing a newer version with an
        older, vulnerable one;
      </li>
      <li>
        <strong>Apps that ask you to disable protection</strong> — that behavior
        itself gets flagged.
      </li>
    </ul>
    <p>
      In other words, it doesn&apos;t police <em>where the file came from</em>. It
      looks at whether the package <em>looks like it could hurt you</em>. A
      legitimate app gets flagged when its signature doesn&apos;t match the
      official one — usually because a third-party site repackaged it.
    </p>

    <h2>False positive or real threat: tell them apart first</h2>
    <p>
      Before you disable anything, spend two minutes verifying the package.
    </p>
    <p>
      <strong>Step 1: confirm the signature is official</strong>
    </p>
    <pre className={`${CODE} block p-3 overflow-x-auto my-3`}>
      <code>{`apksigner verify --print-certs com.example.app.apk
# compare the SHA-256 cert digest against the official one`}</code>
    </pre>
    <p>
      If the digest doesn&apos;t match the official one, that&apos;s not a false
      positive — it&apos;s a modified package. Delete it.
    </p>
    <p>
      <strong>Step 2: hash the file against the official source</strong>
    </p>
    <pre className={`${CODE} block p-3 overflow-x-auto my-3`}>
      <code>{`shasum -a 256 com.example.app.apk`}</code>
    </pre>
    <p>
      Compare with the SHA-256 from the official download page. Matching value
      means the file hasn&apos;t been tampered with.
    </p>
    <p>
      <strong>Step 3: check permissions</strong>
    </p>
    <pre className={`${CODE} block p-3 overflow-x-auto my-3`}>
      <code>{`aapt dump permissions com.example.app.apk`}</code>
    </pre>
    <p>
      A calculator asking for &quot;read SMS&quot; and &quot;accessibility
      service&quot; is a red flag.
    </p>

    <h2>Handling it (lowest risk first)</h2>
    <p>
      <strong>Case A: signature OK, hash OK, permissions sane → a genuine false
      positive.</strong> Tap &quot;Install anyway&quot; / &quot;Ignore.&quot; If
      periodic scans keep re-flagging it, turn off scanning for that single app,
      not globally.
    </p>
    <p>
      <strong>Case B: small or self-built open-source app.</strong> Common for
      self-compiled or beta builds. Once the source is trusted, proceed. Play
      Protect may scan again in a few days — repeat the same flow.
    </p>
    <p>
      <strong>Case C: confirmed malicious → don&apos;t install.</strong> Delete
      the file. Don&apos;t disable protection just to see what happens.
    </p>
    <p>
      If you truly must disable it temporarily: Settings → Google → Play Protect
      → gear icon → turn off &quot;Scan apps.&quot; Turn it back on as soon as
      you&apos;re done. Leaving it off permanently removes your device&apos;s
      main safety net.
    </p>

    <h2>Tutorials that say &quot;just disable Play Protect&quot; — be wary</h2>
    <ul className="list-disc pl-6 space-y-1 my-4">
      <li>
        Legit apps&apos; official docs never ask you to disable security scanning
        long-term;
      </li>
      <li>
        If an app&apos;s install page says &quot;please disable Play Protect and
        unknown-source limits first,&quot; it&apos;s almost certainly from an
        unofficial channel;
      </li>
      <li>
        If, after disabling, it asks for accessibility permissions with no revoke
        button, treat it as risky.
      </li>
    </ul>
    <p>
      Remember the order: <strong>verify first, then decide; don&apos;t touch
      protection if you can avoid it.</strong>
    </p>

    <h2>Quick checklist</h2>
    <ul className="list-disc pl-6 space-y-1 my-4">
      <li>Don&apos;t panic at the warning and start hunting for a &quot;disable&quot; tutorial;</li>
      <li>
        <code className={CODE}>apksigner verify</code> — check the signature against official;
      </li>
      <li>
        <code className={CODE}>shasum -a 256</code> — check the hash;
      </li>
      <li>
        <code className={CODE}>aapt dump permissions</code> — check for absurd permissions;
      </li>
      <li>Only &quot;Install anyway&quot; after all three check out;</li>
      <li>If you disable protection temporarily, re-enable it afterward.</li>
    </ul>
    <p>
      Play Protect&apos;s job is to stop the vast majority of &quot;I mistakenly
      installed a trojan&quot; moments. It occasionally misfires — but the
      correct response to a false positive is to <strong>verify</strong>, not to{" "}
      <strong>bypass</strong>. For a trustworthy source to compare hashes
      against, see{" "}
      <a
        href="https://gptoapk.com"
        className="text-blue-600 dark:text-blue-400 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        gptoapk.com
      </a>
      , which publishes package names, versions, and checksums.
    </p>
  </>
);

const FDROID = (
  <>
    <p>
      F-Droid is the best-known catalog of free and open-source Android apps.
      People recommend it constantly — but &quot;open source&quot; and
      &quot;safe&quot; are not the same thing, and F-Droid differs from Google
      Play in ways that surprise first-time users. This guide answers the
      practical questions: Is F-Droid safe? How does it vet apps? How is it
      different from APKMirror? How do you install it and add a repository? And
      when should you <em>not</em> trust it?
    </p>

    <h2>What F-Droid is (and isn&apos;t)</h2>
    <p>
      F-Droid is an alternative app store that only hosts{" "}
      <strong>free and open-source software (FOSS)</strong>. It&apos;s not a
      one-stop shop for every app — proprietary apps like WhatsApp or Instagram
      aren&apos;t there. What you get is a curated catalog of open tools,
      utilities, and niche apps.
    </p>
    <p>
      It&apos;s also <strong>not a download mirror</strong> like APKMirror or
      APKPure. Those sites re-host packages of mainstream apps. F-Droid builds
      and signs apps itself from source. That&apos;s the key difference, and it
      drives everything else about its safety model.
    </p>

    <h2>Is F-Droid safe? The honest answer</h2>
    <p>
      <strong>Mostly yes — with caveats.</strong> F-Droid is safe in the sense
      that:
    </p>
    <ul className="list-disc pl-6 space-y-1 my-4">
      <li>
        It only distributes apps whose <strong>source code is public</strong> and
        under a free license;
      </li>
      <li>
        Packages are <strong>built and signed by F-Droid&apos;s own servers</strong>{" "}
        from that source, so you can inspect and reproduce them;
      </li>
      <li>
        The client <strong>verifies signatures</strong> on every update and
        refuses unsigned or mismatched packages;
      </li>
      <li>
        There&apos;s no tracking/ad SDK by default, because such apps
        wouldn&apos;t qualify as FOSS.
      </li>
    </ul>
    <p>The caveats:</p>
    <ul className="list-disc pl-6 space-y-1 my-4">
      <li>
        <strong>Open source ≠ bug-free or harmless.</strong> A FOSS app can still
        be poorly written or hide a malicious feature. F-Droid does some review,
        but it&apos;s not a full audit of every release;
      </li>
      <li>
        <strong>Third-party repos</strong> you add beyond the official one are{" "}
        <em>not</em> vetted by F-Droid. Safety depends entirely on the repo owner;
      </li>
      <li>
        <strong>F-Droid&apos;s signing keys differ from Google Play&apos;s.</strong>{" "}
        That&apos;s intentional (enables reproducible builds) but means an app
        from F-Droid won&apos;t cleanly overwrite the Play version — you may need
        to uninstall first, losing data.
      </li>
    </ul>
    <p>
      So: the default F-Droid catalog is a reasonable-trust source. What you add
      to it is your responsibility.
    </p>

    <h2>F-Droid vs APKMirror: what&apos;s the difference</h2>
    <ul className="list-disc pl-6 space-y-1 my-4">
      <li>
        <strong>Source:</strong> F-Droid builds from public source itself;
        APKMirror re-hosts packages with signature verification against the
        developer&apos;s key;
      </li>
      <li>
        <strong>Scope:</strong> F-Droid = FOSS only; APKMirror = mainstream apps,
        including proprietary ones;
      </li>
      <li>
        <strong>Signing:</strong> F-Droid signs with its own keys; APKMirror
        keeps the original developer&apos;s signature;
      </li>
      <li>
        <strong>Use case:</strong> F-Droid for open tools not on Play; APKMirror
        for a legitimate build of an app Play won&apos;t give you (region locks,
        older versions).
      </li>
    </ul>
    <p>
      Neither is &quot;safer&quot; in the abstract — they protect different
      things. F-Droid protects <em>source integrity</em>; APKMirror protects{" "}
      <em>signature authenticity of a given APK</em>.
    </p>

    <h2>How to install F-Droid</h2>
    <ol className="list-decimal pl-6 space-y-1 my-4">
      <li>
        Go to <strong>f-droid.org</strong> and download the APK;
      </li>
      <li>Enable &quot;install unknown apps&quot; for your browser or file manager;</li>
      <li>
        Install the APK; Play Protect may warn — it&apos;s a known package, you
        can proceed after verifying the source is f-droid.org;
      </li>
      <li>Open F-Droid and let it update its index (first sync takes a few minutes);</li>
      <li>Optionally verify the downloaded file&apos;s hash against the site.</li>
    </ol>
    <pre className={`${CODE} block p-3 overflow-x-auto my-3`}>
      <code>{`shasum -a 256 F-Droid.apk
# compare with the SHA-256 listed on f-droid.org`}</code>
    </pre>

    <h2>Adding a repository</h2>
    <p>
      F-Droid lets you add repos beyond the official one. Add only repos you
      trust: Settings → Repositories → Add repository, paste the repo URL (ends
      in <code className={CODE}>/fdroid/repo</code>), provide the signing
      fingerprint if not auto-detected, and refresh the index.
    </p>
    <p>
      <strong>Warning:</strong> any app from an added repo is only as safe as
      that repo. A random &quot;unlimited features&quot; repo is exactly how
      people end up with malware. Stick to the official F-Droid repo and known
      project repos you can name the maintainer of.
    </p>

    <h2>When to use F-Droid — and when not to</h2>
    <p>
      <strong>Good fit:</strong> open-source utilities (password managers, file
      managers, privacy tools); apps not available on Google Play; devices where
      you want to avoid Google services and ad SDKs.
    </p>
    <p>
      <strong>Not the right tool:</strong> you need a mainstream proprietary app
      (use the vendor or{" "}
      <a
        href="https://gptoapk.com"
        className="text-blue-600 dark:text-blue-400 hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        gptoapk.com
      </a>{" "}
      / APKMirror); you need the latest version of a commercial app;
      you&apos;re chasing &quot;modded/premium unlocked&quot; builds — those
      aren&apos;t FOSS, don&apos;t belong in F-Droid, and any repo offering them
      is a red flag.
    </p>

    <h2>Safety checklist for F-Droid users</h2>
    <ol className="list-decimal pl-6 space-y-1 my-4">
      <li>Download only from f-droid.org;</li>
      <li>Verify the APK hash after download;</li>
      <li>Use the official repo plus repos you can name the maintainer of;</li>
      <li>Expect a signature mismatch when switching from a Play version — back up data first;</li>
      <li>Remember that &quot;open source&quot; guarantees inspectability, not perfection.</li>
    </ol>
    <p>
      F-Droid is one of the safest places to get open-source Android apps —{" "}
      <strong>
        as long as you treat third-party repos with the same suspicion
        you&apos;d give any random APK site.
      </strong>{" "}
      That distinction is the whole ballgame.
    </p>
  </>
);

export const enPosts20261207A = [
  {
    slug: "google-play-protect-blocking-apk",
    title:
      "Google Play Protect Blocking Your APK: What It Checks and How to Handle It Safely",
    description:
      "Behind the 'This app may be harmful' warning is Google Play Protect. This guide explains what it scans, when and why it blocks, how to tell a false positive from a real threat, and why you should almost never just turn it off.",
    date: "2026-12-07",
    readTime: "7 min read",
    tags: ["android", "apk", "security", "play-protect", "sideloading"],
    content: PLAY_PROTECT,
  },
  {
    slug: "is-f-droid-safe-complete-guide",
    title:
      "Is F-Droid Safe? A Complete Guide to the Open-Source Android App Store (2026)",
    description:
      "F-Droid is the go-to free and open-source Android app store. This guide covers how F-Droid vets apps, how its signing differs from Google Play, how to install it, how to add a repo, and when to trust it — and when not to.",
    date: "2026-12-07",
    readTime: "7 min read",
    tags: ["android", "f-droid", "open-source", "apk", "security"],
    content: FDROID,
  },
];

export const enPosts20261207AList = toList(enPosts20261207A);
