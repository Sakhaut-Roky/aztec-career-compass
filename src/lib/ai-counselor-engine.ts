import type { JobCircular } from "@/types/aztec";

export interface CounselingState {
  countrySlug?: string;
  countryLabel?: string;
  roleKeyword?: string;
  roleLabel?: string;
  hasLicenseOrExp?: string;
  age?: string;
  hasPassport?: string;
  stage: "country" | "role" | "license_exp" | "age" | "passport" | "matched" | "handover";
}

export interface CounselorReply {
  text: string;
  quickReplies: string[];
  matchedJobIds: string[];
  offerHandover: boolean;
  nextState: CounselingState;
}

export const ETHICAL_DISCLAIMER_BN =
  "⚠️ গুরুত্বপূর্ণ নোট: AZTEC AI Counselor কোনো চাকরি বা ভিসার নিশ্চয়তা দেয় না। সব তথ্য AZTEC (RL-2145)-এর অনুমোদিত Job Circular অনুযায়ী দেওয়া হয়েছে—চূড়ান্ত যাচাই ও সিদ্ধান্তের দায়িত্ব AZTEC প্রতিনিধির।";

const COUNTRY_MATCHERS: { slug: string; label: string; patterns: RegExp }[] = [
  { slug: "saudi-arabia", label: "সৌদি আরব", patterns: /(সৌদি|saudi|ksa|রিয়াদ|রিয়াদ|জেদ্দা)/i },
  { slug: "uae", label: "সংযুক্ত আরব আমিরাত (UAE)", patterns: /(দুবাই|আমিরাত|uae|dubai|আবুধাবি)/i },
  { slug: "qatar", label: "কাতার", patterns: /(কাতার|qatar|দোহা)/i },
  { slug: "malaysia", label: "মালয়েশিয়া", patterns: /(মালয়েশিয়া|মালয়েশিয়া|malaysia|কুয়ালালামপুর)/i },
  { slug: "singapore", label: "সিঙ্গাপুর", patterns: /(সিঙ্গাপুর|singapore)/i },
  { slug: "oman", label: "ওমান", patterns: /(ওমান|oman|মাস্কাট)/i },
  { slug: "kuwait", label: "কুয়েত", patterns: /(কুয়েত|কুয়েত|kuwait)/i },
  { slug: "romania", label: "রোমানিয়া (ইউরোপ)", patterns: /(রোমানিয়া|রোমানিয়া|ইউরোপ|europe|romania)/i },
];

const ROLE_MATCHERS: { categorySlug: string; label: string; needsLicense: boolean; patterns: RegExp }[] = [
  { categorySlug: "driving", label: "ড্রাইভিং", needsLicense: true, patterns: /(ড্রাইভ|driver|driving|গাড়ি|গাড়ি|ট্রাক)/i },
  { categorySlug: "hospitality", label: "হোটেল ও কিচেন", needsLicense: false, patterns: /(হোটেল|hotel|waiter|kitchen|কিচেন|রেস্টুরেন্ট|হাউসকিপিং|ক্যাটারিং)/i },
  { categorySlug: "welding", label: "ওয়েল্ডার ও পাইপ ফিটার", needsLicense: false, patterns: /(ওয়েল্ড|ওয়েল্ড|weld|fitter|ফিটার|পাইপ)/i },
  { categorySlug: "electrical", label: "ইলেকট্রিশিয়ান / AC টেকনিশিয়ান", needsLicense: false, patterns: /(ইলেকট্রিক|electric|ac|hvac|টেকনিশিয়ান|টেকনিশিয়ান|এসি)/i },
  { categorySlug: "warehouse", label: "ওয়্যারহাউস ও প্যাকেজিং", needsLicense: false, patterns: /(ওয়্যারহাউস|ওয়্যারহাউস|warehouse|packing|প্যাকিং|প্যাকেজিং|লজিস্টিক)/i },
  { categorySlug: "factory", label: "ফ্যাক্টরি ও প্রোডাকশন", needsLicense: false, patterns: /(ফ্যাক্টরি|factory|production|অপারেটর|প্রোডাকশন|অ্যাসেম্বলি)/i },
  { categorySlug: "cleaning", label: "ক্লিনিং ও হেল্পার", needsLicense: false, patterns: /(ক্লিন|clean|হেল্পার|helper|সাধারণ কাজ|ফ্যাসিলিটি)/i },
];

export function detectCountry(text: string) {
  return COUNTRY_MATCHERS.find((c) => c.patterns.test(text));
}

export function detectRole(text: string) {
  return ROLE_MATCHERS.find((r) => r.patterns.test(text));
}

