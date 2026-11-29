"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Lock,
  MessageCircle,
  Newspaper,
  Plus,
  RotateCcw,
  Trash2,
  UserCog,
  Users,
} from "lucide-react";
import {
  APPLICATION_STATUSES,
  COMPANY_INFO,
  COUNTRIES,
  REPRESENTATIVES,
  STATUS_MAP,
  TRADE_CATEGORIES,
} from "@/lib/constants";
import { useAztecStore } from "@/context/AztecStoreContext";
import PageHeader from "@/components/PageHeader";
import type { ApplicationStatus, BlogPost, JobCircular } from "@/types/aztec";

type AdminTab = "overview" | "jobs" | "candidates" | "ai_leads" | "blog" | "employers";
type UserRole = "super_admin" | "rep_rafi";

export default function AdminPage() {
  const {
    jobs,
    applications,
    aiLeads,
    blogPosts,
    employerRequests,
    notifications,
    jobAlerts,
    trainingRegistrations,
    addJob,
    toggleJobStatus,
    deleteJob,
    updateApplicationStatus,
    assignApplicationRep,
    updateAiLeadStatus,
    addBlogPost,
    deleteBlogPost,
    updateEmployerRequestStatus,
    resetDemoData,
  } = useAztecStore();

  const [role, setRole] = useState<UserRole>("super_admin");
  const [tab, setTab] = useState<AdminTab>("overview");
  const [reportPeriod, setReportPeriod] = useState<"daily" | "monthly" | "yearly">("monthly");
  const [toast, setToast] = useState<string | null>(null);

  const [candSearch, setCandSearch] = useState("");
  const [candStatusFilter, setCandStatusFilter] = useState("all");
  const [candCountryFilter, setCandCountryFilter] = useState("all");
  const [expandedLeadId, setExpandedLeadId] = useState<string | null>(aiLeads[0]?.id || null);

  // New Job State
  const [showNewJob, setShowNewJob] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCountry, setNewCountry] = useState("saudi-arabia");
  const [newCategory, setNewCategory] = useState("driving");
  const [newCompany, setNewCompany] = useState("");
  const [newVacancies, setNewVacancies] = useState("30");
  const [newSalForeign, setNewSalForeign] = useState("1,800 – 2,200 SAR / মাস");
  const [newSalBdt, setNewSalBdt] = useState("৫৮,০০০ – ৭২,০০০ টাকা (আনুমানিক)");
  const [newDeadline, setNewDeadline] = useState("2027-01-25");
  const [newFreeFood, setNewFreeFood] = useState(true);
  const [newNoExp, setNewNoExp] = useState(true);

  // New Blog State
  const [showNewBlog, setShowNewBlog] = useState(false);
  const [blogTitle, setBlogTitle] = useState("");
  const [blogCat, setBlogCat] = useState<BlogPost["categoryBn"]>("মধ্যপ্রাচ্য নিউজ");
  const [blogExcerpt, setBlogExcerpt] = useState("");
  const [blogBody, setBlogBody] = useState("");
  const [blogImage, setBlogImage] = useState("/images/blog-saudi-visa.jpg");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const visibleApps = useMemo(() => {
    let list = applications;
    if (role === "rep_rafi") {
      list = list.filter((a) => a.assignedRep === REPRESENTATIVES[0].name);
    }
    return list.filter((a) => {
      if (candStatusFilter !== "all" && a.status !== candStatusFilter) return false;
      if (candCountryFilter !== "all" && a.countryBn !== candCountryFilter) return false;
      if (candSearch.trim()) {
        const q = candSearch.toLowerCase();
        if (!`${a.applicationId} ${a.fullName} ${a.phone} ${a.jobId}`.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [applications, role, candStatusFilter, candCountryFilter, candSearch]);

  const visibleLeads = useMemo(
    () =>
      role === "rep_rafi"
        ? aiLeads.filter((l) => l.assignedRep === REPRESENTATIVES[0].name)
        : aiLeads,
    [aiLeads, role]
  );

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const c = COUNTRIES.find((x) => x.slug === newCountry) || COUNTRIES[0];
    const t = TRADE_CATEGORIES.find((x) => x.slug === newCategory) || TRADE_CATEGORIES[0];
    const id = `AZT-${c.slug.slice(0, 3).toUpperCase()}-${Math.floor(300 + Math.random() * 699)}`;
    const created: JobCircular = {
      id,
      titleBn: newTitle.trim(),
      titleEn: t.nameEn,
      countrySlug: c.slug,
      countryBn: c.nameBn,
      countryFlag: c.flag,
      companyNameBn: newCompany.trim() || `${c.nameEn} Partner Company`,
      categorySlug: t.slug,
      categoryBn: t.nameBn,
      jobTypeBn: "Company Direct Visa",
      vacancies: Number(newVacancies) || 20,
      salaryForeign: newSalForeign,
      salaryBdtApprox: newSalBdt,
      salaryBreakdownBn: {
        basic: newSalForeign,
        overtime: "কোম্পানির নিয়মে Overtime",
        allowance: newFreeFood ? "থাকা ও খাওয়া ফ্রি" : "থাকা ফ্রি",
      },
      qualificationBn: "শারীরিকভাবে সুস্থ ও কাজে আগ্রহী (IELTS লাগে না)।",
      educationBn: "অষ্টম শ্রেণি / SSC (No IELTS)",
      experienceBn: newNoExp ? "অভিজ্ঞতা ছাড়াই আবেদনযোগ্য" : "ন্যূনতম ১-২ বছর অভিজ্ঞতা",
      noIeltsRequired: true,
      noExperienceOk: newNoExp,
      noEnglishRequired: true,
      freeFoodAndAccommodation: newFreeFood,
      ageLimitBn: "২১ – ৪০ বছর",
      dutyHoursBn: "দৈনিক ৮ ঘণ্টা + Overtime",
      accommodationFoodBn: newFreeFood ? "থাকা ও খাওয়া ফ্রি" : "থাকা ফ্রি",
      medicalBenefitsBn: "কোম্পানি মেডিকেল সুবিধা",
      contractPeriodBn: "২ বছর",
      deadline: newDeadline,
      requiredDocumentsBn: ["বৈধ পাসপোর্ট", "NID ও ছবি", "পুলিশ ক্লিয়ারেন্স"],
      prosBn: ["সরাসরি Work Visa (No IELTS)", "স্বচ্ছ ট্র্যাকিং"],
      consOrNotesBn: ["ইন্টারভিউ ও মেডিকেল যাচাই সাপেক্ষে চূড়ান্ত নির্বাচন"],
      estimatedCostNoteBn: "সরকারি নীতিমালা অনুযায়ী অফিস থেকে জানানো হবে।",
      status: "active",
      featured: true,
      postedAt: new Date().toISOString().slice(0, 10),
    };
    addJob(created);
    setShowNewJob(false);
    setNewTitle("");
    setNewCompany("");
    notify(`নতুন Job Circular (${id}) সফলভাবে প্রকাশিত হয়েছে!`);
  };

  const handleCreateBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle.trim() || !blogExcerpt.trim() || !blogBody.trim()) return;
    addBlogPost({
      slug: `probashi-news-${Date.now()}`,
      titleBn: blogTitle.trim(),
      excerptBn: blogExcerpt.trim(),
      categoryBn: blogCat,
      coverImage: blogImage,
      authorBn: "AZTEC Admin ডেস্ক",
      publishedAt: new Date().toISOString().slice(0, 10),
      readTimeBn: "৩ মিনিট পড়া",
      tags: ["প্রবাসী খবর", blogCat],
      contentParagraphs: [{ heading: "বিস্তারিত সংবাদ", body: blogBody.trim() }],
    });
    setShowNewBlog(false);
    setBlogTitle("");
    setBlogExcerpt("");
    setBlogBody("");
    notify("নতুন প্রবাসী খবর পাবলিশ হয়েছে!");
  };

  const handleExportCsv = () => {
    const header = "ApplicationID,Name,Phone,Country,JobID,Status,AssignedRep,SubmittedAt\n";
    const rows = visibleApps
      .map(
        (a) =>
          `"${a.applicationId}","${a.fullName}","${a.phone}","${a.countryBn}","${a.jobId}","${STATUS_MAP[a.status].labelBn}","${a.assignedRep}","${a.submittedAt}"`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `aztec-candidates-${reportPeriod}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    notify("CSV রিপোর্ট ডাউনলোড শুরু হয়েছে।");
  };

  const mult = reportPeriod === "daily" ? 1 : reportPeriod === "monthly" ? 6 : 48;

  return (
    <div>
      <PageHeader
        eyebrow={`Admin Dashboard & CRM · ${COMPANY_INFO.licenseNo}`}
        title="প্রশাসনিক নিয়ন্ত্রণ প্যানেল"
        description="চাকরির বিজ্ঞপ্তি, প্রার্থী CRM, ৮-ধাপের স্ট্যাটাস আপডেট, AI লিড, প্রবাসী ব্লগ এবং নোটিফিকেশন পরিচালনা করুন।"
        rightSlot={
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex border border-input bg-background p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setRole("super_admin")}
                className={`px-3 py-1.5 rounded-sm cursor-pointer ${
                  role === "super_admin" ? "bg-primary text-primary-foreground" : "text-foreground"
                }`}
              >
                Super Admin
              </button>
              <button
                type="button"
                onClick={() => {
                  setRole("rep_rafi");
                  if (tab === "jobs" || tab === "blog") setTab("candidates");
                }}
                className={`px-3 py-1.5 rounded-sm cursor-pointer ${
                  role === "rep_rafi" ? "bg-primary text-primary-foreground" : "text-foreground"
                }`}
              >
                প্রতিনিধি (রাফি)
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                notify("ডেমো ডাটা রিসেট হয়েছে।");
              }}
              className="h-9 px-3 rounded-sm border border-input bg-background hover:bg-card text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
              <span>Reset</span>
            </button>
          </div>
        }
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-md bg-primary text-primary-foreground border border-accent px-4 py-3 text-sm font-bold flex items-center gap-2 shadow-xl"
        >
          <CheckCircle2 className="size-4 text-accent shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {role === "rep_rafi" && (
          <div className="border border-accent bg-accent/60 px-4 py-3 text-xs font-bold text-accent-foreground flex items-center gap-2">
            <Lock className="size-4 shrink-0" />
            <span>
              Representative Role Active ({REPRESENTATIVES[0].name}) — শুধুমাত্র আপনার বরাদ্দকৃত প্রার্থী ও AI লিড প্রদর্শিত হচ্ছে।
            </span>
          </div>
        )}

        {/* Sharp Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-border pb-3">
          {[
            { key: "overview" as const, label: "রিপোর্ট ও ওভারভিউ", icon: BarChart3, adminOnly: false },
            { key: "jobs" as const, label: `চাকরির বিজ্ঞপ্তি (${jobs.length})`, icon: Briefcase, adminOnly: true },
            { key: "candidates" as const, label: `প্রার্থী CRM (${visibleApps.length})`, icon: Users, adminOnly: false },
            { key: "ai_leads" as const, label: `AI লিড ও চ্যাট (${visibleLeads.length})`, icon: MessageCircle, adminOnly: false },
            { key: "blog" as const, label: `প্রবাসী ব্লগ (${blogPosts.length})`, icon: Newspaper, adminOnly: true },
            { key: "employers" as const, label: "Employer ও নোটিফিকেশন", icon: Building2, adminOnly: false },
          ]
            .filter((t) => !(t.adminOnly && role !== "super_admin"))
            .map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`h-9 px-3.5 rounded-sm border text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    tab === t.key
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-foreground border-border hover:bg-secondary"
                  }`}
                >
                  <Icon className="size-4" />
                  <span>{t.label}</span>
                </button>
              );
            })}
        </div>

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex border border-border bg-card p-0.5 text-xs font-bold">
                {(["daily", "monthly", "yearly"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setReportPeriod(p)}
                    className={`px-3 py-1.5 rounded-sm cursor-pointer ${
                      reportPeriod === p ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {p === "daily" ? "দৈনিক" : p === "monthly" ? "মাসিক" : "বাৎসরিক"}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleExportCsv}
                className="h-9 px-4 rounded-sm border border-input bg-card hover:bg-secondary text-xs font-bold text-primary inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="size-4" />
                <span>CSV রিপোর্ট ডাউনলোড</span>
              </button>
            </div>

            <div className="grid gap-px border border-border bg-border grid-cols-2 lg:grid-cols-4">
              {[
                { label: "সক্রিয় সার্কুলার", val: jobs.filter((j) => j.status === "active").length, sub: `${jobs.reduce((s, j) => s + j.vacancies, 0)} জন চাহিদা` },
                { label: "মোট আবেদন", val: visibleApps.length * mult, sub: `লাইভ ফাইল ${visibleApps.length}টি` },
                { label: "AI Handover লিড", val: visibleLeads.length * mult, sub: "Website + WhatsApp + Messenger" },
                { label: "ভিসা / যাত্রার প্রস্তুত", val: visibleApps.filter((a) => a.status === "visa_processing" || a.status === "ready_to_fly").length, sub: "BMET ও ফ্লাইট পর্যায়ে" },
              ].map((k) => (
                <div key={k.label} className="bg-card p-5">
                  <div className="text-xs font-bold text-muted-foreground">{k.label}</div>
                  <div className="text-3xl font-extrabold text-primary mt-1">{k.val}</div>
                  <div className="text-xs text-muted-foreground mt-1">{k.sub}</div>
                </div>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="border border-border bg-card p-6 space-y-3">
                <h2 className="text-base font-bold">৮-ধাপের আবেদন পরিসংখ্যান</h2>
                {APPLICATION_STATUSES.map((s) => {
                  const count = visibleApps.filter((a) => a.status === s.key).length;
                  const pct = Math.max(5, Math.round((count / Math.max(1, visibleApps.length)) * 100));
                  return (
                    <div key={s.key} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>{s.labelBn}</span>
                        <span className="text-primary font-bold">{count} জন</span>
                      </div>
                      <div className="h-2 bg-secondary overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: `${count === 0 ? 3 : pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border border-border bg-card p-6 space-y-3">
                <h2 className="text-base font-bold">দেশভিত্তিক কর্মী চাহিদা</h2>
                {COUNTRIES.slice(0, 6).map((c) => {
                  const vac = jobs
                    .filter((j) => j.status === "active" && j.countrySlug === c.slug)
                    .reduce((s, j) => s + j.vacancies, 0);
                  const pct = Math.min(100, Math.max(8, Math.round((vac / 90) * 100)));
                  return (
                    <div key={c.slug} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span>{c.flag} {c.nameBn}</span>
                        <span className="text-primary font-bold">{vac} পদ</span>
                      </div>
                      <div className="h-2 bg-secondary overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* JOBS MANAGER */}
        {tab === "jobs" && role === "super_admin" && (
          <div className="space-y-5">
            <div className="flex justify-between items-center gap-3">
              <h2 className="text-lg font-bold">চাকরির বিজ্ঞপ্তি পরিচালনা</h2>
              <button
                type="button"
                onClick={() => setShowNewJob(!showNewJob)}
                className="h-9 px-4 rounded-sm bg-primary text-primary-foreground text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="size-4" />
                <span>নতুন সার্কুলার প্রকাশ</span>
              </button>
            </div>

            {showNewJob && (
              <form
                onSubmit={handleCreateJob}
                className="border border-primary/40 bg-secondary/40 p-5 grid gap-4 md:grid-cols-3"
              >
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold mb-1">চাকরির পদ *</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="যেমন: Light Driver (সৌদি আরব)"
                    className="w-full h-10 px-3 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">দেশ</label>
                  <select
                    value={newCountry}
                    onChange={(e) => setNewCountry(e.target.value)}
                    className="w-full h-10 px-3 rounded-sm border border-input bg-background text-sm"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.flag} {c.nameBn}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">পেশা</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full h-10 px-3 rounded-sm border border-input bg-background text-sm"
                  >
                    {TRADE_CATEGORIES.map((t) => (
                      <option key={t.slug} value={t.slug}>
                        {t.nameBn}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">কোম্পানি</label>
                  <input
                    type="text"
                    value={newCompany}
                    onChange={(e) => setNewCompany(e.target.value)}
                    className="w-full h-10 px-3 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">কর্মী চাহিদা</label>
                  <input
                    type="number"
                    value={newVacancies}
                    onChange={(e) => setNewVacancies(e.target.value)}
                    className="w-full h-10 px-3 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">বিদেশি বেতন</label>
                  <input
                    type="text"
                    value={newSalForeign}
                    onChange={(e) => setNewSalForeign(e.target.value)}
                    className="w-full h-10 px-3 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">টাকায় বেতন</label>
                  <input
                    type="text"
                    value={newSalBdt}
                    onChange={(e) => setNewSalBdt(e.target.value)}
                    className="w-full h-10 px-3 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">শেষ তারিখ</label>
                  <input
                    type="date"
                    value={newDeadline}
                    onChange={(e) => setNewDeadline(e.target.value)}
                    className="w-full h-10 px-3 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div className="md:col-span-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex gap-4 text-xs font-semibold">
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newFreeFood}
                        onChange={(e) => setNewFreeFood(e.target.checked)}
                        className="accent-primary"
                      />
                      <span>থাকা-খাওয়া ফ্রি</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newNoExp}
                        onChange={(e) => setNewNoExp(e.target.checked)}
                        className="accent-primary"
                      />
                      <span>অভিজ্ঞতা ছাড়াই</span>
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="h-10 px-5 rounded-sm bg-primary text-primary-foreground text-xs font-bold cursor-pointer"
                  >
                    পাবলিশ করুন
                  </button>
                </div>
              </form>
            )}

            <div className="divide-y divide-border border border-border">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs text-muted-foreground">
                      <span className="font-mono font-bold text-primary">{job.id}</span> · {job.countryFlag}{" "}
                      {job.countryBn} · {job.vacancies} জন · শেষ: {job.deadline}
                    </div>
                    <div className="font-bold text-sm text-foreground mt-0.5">{job.titleBn}</div>
                    <div className="text-xs text-muted-foreground">
                      {job.salaryForeign} ({job.salaryBdtApprox})
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={job.status}
                      onChange={(e) => {
                        toggleJobStatus(job.id, e.target.value as JobCircular["status"]);
                        notify(`${job.id} স্ট্যাটাস আপডেট হয়েছে।`);
                      }}
                      className="h-8 px-2.5 rounded-sm border border-input bg-background text-xs font-bold"
                    >
                      <option value="active">Active</option>
                      <option value="paused">Paused</option>
                      <option value="expired">Expired</option>
                    </select>
                    <Link
                      href={`/jobs/${job.id}`}
                      className="h-8 w-8 rounded-sm border border-input inline-flex items-center justify-center text-primary"
                    >
                      <ExternalLink className="size-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        deleteJob(job.id);
                        notify(`${job.id} মুছে ফেলা হয়েছে।`);
                      }}
                      className="h-8 w-8 rounded-sm border border-destructive/40 text-destructive inline-flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CANDIDATE CRM */}
        {tab === "candidates" && (
          <div className="space-y-4">
            <div className="border border-border bg-secondary/50 p-4 grid gap-3 md:grid-cols-3">
              <input
                type="text"
                value={candSearch}
                onChange={(e) => setCandSearch(e.target.value)}
                placeholder="নাম, মোবাইল বা Application ID..."
                className="h-10 px-3 rounded-sm border border-input bg-background text-sm"
              />
              <select
                value={candCountryFilter}
                onChange={(e) => setCandCountryFilter(e.target.value)}
                className="h-10 px-3 rounded-sm border border-input bg-background text-sm"
              >
                <option value="all">সব দেশ</option>
                {COUNTRIES.map((c) => (
                  <option key={c.slug} value={c.nameBn}>
                    {c.flag} {c.nameBn}
                  </option>
                ))}
              </select>
              <select
                value={candStatusFilter}
                onChange={(e) => setCandStatusFilter(e.target.value)}
                className="h-10 px-3 rounded-sm border border-input bg-background text-sm"
              >
                <option value="all">সব স্ট্যাটাস</option>
                {APPLICATION_STATUSES.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.step}. {s.labelBn}
                  </option>
                ))}
              </select>
            </div>

            <div className="divide-y divide-border border border-border">
              {visibleApps.map((app) => (
                <div
                  key={app.applicationId}
                  className="bg-card p-5 flex flex-col lg:flex-row lg:items-start justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-primary bg-secondary px-2 py-0.5">
                        {app.applicationId}
                      </span>
                      <span className="border border-primary/30 bg-background px-2 py-0.5 font-bold text-primary">
                        {STATUS_MAP[app.status].labelBn}
                      </span>
                      <span className="text-muted-foreground">{app.submittedAt}</span>
                    </div>
                    <div className="text-base font-bold text-foreground">
                      {app.fullName} ({app.age} বছর) — {app.phone}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {app.jobTitleBn} ({app.jobId}) · {app.countryBn} · পাসপোর্ট:{" "}
                      {app.hasPassport ? app.passportNumber || "আছে" : "নেই"}
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {app.documents.map((d) => (
                        <span
                          key={d.label + d.fileName}
                          className="inline-flex items-center gap-1 border border-border bg-background px-2 py-0.5 text-[11px]"
                        >
                          <FileText className="size-3 text-primary" />
                          {d.label}: {d.fileName}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 min-w-[240px]">
                    <select
                      value={app.status}
                      onChange={(e) => {
                        const st = e.target.value as ApplicationStatus;
                        updateApplicationStatus(app.applicationId, st);
                        notify(
                          `${app.applicationId} স্ট্যাটাস "${STATUS_MAP[st].labelBn}" করা হয়েছে এবং WhatsApp লগ যুক্ত হয়েছে।`
                        );
                      }}
                      className="h-9 px-2.5 rounded-sm border border-primary/40 bg-background text-xs font-bold"
                    >
                      {APPLICATION_STATUSES.map((s) => (
                        <option key={s.key} value={s.key}>
                          {s.step}. {s.labelBn}
                        </option>
                      ))}
                    </select>
                    {role === "super_admin" && (
                      <div className="flex items-center gap-1.5">
                        <UserCog className="size-4 text-muted-foreground shrink-0" />
                        <select
                          value={app.assignedRep}
                          onChange={(e) => {
                            assignApplicationRep(app.applicationId, e.target.value);
                            notify(`${app.applicationId} প্রতিনিধির কাছে বরাদ্দ হয়েছে।`);
                          }}
                          className="w-full h-8 px-2 rounded-sm border border-input bg-background text-[11px] font-semibold"
                        >
                          {REPRESENTATIVES.map((r) => (
                            <option key={r.id} value={r.name}>
                              {r.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Link
                        href={`/track?id=${app.applicationId}`}
                        className="flex-1 text-center h-8 leading-8 rounded-sm bg-secondary text-secondary-foreground text-xs font-bold"
                      >
                        ট্র্যাকার
                      </Link>
                      <a
                        href={`https://wa.me/88${app.whatsapp.replace(/^88/, "")}?text=${encodeURIComponent(
                          `আসসালামু আলাইকুম ${app.fullName}, আপনার AZTEC আবেদন (${app.applicationId})-এর স্ট্যাটাস: ${STATUS_MAP[app.status].labelBn}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-8 px-3 rounded-sm bg-primary text-primary-foreground text-xs font-bold inline-flex items-center gap-1"
                      >
                        <MessageCircle className="size-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI LEADS */}
        {tab === "ai_leads" && (
          <div className="divide-y divide-border border border-border">
            {visibleLeads.map((lead) => (
              <div key={lead.id} className="bg-card p-5 space-y-3">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-primary bg-secondary px-2 py-0.5">
                        {lead.id}
                      </span>
                      <span className="bg-accent/80 text-accent-foreground px-2 py-0.5 font-bold">
                        {lead.channel}
                      </span>
                      <span className="text-muted-foreground">{lead.createdAt}</span>
                    </div>
                    <div className="font-bold text-base mt-1">
                      {lead.candidateName} — {lead.phone}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{lead.summaryBn}</p>
                  </div>
                  <div className="flex gap-2">
                    <select
                      value={lead.status}
                      onChange={(e) => {
                        updateAiLeadStatus(
                          lead.id,
                          e.target.value as "new" | "contacted" | "converted"
                        );
                        notify(`${lead.id} আপডেট হয়েছে।`);
                      }}
                      className="h-8 px-2.5 rounded-sm border border-input bg-background text-xs font-bold"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="converted">Converted</option>
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedLeadId(expandedLeadId === lead.id ? null : lead.id)
                      }
                      className="h-8 px-3 rounded-sm border border-input bg-background text-xs font-bold cursor-pointer"
                    >
                      {expandedLeadId === lead.id ? "চ্যাট লুকান" : "চ্যাট দেখুন"}
                    </button>
                  </div>
                </div>

                {expandedLeadId === lead.id && (
                  <div className="border border-border bg-secondary/40 p-4 space-y-2 text-xs">
                    {lead.transcript.map((m, idx) => (
                      <div key={idx} className="p-2 border border-border bg-card">
                        <strong className="text-primary">
                          {m.role === "user" ? "প্রার্থী:" : "AZTEC AI:"}
                        </strong>{" "}
                        {m.text}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* BLOG CMS */}
        {tab === "blog" && role === "super_admin" && (
          <div className="space-y-5">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold">প্রবাসী নিউজ ও ব্লগ ম্যানেজমেন্ট</h2>
              <button
                type="button"
                onClick={() => setShowNewBlog(!showNewBlog)}
                className="h-9 px-4 rounded-sm bg-primary text-primary-foreground text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="size-4" />
                <span>নতুন প্রবাসী নিউজ</span>
              </button>
            </div>

            {showNewBlog && (
              <form
                onSubmit={handleCreateBlog}
                className="border border-primary/40 bg-secondary/40 p-5 space-y-3"
              >
                <div className="grid gap-3 md:grid-cols-3">
                  <input
                    type="text"
                    required
                    value={blogTitle}
                    onChange={(e) => setBlogTitle(e.target.value)}
                    placeholder="নিউজ শিরোনাম *"
                    className="md:col-span-2 h-10 px-3 rounded-sm border border-input bg-background text-sm"
                  />
                  <select
                    value={blogCat}
                    onChange={(e) => setBlogCat(e.target.value as BlogPost["categoryBn"])}
                    className="h-10 px-3 rounded-sm border border-input bg-background text-sm"
                  >
                    <option value="মধ্যপ্রাচ্য নিউজ">মধ্যপ্রাচ্য নিউজ</option>
                    <option value="ভিসা ও ইমিগ্রেশন">ভিসা ও ইমিগ্রেশন</option>
                    <option value="ইউরোপ ও এশিয়া">ইউরোপ ও এশিয়া</option>
                    <option value="প্রতারণা সতর্কতা">প্রতারণা সতর্কতা</option>
                    <option value="সফল প্রবাসীর গল্প">সফল প্রবাসীর গল্প</option>
                  </select>
                </div>
                <input
                  type="text"
                  required
                  value={blogExcerpt}
                  onChange={(e) => setBlogExcerpt(e.target.value)}
                  placeholder="সংক্ষিপ্ত সারসংক্ষেপ *"
                  className="w-full h-10 px-3 rounded-sm border border-input bg-background text-sm"
                />
                <select
                  value={blogImage}
                  onChange={(e) => setBlogImage(e.target.value)}
                  className="w-full h-10 px-3 rounded-sm border border-input bg-background text-sm"
                >
                  <option value="/images/blog-saudi-visa.jpg">রিয়াদ / মধ্যপ্রাচ্য স্কাইলাইন</option>
                  <option value="/images/blog-safety-guide.jpg">পাসপোর্ট ও নিরাপদ অভিবাসন</option>
                  <option value="/images/blog-europe-jobs.jpg">ইউরোপ ওয়্যারহাউস</option>
                  <option value="/images/training-center.jpg">ট্রেড ট্রেনিং সেন্টার</option>
                  <option value="/images/hero-workers.jpg">সফল প্রবাসী কর্মী</option>
                </select>
                <textarea
                  rows={4}
                  required
                  value={blogBody}
                  onChange={(e) => setBlogBody(e.target.value)}
                  placeholder="মূল সংবাদ লিখুন *"
                  className="w-full p-3 rounded-sm border border-input bg-background text-sm"
                />
                <button
                  type="submit"
                  className="h-10 px-5 rounded-sm bg-primary text-primary-foreground text-xs font-bold cursor-pointer"
                >
                  পাবলিশ করুন
                </button>
              </form>
            )}

            <div className="divide-y divide-border border border-border">
              {blogPosts.map((post) => (
                <div key={post.slug} className="bg-card p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-primary font-bold">
                      {post.categoryBn} · {post.publishedAt}
                    </div>
                    <div className="text-sm font-bold text-foreground mt-0.5">{post.titleBn}</div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="h-8 w-8 rounded-sm border border-input inline-flex items-center justify-center text-primary"
                    >
                      <ExternalLink className="size-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        deleteBlogPost(post.slug);
                        notify("ব্লগ পোস্ট মুছে ফেলা হয়েছে।");
                      }}
                      className="h-8 w-8 rounded-sm border border-destructive/40 text-destructive inline-flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EMPLOYERS & NOTIFICATIONS */}
        {tab === "employers" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="border border-border bg-card p-5 space-y-4">
              <h2 className="text-base font-bold flex items-center gap-2">
                <Building2 className="size-4 text-primary" />
                <span>বিদেশি কোম্পানির চাহিদাপত্র ({employerRequests.length})</span>
              </h2>
              <div className="divide-y divide-border border border-border">
                {employerRequests.map((r) => (
                  <div key={r.id} className="p-4 bg-background text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-mono font-bold text-primary">
                        {r.id} · {r.country}
                      </span>
                      <select
                        value={r.status}
                        onChange={(e) => {
                          updateEmployerRequestStatus(
                            r.id,
                            e.target.value as "new" | "reviewing" | "quoted"
                          );
                          notify(`${r.id} আপডেট হয়েছে।`);
                        }}
                        className="h-7 px-2 rounded-sm border border-input bg-card font-bold"
                      >
                        <option value="new">New</option>
                        <option value="reviewing">Reviewing</option>
                        <option value="quoted">Quoted</option>
                      </select>
                    </div>
                    <div className="text-sm font-bold text-foreground">{r.companyName}</div>
                    <div>
                      <strong>Trades:</strong> {r.requiredTrades} ({r.workerCount} workers)
                    </div>
                    <div className="text-muted-foreground">
                      {r.contactPerson} · {r.email} · {r.phoneOrWhatsapp}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-border bg-card p-5 space-y-4">
              <h2 className="text-base font-bold flex items-center gap-2">
                <Bell className="size-4 text-primary" />
                <span>নোটিফিকেশন লগ (WhatsApp / SMS / Email)</span>
              </h2>
              <div className="text-xs text-muted-foreground">
                Job Alerts: <strong>{jobAlerts.length}</strong> · Training Registrations:{" "}
                <strong>{trainingRegistrations.length}</strong>
              </div>
              <div className="divide-y divide-border border border-border max-h-96 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3.5 bg-background text-xs space-y-1">
                    <div className="flex justify-between font-bold text-primary">
                      <span>
                        {n.channel} → {n.recipientName}
                      </span>
                      <span className="text-muted-foreground font-normal">{n.sentAt}</span>
                    </div>
                    <p className="text-foreground">{n.messageBn}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
