"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  BookOpenText,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  CircleCheck,
  ClipboardCheck,
  GraduationCap,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
} from "lucide-react";
import { COMPANY_INFO, COUNTRIES, TRADE_CATEGORIES } from "@/lib/constants";
import { SUCCESS_STORIES } from "@/lib/seed-data";
import { useAztecStore } from "@/context/AztecStoreContext";
import JobCircularCard from "@/components/JobCircularCard";

const PROCESS_STEPS = [
  {
    num: "ধাপ ০১",
    title: "Online Apply ও প্রাথমিক যাচাই",
    desc: "ওয়েবসাইট বা AI চাকরি সহায়তার মাধ্যমে আবেদন করে সাথে সাথে Application ID ও QR Code নিন।",
  },
  {
    num: "ধাপ ০২",
    title: "কোম্পানি Interview ও Trade Test",
    desc: "বিদেশি নিয়োগকারী কোম্পানির প্রতিনিধি কর্তৃক সাক্ষাৎকার ও প্রয়োজনীয় ব্যবহারিক দক্ষতা পরীক্ষা।",
  },
  {
    num: "ধাপ ০৩",
    title: "অনুমোদিত Medical চেকআপ",
    desc: "GAMCA / অনুমোদিত মেডিকেল সেন্টারে স্বাস্থ্য পরীক্ষা এবং ফিটনেস রিপোর্ট যাচাই।",
  },
  {
    num: "ধাপ ০৪",
    title: "চুক্তিপত্র ও Work Visa স্ট্যাম্পিং",
    desc: "অফিশিয়াল Employment Contract বুঝিয়ে দেওয়ার পর দূতাবাসে বৈধ Work Visa প্রক্রিয়াকরণ।",
  },
  {
    num: "ধাপ ০৫",
    title: "BMET স্মার্ট কার্ড ও প্রি-ডিপারচার ট্রেনিং",
    desc: "ফিঙ্গারপ্রিন্ট, BMET ক্লিয়ারেন্স এবং কর্মক্ষেত্রের নিরাপত্তা ও কাজের প্রস্তুতি প্রশিক্ষণ।",
  },
  {
    num: "ধাপ ০৬",
    title: "এয়ার টিকিট ও নিরাপদ যাত্রা",
    desc: "ফ্লাইট ব্রিফিং শেষে টিকিট, পাসপোর্ট ও ভিসা হস্তান্তর এবং বিদেশে কোম্পানির রিসিভিং।",
  },
];