export function matchJobsFromState(jobs: JobCircular[], state: CounselingState): JobCircular[] {
  const activeJobs = jobs.filter((j) => j.status === "active");

  // Exact country + role match first
  let matches = activeJobs.filter((j) => {
    const countryOk = state.countrySlug ? j.countrySlug === state.countrySlug : true;
    const roleOk = state.roleKeyword ? j.categorySlug === state.roleKeyword : true;
    return countryOk && roleOk;
  });

  if (matches.length > 0) return matches.slice(0, 3);

  // Fallback to same country
  if (state.countrySlug) {
    matches = activeJobs.filter((j) => j.countrySlug === state.countrySlug);
    if (matches.length > 0) return matches.slice(0, 3);
  }

  // Fallback to same role
  if (state.roleKeyword) {
    matches = activeJobs.filter((j) => j.categorySlug === state.roleKeyword);
    if (matches.length > 0) return matches.slice(0, 3);
  }

  return activeJobs.slice(0, 2);
}

export function runLocalCounselorTurn(
  userText: string,
  prevState: CounselingState,
  jobs: JobCircular[]
): CounselorReply {
  const text = userText.trim();
  const state: CounselingState = { ...prevState };

  // 1. Handle IELTS / Student Visa clarification explicitly!
  if (/(ielts|আইইএলটিএস|student visa|স্টুডেন্ট ভিসা|পড়াশোনা|পড়াশোনা|university|ভার্সিটি|study abroad)/i.test(text)) {
    return {
      text:
        "ধন্যবাদ জিজ্ঞাসা করার জন্য! স্পষ্টভাবে জানিয়ে রাখি—**AZTEC Manpower (RL-2145)** কোনো **IELTS কোচিং বা Student Visa** এজেন্সি নয়।\n\nআমরা শুধুমাত্র গণপ্রজাতন্ত্রী বাংলাদেশ সরকার অনুমোদিত **সরাসরি Work Visa (বিদেশে চাকরির ভিসা)** নিয়ে কাজ করি—যেখানে **কোনো IELTS প্রয়োজন হয় না**।\n\nআপনি যদি বিদেশে **চাকরির (Work Visa)** জন্য যেতে চান, তবে বলুন কোন দেশে যেতে আগ্রহী?",
      quickReplies: ["🇸🇦 সৌদি আরব", "🇦🇪 দুবাই (UAE)", "🇷🇴 রোমানিয়া (ইউরোপ)", "🇲🇾 মালয়েশিয়া"],
      matchedJobIds: [],
      offerHandover: false,
      nextState: { stage: "country" },
    };
  }

  // 2. Direct job ID query (e.g. from clicking "AI-কে জিজ্ঞেস করুন" on a job card)
  const jobIdMatch = text.match(/AZT-[A-Z]{3}-\d+/i);
  if (jobIdMatch) {
    const foundJob = jobs.find((j) => j.id.toLowerCase() === jobIdMatch[0].toLowerCase());
    if (foundJob) {
      return {
        text:
          `আপনি **${foundJob.titleBn}** (${foundJob.id}) সম্পর্কে জানতে চেয়েছেন!\n\n` +
          `• **দেশ:** ${foundJob.countryFlag} ${foundJob.countryBn}\n` +
          `• **বেতন:** ${foundJob.salaryForeign} (${foundJob.salaryBdtApprox})\n` +
          `• **থাকা ও খাওয়া:** ${foundJob.accommodationFoodBn}\n` +
          `• **যোগ্যতা ও অভিজ্ঞতা:** ${foundJob.experienceBn} | বয়স: ${foundJob.ageLimitBn} | **IELTS লাগে না**\n` +
          `• **সুবিধা:** ${foundJob.prosBn[0]}\n` +
          `• **গুরুত্বপূর্ণ নোট:** ${foundJob.consOrNotesBn[0]}\n` +
          `• **প্রয়োজনীয় কাগজপত্র:** ${foundJob.requiredDocumentsBn.slice(0, 3).join(", ")}\n\n` +
          `${ETHICAL_DISCLAIMER_BN}\n\nআপনি কি এই চাকরির জন্য আগ্রহী? আপনার তথ্য AZTEC প্রতিনিধির কাছে পাঠাতে চান?`,
        quickReplies: ["হ্যাঁ, AZTEC প্রতিনিধির সাথে কথা বলব", "অন্য দেশের চাকরি দেখুন", "কাগজপত্র ও প্রক্রিয়া জানুন"],
        matchedJobIds: [foundJob.id],
        offerHandover: true,
        nextState: {
          countrySlug: foundJob.countrySlug,
          countryLabel: foundJob.countryBn,
          roleKeyword: foundJob.categorySlug,
          roleLabel: foundJob.categoryBn,
          stage: "matched",
        },
      };
    }
  }

  // 3. Direct intent: Free food/accommodation or No experience jobs
  if (/(ফ্রি থাকা|free food|অভিজ্ঞতা ছাড়া|অভিজ্ঞতা ছাড়া|fresher|নতুন কর্মী)/i.test(text)) {
    const friendlyJobs = jobs
      .filter((j) => j.status === "active" && (j.noExperienceOk || j.freeFoodAndAccommodation))
      .slice(0, 3);
    const listText = friendlyJobs
      .map(
        (j) =>
          `• **${j.titleBn}** (${j.id}) — ${j.salaryForeign} (${j.salaryBdtApprox}) | ${j.accommodationFoodBn}`
      )
      .join("\n");
    return {
      text:
        `এই মুহূর্তে অভিজ্ঞতা ছাড়াই এবং ফ্রি থাকা-খাওয়া সুবিধাসহ আমাদের সেরা অনুমোদিত Work Visa সার্কুলারগুলো হলো:\n\n${listText}\n\nসবগুলো চাকরিতেই **কোনো IELTS লাগবে না**।\n\n${ETHICAL_DISCLAIMER_BN}\n\nএর মধ্যে কোন দেশ বা কাজটি আপনার পছন্দ? অথবা সরাসরি AZTEC প্রতিনিধির সাথে কথা বলতে চান?`,
      quickReplies: ["হ্যাঁ, AZTEC প্রতিনিধির সাথে কথা বলব", "🇸🇦 সৌদি আরব", "🇦🇪 দুবাই (UAE)", "🇲🇾 মালয়েশিয়া"],
      matchedJobIds: friendlyJobs.map((j) => j.id),
      offerHandover: true,
      nextState: { ...state, stage: "matched" },
    };
  }

  // 4. Direct intent: Process / Documents / Cost / License
  if (/(প্রক্রিয়া|প্রক্রিয়া|process|কাগজপত্র|document|কি কি লাগবে|কী কী লাগবে)/i.test(text)) {
    return {
      text:
        "**বিদেশে Work Visa-তে যাওয়ার ৬টি সহজ ধাপ:**\n" +
        "১. অনলাইন আবেদন ও প্রাথমিক যাচাই\n" +
        "২. কোম্পানি ডেলিগেট ইন্টারভিউ / Trade Test\n" +
        "৩. অনুমোদিত মেডিকেল চেকআপ (GAMCA / FOMEMA)\n" +
        "৪. অফার লেটার ও ভিসা স্ট্যাম্পিং\n" +
        "৫. BMET ফিঙ্গারপ্রিন্ট, স্মার্ট কার্ড ও প্রি-ডিপারচার ট্রেনিং\n" +
        "৬. ফ্লাইট টিকিট ও নিরাপদ যাত্রা\n\n" +
        "**সাধারণত যেসব কাগজপত্র লাগে:** বৈধ পাসপোর্ট (ন্যূনতম ১ বছর মেয়াদ), NID, সাদা ব্যাকগ্রাউন্ড ছবি, পুলিশ ক্লিয়ারেন্স ও অভিজ্ঞতা/লাইসেন্স (প্রযোজ্য ক্ষেত্রে)।\n\nআপনি কোন দেশে কোন কাজের জন্য যেতে চান? বলুন, আমি উপযুক্ত সার্কুলার খুঁজে দিচ্ছি!",
      quickReplies: ["🇸🇦 সৌদি আরব", "🇦🇪 দুবাই (UAE)", "🇶🇦 কাতার", "🇷🇴 রোমানিয়া (ইউরোপ)"],
      matchedJobIds: [],
      offerHandover: false,
      nextState: state,
    };
  }

  // 5. Handover request
  if (/(প্রতিনিধি|কথা বলব|হ্যান্ডওভার|যোগাযোগ|handover|agent|human|কল করুন)/i.test(text)) {
    return {
      text:
        "অবশ্যই! নিচের **'AZTEC প্রতিনিধির সাথে সংযুক্ত হোন'** ফর্মে আপনার নাম ও মোবাইল/WhatsApp নম্বর দিয়ে সম্মতি দিলেই আপনার কথোপকথনের সারাংশ ও পছন্দের চাকরি আমাদের বনানী অফিসের প্রতিনিধির কাছে পৌঁছে যাবে। তিনি দ্রুত আপনার সাথে যোগাযোগ করবেন।",
      quickReplies: ["নতুন করে চাকরি খুঁজুন"],
      matchedJobIds: matchJobsFromState(jobs, state).map((j) => j.id),
      offerHandover: true,
      nextState: { ...state, stage: "handover" },
    };
  }

  // 6. Reset flow
  if (/(নতুন করে|আবার শুরু|restart|reset|অন্য দেশ)/i.test(text)) {
    return {
      text: "আসসালামু আলাইকুম! আসুন নতুন করে খুঁজি। আপনি কোন দেশে Work Visa-তে চাকরি করতে আগ্রহী?",
      quickReplies: ["🇸🇦 সৌদি আরব", "🇦🇪 দুবাই (UAE)", "🇶🇦 কাতার", "🇲🇾 মালয়েশিয়া", "🇷🇴 রোমানিয়া (ইউরোপ)"],
      matchedJobIds: [],
      offerHandover: false,
      nextState: { stage: "country" },
    };
  }

  // Extract any country / role / age / yes-no passively from user message
  const detectedCountry = detectCountry(text);
  const detectedRole = detectRole(text);
  if (detectedCountry) {
    state.countrySlug = detectedCountry.slug;
    state.countryLabel = detectedCountry.label;
  }
  if (detectedRole) {
    state.roleKeyword = detectedRole.categorySlug;
    state.roleLabel = detectedRole.label;
  }

  // Extract age if mentioned (Bengali or English digits)
  const normalizedDigits = text.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
  const ageMatch = normalizedDigits.match(/\b(1[89]|[2-5][0-9])\b/);
  if (state.stage === "age" || /(বয়স|বয়স|বছর|age|years)/i.test(text)) {
    if (ageMatch) state.age = `${ageMatch[1]} বছর`;
  }

  // Guided multi-turn counseling state machine (exact client scenario!)
  if (!state.countrySlug) {
    return {
      text: "আপনাকে স্বাগতম! আমি **AZTEC AI Counselor**। আপনি কোন দেশে Work Visa-তে চাকরি করতে আগ্রহী?",
      quickReplies: ["🇸🇦 সৌদি আরব", "🇦🇪 দুবাই (UAE)", "🇶🇦 কাতার", "🇲🇾 মালয়েশিয়া", "🇷🇴 রোমানিয়া (ইউরোপ)"],
      matchedJobIds: [],
      offerHandover: false,
      nextState: { ...state, stage: "country" },
    };
  }

  if (!state.roleKeyword) {
    return {
      text: `ধন্যবাদ! **${state.countryLabel}**-এ আপনি কোন ধরনের কাজ করতে চান?`,
      quickReplies: ["ড্রাইভিং", "হোটেল ও কিচেন", "ইলেকট্রিশিয়ান / AC", "ওয়েল্ডার", "ফ্যাক্টরি / ওয়্যারহাউস", "ক্লিনিং / হেল্পার"],
      matchedJobIds: [],
      offerHandover: false,
      nextState: { ...state, stage: "role" },
    };
  }

  if (!state.hasLicenseOrExp) {
    if (state.stage === "license_exp") {
      state.hasLicenseOrExp = text;
    } else {
      const isDriving = state.roleKeyword === "driving";
      return {
        text: isDriving
          ? "দারুণ! আপনার কি বৈধ **Driving License** আছে? (বাংলাদেশি অথবা GCC লাইসেন্স)"
          : `চমৎকার! **${state.roleLabel}** কাজে আপনার কি পূর্ব অভিজ্ঞতা আছে, নাকি আপনি নতুন (Fresher)?`,
        quickReplies: isDriving
          ? ["হ্যাঁ, বৈধ ড্রাইভিং লাইসেন্স আছে", "না, এখনো লাইসেন্স নেই"]
          : ["হ্যাঁ, ২+ বছর অভিজ্ঞতা আছে", "না, আমি নতুন (Fresher)"],
        matchedJobIds: [],
        offerHandover: false,
        nextState: { ...state, stage: "license_exp" },
      };
    }
  }

  if (!state.age) {
    if (state.stage === "age") {
      state.age = ageMatch ? `${ageMatch[1]} বছর` : text;
    } else {
      return {
        text: "ধন্যবাদ! আপনার বর্তমান **বয়স কত**?",
        quickReplies: ["২২ বছর", "২৬ বছর", "৩০ বছর", "৩৫ বছর"],
        matchedJobIds: [],
        offerHandover: false,
        nextState: { ...state, stage: "age" },
      };
    }
  }

  if (!state.hasPassport) {
    if (state.stage === "passport") {
      state.hasPassport = text;
    } else {
      return {
        text: "আর একটি তথ্য — আপনার কি বৈধ **পাসপোর্ট** আছে?",
        quickReplies: ["হ্যাঁ, পাসপোর্ট আছে", "না, এখনো পাসপোর্ট করিনি"],
        matchedJobIds: [],
        offerHandover: false,
        nextState: { ...state, stage: "passport" },
      };
    }
  }

  // All 5 counseling answers collected! Match against live AZTEC database
  const matched = matchJobsFromState(jobs, state);
  const topJob = matched[0];
  const noPassportNote = /(না|নেই|no)/i.test(state.hasPassport)
    ? "\n📌 **পাসপোর্ট পরামর্শ:** পাসপোর্ট না থাকলেও আপনি প্রাথমিক আবেদন করতে পারবেন; তবে ভিসা প্রসেসিংয়ের আগে ই-পাসপোর্ট করে নিতে হবে।"
    : "";
  const noLicenseNote =
    state.roleKeyword === "driving" && /(না|নেই|no)/i.test(state.hasLicenseOrExp)
      ? "\n📌 **লাইসেন্স নোট:** ড্রাইভিং পদের জন্য বৈধ ড্রাইভিং লাইসেন্স বাধ্যতামূলক। লাইসেন্স না থাকলে আপনি হোটেল, ওয়্যারহাউস বা ফ্যাক্টরি পদে আবেদন করতে পারেন।"
      : "";

  if (!topJob) {
    return {
      text: `ধন্যবাদ! এই মুহূর্তে ${state.countryLabel}-এ আপনার পছন্দের পদে সরাসরি সার্কুলার নেই, তবে আমাদের প্রতিনিধি আপনার প্রোফাইল সেভ করে নতুন সার্কুলার এলেই জানাতে পারবেন।\n\n${ETHICAL_DISCLAIMER_BN}`,
      quickReplies: ["হ্যাঁ, AZTEC প্রতিনিধির সাথে কথা বলব", "নতুন করে চাকরি খুঁজুন"],
      matchedJobIds: [],
      offerHandover: true,
      nextState: { ...state, stage: "matched" },
    };
  }

  const exactMatchNote =
    topJob.countrySlug === state.countrySlug && topJob.categorySlug === state.roleKeyword
      ? `চমৎকার! আপনার তথ্য যাচাই করে AZTEC-এর ডাটাবেজে **উপযুক্ত অনুমোদিত Job Circular** পাওয়া গেছে:`
      : `আপনার পছন্দের কাছাকাছি আমাদের বর্তমান **অনুমোদিত Job Circular** পাওয়া গেছে:`;

  return {
    text:
      `${exactMatchNote}\n\n` +
      `🔹 **${topJob.titleBn}** (Job ID: ${topJob.id})\n` +
      `• **বেতন:** ${topJob.salaryForeign} (${topJob.salaryBdtApprox})\n` +
      `• **ডিউটি ও চুক্তি:** ${topJob.dutyHoursBn} | মেয়াদ: ${topJob.contractPeriodBn}\n` +
      `• **থাকা-খাওয়া ও মেডিকেল:** ${topJob.accommodationFoodBn}\n` +
      `• **যোগ্যতা:** ${topJob.educationBn} | বয়স: ${topJob.ageLimitBn}\n` +
      `• **সুবিধা:** ${topJob.prosBn[0]}\n` +
      `• **বিবেচ্য বিষয়:** ${topJob.consOrNotesBn[0]}\n` +
      `• **প্রয়োজনীয় কাগজপত্র:** ${topJob.requiredDocumentsBn.slice(0, 3).join(", ")}\n` +
      `• **খরচ সংক্রান্ত তথ্য:** ${topJob.estimatedCostNoteBn}` +
      `${noLicenseNote}${noPassportNote}\n\n` +
      `${ETHICAL_DISCLAIMER_BN}\n\nআপনি কি আগ্রহী? আপনার সম্মতি থাকলে আমি আপনার তথ্য ও এই আলোচনার সারাংশ আমাদের **AZTEC প্রতিনিধি**-এর কাছে পাঠিয়ে দিতে পারি।`,
    quickReplies: ["হ্যাঁ, AZTEC প্রতিনিধির সাথে কথা বলব", "কাগজপত্র ও প্রক্রিয়া জানুন", "নতুন করে চাকরি খুঁজুন"],
    matchedJobIds: matched.map((j) => j.id),
    offerHandover: true,
    nextState: { ...state, stage: "matched" },
  };
}
