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
      <p>{"There's a whole class of high-frequency Android problems that has nothing to do with security: will this package install on my phone, and will it crash if it does?"}</p>
      <p>{"\"Incompatibility\" on Android shows up several completely different ways, and most people lump them together:"}</p>
      <ul className="list-disc pl-6 space-y-1"><li>{"\"App not installed\" at install time — usually a signature conflict or wrong ABI."}</li><li>{"Installs but crashes instantly on launch — usually a targetSdk/API issue or a native-library ABI mismatch."}</li><li>{"Installs, opens, but some feature won't work — usually a permissions-model change or a missing system component."}</li></ul>
      <p>{"Different causes, different checks. This article gives you a practical compatibility-check flow, from \"read your device\" to \"read the package,\" step by step."}</p>
      <h2>{"1. First, know your device's numbers"}</h2>
      <p>{"The first step in compatibility checking isn't the APK — it's your phone. You need three things."}</p>
      <h3>{"Android version"}</h3>
      <ul className="list-disc pl-6 space-y-1"><li>{"Settings → About phone → Android version."}</li><li>{"Or via adb:"}</li></ul>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell getprop ro.build.version.release\nadb shell getprop ro.build.version.sdk"}</code></pre>
      <p>{"The first is the marketing version (e.g. Android 14), the second is the API Level (e.g. 34). The API Level is what actually determines compatibility — the version name is just its marketing label."}</p>
      <h3>{"CPU architecture (ABI)"}</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb shell getprop ro.product.cpu.abi"}</code></pre>
      <p>{"Typical results:"}</p>
      <ul className="list-disc pl-6 space-y-1"><li>{"arm64-v8a — the vast majority of modern phones."}</li><li>{"armeabi-v7a — older 32-bit ARM."}</li><li>{"x86_64 / x86 — emulators and some tablets/Chromebooks."}</li></ul>
      <h3>{"64-bit or not"}</h3>
      <p>{"An arm64-v8a system can run 32-bit apps (backward compatible), but a 32-bit system cannot run 64-bit apps. That directionality matters a lot."}</p>
      <h2>{"2. Read the three key numbers inside the APK"}</h2>
      <p>{"Once you have the package, dump its metadata with aapt2 or apkanalyzer:"}</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"aapt2 dump badging app.apk | head -20"}</code></pre>
      <p>{"You'll see three critical groups."}</p>
      <h3>{"minSdkVersion — the lowest version that can install"}</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"sdkVersion:'24'"}</code></pre>
      <p>{"This means Android 7.0 (API 24) and up. If your device's API is below it, it simply won't install, and the system usually refuses outright."}</p>
      <h3>{"targetSdkVersion — what version it's built against"}</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"targetSdkVersion:'34'"}</code></pre>
      <p>{"This value decides how the system treats the app. It doesn't directly gate whether it installs, but it determines:"}</p>
      <ul className="list-disc pl-6 space-y-1"><li>{"Permission behavior: newer Android controls background location, notifications, and storage based on targetSdk."}</li><li>{"Behavioral compatibility: apps with a very low targetSdk may trigger \"built for an older version of Android\" warnings, or even run restrictions."}</li></ul>
      <h3>{"native-code — the native-library ABIs"}</h3>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"native-code: 'arm64-v8a' 'armeabi-v7a'"}</code></pre>
      <p>{"If the package doesn't include the ABI your device needs, it may install but crash the moment it calls into the native library."}</p>
      <h2>{"3. Four \"incompatibility\" symptoms, four causes"}</h2>
      <p>{"Map symptom to cause and troubleshooting gets fast."}</p>
      <h3>{"Symptom A: Install fails — \"App not installed\""}</h3>
      <p>{"Three most common causes:"}</p>
      <p>{"1. minSdk above your OS version — the package requires API 30, you're on API 28."}</p>
      <p>{"2. ABI mismatch — the package only has arm64-v8a, your device is 32-bit."}</p>
      <p>{"3. Signature conflict — you already have the same package name signed by a different key (e.g. official vs. a modded build), and the system won't overwrite."}</p>
      <p>{"Order: check minSdk first, then ABI, then whether you need to uninstall the old version."}</p>
      <h3>{"Symptom B: Installs, but crashes on launch"}</h3>
      <p>{"1. Missing native-library ABI — the package claims your ABI, but some .so only ships for another architecture."}</p>
      <p>{"2. targetSdk too low for behavioral compatibility — newer Android tightens APIs, and an old-targetSdk app misbehaves."}</p>
      <p>{"3. Required Google Play Services missing or disabled — many apps hard-depend on GMS and crash without it."}</p>
      <p>{"Method — read the crash log over adb:"}</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto text-sm"><code>{"adb logcat | grep -iE 'FATAL|AndroidRuntime'"}</code></pre>
      <p>{"The first line of the stack is usually the answer (UnsatisfiedLinkError = ABI issue, NoClassDefFoundError = missing dependency)."}</p>
      <h3>{"Symptom C: Opens, but a feature is broken"}</h3>
      <p>{"1. Permissions-model change — e.g. storage moved from WRITE_EXTERNAL_STORAGE to scoped storage, so an old app can't read/write."}</p>
      <p>{"2. Missing system component — no WebView, or a missing OEM service."}</p>
      <p>{"3. 64-bit migration issues — some libraries behave differently under 64-bit."}</p>
      <h3>{"Symptom D: The system warns \"built for an older version of Android\""}</h3>
      <p>{"That's Android 12+ flagging a low-targetSdk app. It installs and runs, but the system is explicitly stating the compatibility risk. Working isn't the same as safe — don't keep such packages long-term."}</p>
      <h2>{"4. One-glance method: line up device vs. package"}</h2>
      <p>{"The most direct check is matching this table on both sides:"}</p>
      <div className="overflow-x-auto"><table className="w-full text-sm border-collapse my-4">
        <thead><tr><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">{"Check"}</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">{"How to read your device"}</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">{"How to read the APK"}</th><th className="border border-gray-200 dark:border-gray-700 px-3 py-2 text-left bg-gray-50 dark:bg-gray-900">{"Rule"}</th></tr></thead>
        <tbody><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"System API"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"ro.build.version.sdk"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"sdkVersion"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"device API ≥ minSdk"}</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"CPU ABI"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"ro.product.cpu.abi"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"native-code"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"package includes your ABI"}</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"64-bit"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"ABI is arm64-v8a"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"has 64-bit .so"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"32-bit device can't run pure 64-bit"}</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"Signature"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"installed version's signature"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"package's signature"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"same package name → same signature"}</td></tr><tr><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"GMS dependency"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"is Google services installed"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"declares GMS dependency"}</td><td className="border border-gray-200 dark:border-gray-700 px-3 py-2">{"dependency → must exist"}</td></tr></tbody>
      </table></div>
      <p>{"Complete these five rows and 90% of compatibility problems are located."}</p>
      <h2>{"5. Strategy for different devices"}</h2>
      <h3>{"Old phones (Android 8 and below)"}</h3>
      <ul className="list-disc pl-6 space-y-1"><li>{"Prefer versions with a low minSdk, or look for archived older releases."}</li><li>{"Note that many new apps have dropped 32-bit support entirely, so old devices may have nothing to install."}</li></ul>
      <h3>{"New phones (Android 14+)"}</h3>
      <ul className="list-disc pl-6 space-y-1"><li>{"Packages with too low a targetSdk get system warnings — prefer targetSdk ≥ 33."}</li><li>{"New permission controls make old apps' \"auto-grant\" tricks largely ineffective."}</li></ul>
      <h3>{"Emulators / tablets"}</h3>
      <ul className="list-disc pl-6 space-y-1"><li>{"x86_64 architecture; packages with only arm64-v8a won't run unless the emulator has ARM translation."}</li></ul>
      <h2>{"6. Three pre-download predictions"}</h2>
      <p>{"1. See if the download page says \"requires Android X or later\" — legit sites state the minimum."}</p>
      <p>{"2. Look at package size and ABI notes — some sites clearly label \"arm64 build\" or \"universal build.\""}</p>
      <p>{"3. Prefer universal packages when unsure — a multi-ABI APK is larger but most compatible."}</p>
      <h2>{"FAQ"}</h2>
      <p>{"Q: Why can my friend install it but I can't?"}</p>
      <p>{"Compare both phones' Android version and CPU ABI first — most differences come from those two. Then check whether you already have a same-name old version causing a signature conflict."}</p>
      <p>{"Q: Can a 64-bit package install on a 32-bit phone?"}</p>
      <p>{"No. A 32-bit system can't run 64-bit native libraries; even if the installer lets it through, it crashes at runtime."}</p>
      <p>{"Q: Does a low targetSdk mean it's malicious?"}</p>
      <p>{"Not necessarily — but it means the app hasn't adapted to new system security models, and its permission behavior may not be governed by the new rules. Use with caution long-term."}</p>
      <p>{"Q: It crashes after install — is the package broken?"}</p>
      <p>{"Not necessarily. It may be fine but mismatched to your device. Check the logcat crash reason first, then decide whether to switch packages or re-download."}</p>
      <h2>{"Bottom line"}</h2>
      <p>{"APK compatibility checking is fundamentally lining up three device parameters (API, ABI, signature) against three package parameters (minSdk, native-code, signature). Won't install usually means minSdk or ABI; crashes usually mean ABI or dependency; broken features usually mean the permissions model. Check \"device first, package second, symptom to cause\" and it's far faster than blindly re-downloading from another mirror."}</p>
  </>
);

export const enPosts20261211BList = [
  {
    slug: "android-apk-compatibility-check",
    title: "Android APK Compatibility Check (2026): Match Your Device to Any APK Before You Install",
    description: "Android 'incompatibility' shows up in four very different ways — install fails, installs but crashes, installs but a feature is broken, or the system warns it's built for an old Android. Each has a different cause. This guide shows how to read your device's API level, CPU ABI, and 64-bit status, how to dump an APK's minSdk, targetSdk, and native-code with aapt2, and how to map each symptom to its real cause — with a one-glance compatibility table.",
    date: "2026-12-11",
    readTime: "9 min read",
    tags: ["Android","APK","compatibility","Android tips"],
    content: ARTICLE,
  },
];

export const enPosts20261211BListList = toList(enPosts20261211BList);