export default function HomePage() {
  const router = useRouter();
  const { jobs, blogPosts, openAiChat, addJobAlert } = useAztecStore();

  const [keyword, setKeyword] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");

  const [alertContact, setAlertContact] = useState("");
  const [alertCountry, setAlertCountry] = useState("সৌদি আরব");
  const [alertDone, setAlertDone] = useState(false);

  const activeJobs = useMemo(() => jobs.filter((j) => j.status === "active"), [jobs]);

  const countryCounts = useMemo(() => {
    const map: Record<string, { jobs: number; vacancies: number }> = {};
    for (const job of activeJobs) {
      if (!map[job.countrySlug]) map[job.countrySlug] = { jobs: 0, vacancies: 0 };
      map[job.countrySlug].jobs += 1;
      map[job.countrySlug].vacancies += job.vacancies;
    }
    return map;
  }, [activeJobs]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("q", keyword.trim());
    if (country) params.set("country", country);
    if (category) params.set("category", category);
    router.push(`/jobs${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const handleAlertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertContact.trim()) return;
    addJobAlert({
      phoneOrEmail: alertContact.trim(),
      preferredCountry: alertCountry,
      preferredTrade: "সকল Work Visa",
    });
    setAlertContact("");
    setAlertDone(true);
  };

  return (
    <div>
      {/* 0. FULL-BLEED ARCHITECTURAL HERO */}
      <section className="relative isolate flex min-h-[33rem] sm:min-h-[38rem] items-center overflow-hidden bg-foreground text-background">
        <Image
          src="/images/hero-workers.jpg"
          alt="AZTEC বাংলাদেশি দক্ষ কর্মী — বিদেশে Work Visa চাকরি"
          fill
          priority
          className="object-cover object-[center_42%] -z-20"
        />
        <div className="absolute inset-0 bg-foreground/60 -z-10" />

        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 border border-background/35 bg-background/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-background backdrop-blur-xs">
              <BadgeCheck className="size-4 text-accent shrink-0" />
              <span>
                সরকার অনুমোদিত · Recruiting Licence {COMPANY_INFO.licenseNo} · শুধুমাত্র Work Visa (IELTS / Student Visa নয়)
              </span>
            </div>

            <h1 className="max-w-2xl text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight text-background">
              বিদেশে চাকরির সুযোগ খুঁজুন
            </h1>

            <p className="mt-5 max-w-2xl text-base sm:text-xl leading-8 text-background/90">
              <strong>{COMPANY_INFO.name}</strong>-এর মাধ্যমে কোনো IELTS বা দালাল ছাড়াই সৌদি আরব, দুবাই, কাতার, মালয়েশিয়া, সিঙ্গাপুর ও ইউরোপে সরাসরি কোম্পানির <strong>Work Visa</strong> চাকরিতে অনলাইনে আবেদন করুন এবং <strong>AI চাকরি সহায়তা</strong> থেকে বাংলায় ফ্রি পরামর্শ নিন।
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/jobs"
                className="inline-flex items-center justify-center gap-2 h-11 px-7 rounded-sm bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-sm shadow transition-colors"
              >
                <span>চাকরির সুযোগ দেখুন</span>
                <ArrowRight className="size-4" />
              </Link>
              <button
                type="button"
                onClick={() => openAiChat()}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-sm border border-background/60 bg-background/10 hover:bg-background/20 text-background font-bold text-sm transition-colors cursor-pointer"
              >
                <MessageCircle className="size-4 text-accent" />
                <span>AI Counselor-এর সাথে কথা বলুন</span>
              </button>
              <Link
                href="/process"
                className="inline-flex items-center justify-center h-11 px-6 rounded-sm border border-background/40 hover:bg-background/15 text-background/95 font-semibold text-sm transition-colors"
              >
                বিদেশযাত্রার ধাপ জানুন
              </Link>
            </div>
          </div>
        </div>

        {/* Signature Sharp Bottom-Right Corner Card */}
        <div className="hidden lg:block absolute bottom-0 right-0 w-80 border-l border-t border-background/25 bg-foreground/75 backdrop-blur-xs p-5 text-background">
          <div className="text-sm font-extrabold tracking-wide text-accent">
            {COMPANY_INFO.shortName} · {COMPANY_INFO.licenseNo}
          </div>
          <p className="text-sm text-background/85 mt-1 leading-relaxed">
            {COMPANY_INFO.taglineBn}
          </p>
        </div>
      </section>

      {/* 1. MINT JOB SEARCH FILTER BAND */}
      <section className="border-b border-border bg-secondary py-7">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <form
            onSubmit={handleSearch}
            className="grid gap-3 md:grid-cols-[1.25fr_0.9fr_0.9fr_auto] items-end"
          >
            <div>
              <label className="block text-xs font-bold text-secondary-foreground mb-1.5">
                কাজের নাম বা Job ID খুঁজুন
              </label>
              <div className="relative">
                <Search className="size-4 text-muted-foreground absolute left-3.5 top-4" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="যেমন: Driver, Hotel, Welder, AZT-KSA-204"
                  className="w-full h-12 pl-10 pr-3 rounded-sm border border-input bg-background text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-secondary-foreground mb-1.5">
                পছন্দের দেশ
              </label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full h-12 px-3 rounded-sm border border-input bg-background text-sm font-medium text-foreground focus:outline-none focus:border-primary"
              >
                <option value="">সব দেশ দেখুন</option>
                {COUNTRIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.flag} {c.nameBn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-secondary-foreground mb-1.5">
                পেশা / কাজের ধরন
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-12 px-3 rounded-sm border border-input bg-background text-sm font-medium text-foreground focus:outline-none focus:border-primary"
              >
                <option value="">সব পেশা</option>
                {TRADE_CATEGORIES.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.nameBn}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="h-12 px-6 rounded-sm bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Search className="size-4" />
              <span>চাকরি খুঁজুন</span>
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
            <span className="font-semibold text-secondary-foreground">দ্রুত ফিল্টার:</span>
            <Link
              href="/jobs?freeFood=1"
              className="px-2.5 py-1 rounded-sm border border-input bg-background hover:border-primary text-foreground font-semibold transition-colors"
            >
              থাকা-খাওয়া ফ্রি
            </Link>
            <Link
              href="/jobs?noExp=1"
              className="px-2.5 py-1 rounded-sm border border-input bg-background hover:border-primary text-foreground font-semibold transition-colors"
            >
              অভিজ্ঞতা ছাড়াই (Fresher)
            </Link>
            <Link
              href="/jobs?country=saudi-arabia&category=driving"
              className="px-2.5 py-1 rounded-sm border border-input bg-background hover:border-primary text-foreground font-semibold transition-colors"
            >
              🇸🇦 সৌদি আরব ড্রাইভিং
            </Link>
            <Link
              href="/jobs?country=romania"
              className="px-2.5 py-1 rounded-sm border border-input bg-background hover:border-primary text-foreground font-semibold transition-colors"
            >
              🇷🇴 ইউরোপ Work Visa (No IELTS)
            </Link>
          </div>
        </div>
      </section>

      {/* 2. TRUST / VERIFICATION STRIP */}
      <section className="py-8 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 border-y border-border py-5 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <ShieldCheck className="size-6 text-primary shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-foreground">
                  সরকারি লাইসেন্স {COMPANY_INFO.licenseNo}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  প্রবাসী কল্যাণ মন্ত্রণালয় অনুমোদিত ও BAIRA সদস্য — সরাসরি বৈধ Work Visa।
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="size-6 text-primary shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-foreground">
                  {COMPANY_INFO.officeBn}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  সরাসরি অফিসে এসে যাচাই ও হটলাইন {COMPANY_INFO.hotlineDisplay}-এ যোগাযোগ।
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <UserRoundCheck className="size-6 text-primary shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-foreground">
                  IELTS বা Student Visa নয় — শুধু চাকরি
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  QR Code Application ID, ৮-ধাপে লাইভ ট্র্যাকিং ও ২৪/৭ বাংলা AI সহায়তা।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RECENT JOB CIRCULARS */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-sm font-bold text-primary">অনুমোদিত নিয়োগ বিজ্ঞপ্তি</div>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-foreground">
                সাম্প্রতিক চাকরির বিজ্ঞপ্তি (Latest Job Circulars)
              </h2>
            </div>
            <Link
              href="/jobs"
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-sm border border-input bg-background hover:bg-secondary text-sm font-semibold text-foreground w-fit transition-colors"
            >
              <span>সব চাকরি দেখুন ({activeJobs.length})</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          {/* Pale Sand Clarity Callout */}
          <div className="border border-accent bg-accent/70 px-4 py-3 rounded-sm text-xs sm:text-sm text-accent-foreground flex flex-wrap items-center gap-2">
            <span className="font-extrabold">Work Visa নোট:</span>
            <span>
              এখানে প্রকাশিত প্রতিটি বিজ্ঞপ্তি সরাসরি বিদেশে চাকরির জন্য — কোনো IELTS বা Student Visa নয়। চূড়ান্ত যাচাই ও বেতন চুক্তি AZTEC ({COMPANY_INFO.licenseNo}) প্রতিনিধি নিশ্চিত করবেন।
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {activeJobs.slice(0, 6).map((job) => (
              <JobCircularCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. HAIRLINE-DIVIDED COUNTRY MATRIX */}
      <section className="border-y border-border bg-secondary/60 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-sm font-bold text-primary">দেশভিত্তিক Work Visa</div>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-foreground">
                কোন দেশে কাজ খুঁজছেন?
              </h2>
            </div>
            <Link
              href="/countries"
              className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
            >
              <span>সব দেশের বিস্তারিত দেখুন</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {COUNTRIES.map((c) => {
              const info = countryCounts[c.slug] || { jobs: 0, vacancies: 0 };
              return (
                <Link
                  key={c.slug}
                  href={`/jobs?country=${c.slug}`}
                  className="group bg-background hover:bg-card p-5 sm:p-6 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="size-12 bg-secondary border border-border/60 flex items-center justify-center text-2xl shrink-0">
                      {c.flag}
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-base text-foreground truncate">
                        {c.nameBn}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {info.vacancies > 0 ? `${info.vacancies} জন চাহিদা` : "শীঘ্রই আসছে"} · {c.avgSalaryBdt}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="size-4 text-primary shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CURRENTLY HIRING TRADES MATRIX + 6-STEP EDITORIAL PROCESS */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Active Trades */}
          <div className="space-y-6">
            <div className="space-y-1.5">
              <div className="text-sm font-bold text-primary">চলমান পেশাভিত্তিক চাহিদা</div>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-foreground">
                বর্তমানে যেসব পদের জন্য কর্মী নিয়োগ চলছে
              </h2>
            </div>

            <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {TRADE_CATEGORIES.map((trade) => (
                <Link
                  key={trade.slug}
                  href={`/jobs?category=${trade.slug}`}
                  className="group bg-card hover:bg-secondary/50 p-5 flex flex-col justify-between gap-2 transition-colors"
                >
                  <div>
                    <div className="text-base font-bold text-foreground group-hover:text-primary">
                      {trade.nameBn}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{trade.nameEn}</div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border/70 text-xs">
                    <span className="font-bold text-primary">{trade.sampleSalaryBdt}</span>
                    <ArrowRight className="size-3.5 text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* 6-Step Editorial Process */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <div className="text-sm font-bold text-primary">স্বচ্ছ প্রক্রিয়া</div>
                <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-foreground">
                  আবেদন থেকে যাত্রা — ধাপে ধাপে
                </h2>
              </div>
              <Link
                href="/process"
                className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>সব ধাপ ও কাগজপত্র দেখুন</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PROCESS_STEPS.map((s) => (
                <div key={s.num} className="border-l-2 border-primary pl-5 py-1 space-y-1.5">
                  <div className="text-sm font-extrabold text-primary">{s.num}</div>
                  <h3 className="text-lg font-bold leading-7 text-foreground">{s.title}</h3>
                  <p className="text-sm leading-7 text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. DARK EMERALD INSTITUTIONAL SUPPORT & AI COUNSELOR BAND (High-Contrast Fixed!) */}
      <section className="bg-primary py-12 sm:py-16 text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="text-sm font-bold text-accent">
                AZTEC সাপোর্ট ও AI চাকরি সহায়তা
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-primary-foreground">
                নিয়োগের আগে প্রয়োজনীয় তথ্য, প্রশিক্ষণ ও বাংলা AI কাউন্সেলিং
              </h2>
              <p className="text-base leading-7 text-primary-foreground/85">
                বিদেশে যাওয়ার আগে সঠিক তথ্য জানুন, ট্রেড ও সেফটি প্রশিক্ষণ নিন এবং আমাদের AI Counselor-এর কাছে বাংলায় আপনার যোগ্যতা যাচাই করুন।
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openAiChat("সৌদি আরব")}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-sm bg-accent text-accent-foreground hover:bg-accent/90 text-sm font-bold cursor-pointer"
              >
                <Sparkles className="size-4" />
                <span>AI চ্যাট শুরু করুন</span>
              </button>
              <Link
                href="/services"
                className="inline-flex items-center justify-center h-10 px-5 rounded-sm bg-secondary text-secondary-foreground hover:bg-secondary/90 text-sm font-bold"
              >
                সেবাগুলো দেখুন
              </Link>
              <Link
                href="/training"
                className="inline-flex items-center justify-center h-10 px-5 rounded-sm border border-primary-foreground/40 hover:bg-primary-foreground/10 text-primary-foreground text-sm font-semibold"
              >
                প্রশিক্ষণ জানুন
              </Link>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: BriefcaseBusiness,
                title: "সরাসরি Work Visa নিয়োগ",
                desc: "বিদেশি কোম্পানির বৈধ চাহিদাপত্র অনুযায়ী দক্ষ ও সাধারণ কর্মী প্রেরণ — কোনো IELTS প্রয়োজন নেই।",
              },
              {
                icon: ClipboardCheck,
                title: "QR ID ও ৮-ধাপে ট্র্যাকিং",
                desc: "অনলাইনে আবেদন করলেই QR Code সহ Application ID এবং প্রতিটি ধাপের লাইভ আপডেট।",
              },
              {
                icon: GraduationCap,
                title: "ট্রেড ও সেফটি প্রশিক্ষণ",
                desc: "ডেলিগেট ইন্টারভিউ প্রস্তুতি, কাজের ব্যবহারিক ভাষা, বিদেশের আইন ও Workplace Safety।",
              },
              {
                icon: BookOpenText,
                title: "AI Counselor ও Human Handover",
                desc: "Website, WhatsApp ও Messenger-এ বাংলায় প্রাথমিক পরামর্শ এবং আগ্রহী হলে সরাসরি AZTEC প্রতিনিধির সাথে সংযোগ।",
              },
            ].map((col) => {
              const Icon = col.icon;
              return (
                <div
                  key={col.title}
                  className="border-t border-primary-foreground/30 pt-4 space-y-2.5"
                >
                  <Icon className="size-6 text-accent" />
                  <h3 className="text-base font-bold text-primary-foreground">{col.title}</h3>
                  <p className="text-sm leading-6 text-primary-foreground/80">{col.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Interactive AI Prompt Chips Strip */}
          <div className="border border-primary-foreground/25 bg-foreground/25 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="text-sm font-semibold text-primary-foreground">
              AI Counselor-কে সরাসরি জিজ্ঞেস করুন (ট্যাপ করুন):
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "🇸🇦 সৌদি আরবে ড্রাইভিং চাকরি আছে?",
                "ফ্রি থাকা-খাওয়া ও অভিজ্ঞতা ছাড়া Job",
                "IELTS ছাড়া ইউরোপ যাওয়া যাবে?",
                "বিদেশে যেতে কী কী কাগজপত্র লাগে?",
              ].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => openAiChat(q)}
                  className="px-3 py-1.5 rounded-sm border border-primary-foreground/35 bg-primary-foreground/10 hover:bg-accent hover:text-accent-foreground text-xs font-semibold transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. VERIFIED WORKER SUCCESS STORIES + PROBASHI BLOG */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Success Stories */}
          <div className="space-y-6">
            <div className="space-y-1.5">
              <div className="text-sm font-bold text-primary">সফল প্রবাসীদের অভিজ্ঞতা</div>
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-foreground">
                সফল কর্মী নিয়োগের গল্প
              </h2>
            </div>

            <div className="grid gap-px border border-border bg-border md:grid-cols-3">
              {SUCCESS_STORIES.map((story) => (
                <div key={story.name} className="bg-card p-6 flex flex-col justify-between gap-4">
                  <p className="text-sm leading-7 text-foreground">
                    &ldquo;{story.quoteBn}&rdquo;
                  </p>
                  <div className="border-t border-border pt-4 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-foreground">{story.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {story.homeDistrict} → {story.country} ({story.role})
                      </div>
                    </div>
                    <span className="rounded-md bg-secondary text-secondary-foreground px-2.5 py-1 text-xs font-bold">
                      {story.monthlySavingBn}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Probashi News & Blog */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <div className="text-sm font-bold text-primary">প্রবাসী খবর ও গাইড</div>
                <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-foreground">
                  জানুন, বুঝুন, তারপর সিদ্ধান্ত নিন (Probashi Blog)
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>সব প্রবাসী নিউজ পড়ুন</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {blogPosts.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col border border-border bg-card hover:border-primary/50 transition-colors"
                >
                  <div className="relative aspect-[3/2] overflow-hidden bg-secondary">
                    <Image
                      src={post.coverImage}
                      alt={post.titleBn}
                      fill
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold">
                        <span className="text-primary">{post.categoryBn}</span>
                        <span className="text-muted-foreground">· {post.readTimeBn}</span>
                      </div>
                      <h3 className="text-lg font-bold leading-7 text-foreground group-hover:text-primary transition-colors">
                        {post.titleBn}
                      </h3>
                      <p className="text-sm leading-6 text-muted-foreground line-clamp-2">
                        {post.excerptBn}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-primary">
                      <span>পড়ুন</span>
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. PRE-FOOTER JOB ALERT + VERIFICATION & EMPLOYER CTA BAND */}
      <section className="border-y border-border bg-secondary/60 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Job Alert + Foreign Employer Split */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-primary">
                <Bell className="size-4" />
                <span>ফ্রি Job Alert Subscription</span>
              </div>
              <h3 className="text-xl font-bold text-foreground">
                নতুন Work Visa সার্কুলার এলেই মোবাইলে আপডেট পান
              </h3>
              {alertDone ? (
                <div className="border border-primary/30 bg-secondary p-4 text-sm font-semibold text-primary flex items-center gap-2">
                  <CheckCircle2 className="size-5 shrink-0" />
                  <span>ধন্যবাদ! আপনার Job Alert চালু হয়েছে।</span>
                </div>
              ) : (
                <form onSubmit={handleAlertSubmit} className="grid gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    required
                    value={alertContact}
                    onChange={(e) => setAlertContact(e.target.value)}
                    placeholder="WhatsApp নম্বর বা Email"
                    className="h-11 px-3 rounded-sm border border-input bg-background text-sm focus:outline-none focus:border-primary"
                  />
                  <select
                    value={alertCountry}
                    onChange={(e) => setAlertCountry(e.target.value)}
                    className="h-11 px-3 rounded-sm border border-input bg-background text-sm font-medium focus:outline-none focus:border-primary"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.slug} value={c.nameBn}>
                        {c.flag} {c.nameBn}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="h-11 px-4 rounded-sm bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold cursor-pointer"
                  >
                    সাবস্ক্রাইব করুন
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 border border-border bg-background p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-sm font-bold text-primary">
                  <Building2 className="size-4" />
                  <span>For Foreign Employers</span>
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  বিদেশি কোম্পানির জন্য দক্ষ কর্মী প্রয়োজন?
                </h3>
                <p className="text-sm text-muted-foreground leading-6">
                  Trade Testing, BMET Compliance & Fast Mobilization via Govt. Licensed Agency ({COMPANY_INFO.licenseNo}).
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/services#employer-form"
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-sm bg-primary text-primary-foreground text-xs font-bold"
                >
                  <span>Manpower Demand ফর্ম</span>
                  <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center h-10 px-4 rounded-sm border border-input bg-card text-xs font-bold text-foreground"
                >
                  যোগাযোগ করুন
                </Link>
              </div>
            </div>
          </div>

          {/* Exact Pre-Footer Verification CTA Row */}
          <div className="border-t border-border pt-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div className="flex items-start gap-3 max-w-3xl">
              <CircleCheck className="size-6 text-primary shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  প্রতিটি শর্ত যাচাই করুন, তারপর আবেদন করুন
                </h2>
                <p className="text-sm leading-7 text-muted-foreground">
                  আবেদনের আগে বেতন, থাকা-খাওয়া, চুক্তির মেয়াদ ও সরকারি লাইসেন্স ({COMPANY_INFO.licenseNo}) ভালোভাবে জেনে নিন। কোনো প্রশ্ন থাকলে আমাদের FAQ পড়ুন অথবা বনানী অফিসে যোগাযোগ করুন।
                </p>
              </div>
            </div>
            <Link
              href="/faq"
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-sm bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold w-fit"
            >
              <span>সচরাচর প্রশ্ন দেখুন</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
