"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Copy,
  FileUp,
  MessageCircle,
  Printer,
  QrCode,
  SearchCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { COMPANY_INFO, COUNTRIES, TRADE_CATEGORIES } from "@/lib/constants";
import { useAztecStore } from "@/context/AztecStoreContext";
import PageHeader from "@/components/PageHeader";
import type { CandidateApplication, UploadedDocMeta } from "@/types/aztec";

function ApplyInner() {
  const searchParams = useSearchParams();
  const initialJobId = searchParams.get("job") || "";
  const { jobs, submitApplication, findCandidateByPhone } = useAztecStore();

  const activeJobs = useMemo(() => jobs.filter((j) => j.status === "active"), [jobs]);
  const initialJob = activeJobs.find((j) => j.id === initialJobId);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [lookupPhone, setLookupPhone] = useState("");
  const [lookupNotice, setLookupNotice] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [motherName, setMotherName] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [sameWhatsapp, setSameWhatsapp] = useState(true);
  const [address, setAddress] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("1997-05-15");
  const [age, setAge] = useState("29");

  const [selectedJobId, setSelectedJobId] = useState(initialJob?.id || activeJobs[0]?.id || "");
  const [preferredCountry, setPreferredCountry] = useState(initialJob?.countryBn || "সৌদি আরব");
  const [preferredRole, setPreferredRole] = useState(
    initialJob?.categoryBn || TRADE_CATEGORIES[0].nameBn
  );
  const [education, setEducation] = useState("SSC পাস");
  const [skills, setSkills] = useState("");
  const [experienceYears, setExperienceYears] = useState("২ বছর");
  const [hasPassport, setHasPassport] = useState<boolean>(true);
  const [passportNumber, setPassportNumber] = useState("");

  const [documents, setDocuments] = useState<UploadedDocMeta[]>([]);
  const [consent, setConsent] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedApp, setSubmittedApp] = useState<CandidateApplication | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const selectedJob = activeJobs.find((j) => j.id === selectedJobId);

  const handleDobChange = (val: string) => {
    setDateOfBirth(val);
    if (val) {
      const diff = new Date().getFullYear() - new Date(val).getFullYear();
      if (diff >= 18 && diff <= 65) setAge(String(diff));
    }
  };

  const handleLookupReturning = () => {
    const found = findCandidateByPhone(lookupPhone);
    if (!found) {
      setLookupNotice("এই নম্বরে পূর্বের কোনো আবেদন পাওয়া যায়নি — নিচে নতুন করে তথ্য দিন।");
      return;
    }
    setFullName(found.fullName);
    setFatherName(found.fatherName);
    setMotherName(found.motherName);
    setPhone(found.phone);
    setWhatsapp(found.whatsapp);
    setAddress(found.address);
    setDateOfBirth(found.dateOfBirth);
    setAge(String(found.age));
    setEducation(found.education);
    setSkills(found.skills);
    setExperienceYears(found.experienceYears);
    setHasPassport(found.hasPassport);
    setPassportNumber(found.passportNumber || "");
    setLookupNotice(`স্বাগতম ${found.fullName}! পূর্বের তথ্য অটো-ফিল হয়েছে।`);
  };

  const handleJobSelect = (id: string) => {
    setSelectedJobId(id);
    const job = activeJobs.find((j) => j.id === id);
    if (job) {
      setPreferredCountry(job.countryBn);
      setPreferredRole(job.categoryBn);
    }
  };

  const handleFileUpload = (label: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const reader = new FileReader();
    reader.onload = () => {
      const preview =
        file.type.startsWith("image/") && typeof reader.result === "string"
          ? reader.result
          : undefined;
      setDocuments((prev) => [
        ...prev.filter((d) => d.label !== label),
        { label, fileName: file.name, sizeKb, previewDataUrl: preview },
      ]);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setErrorMsg("আবেদন জমা দিতে সম্মতি চেকবক্সে টিক দিন।");
      return;
    }
    setErrorMsg(null);
    const created = submitApplication({
      jobId: selectedJob?.id || "AZT-GEN-001",
      jobTitleBn: selectedJob?.titleBn || `${preferredRole} (${preferredCountry})`,
      countryBn: selectedJob?.countryBn || preferredCountry,
      fullName: fullName.trim(),
      fatherName: fatherName.trim(),
      motherName: motherName.trim(),
      phone: phone.trim(),
      whatsapp: (sameWhatsapp ? phone : whatsapp).trim(),
      address: address.trim(),
      dateOfBirth,
      age: Number(age) || 26,
      education,
      skills: skills.trim(),
      experienceYears,
      hasPassport,
      passportNumber: hasPassport ? passportNumber.trim() : undefined,
      preferredCountry: selectedJob?.countryBn || preferredCountry,
      preferredRole: selectedJob?.titleBn || preferredRole,
      documents:
        documents.length > 0
          ? documents
          : [{ label: "ডকুমেন্ট নোট", fileName: "অফিসে/WhatsApp-এ জমা দেওয়া হবে", sizeKb: 0 }],
    });
    setSubmittedApp(created);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submittedApp) {
    const trackUrl = `https://${COMPANY_INFO.website}/track?id=${submittedApp.applicationId}`;
    const waText = `আসসালামু আলাইকুম AZTEC!\nঅনলাইন আবেদন সম্পন্ন হয়েছে:\nApplication ID: ${submittedApp.applicationId}\nনাম: ${submittedApp.fullName}\nচাকরি: ${submittedApp.jobTitleBn} (${submittedApp.jobId})`;

    return (
      <div>
        <PageHeader
          eyebrow="আবেদন গৃহীত হয়েছে"
          title={`অভিনন্দন, ${submittedApp.fullName}!`}
          description="আপনার ডিজিটাল Application ID ও QR Code তৈরি হয়েছে। এটি সংরক্ষণ করুন এবং যেকোনো সময় আবেদনের অবস্থা ট্র্যাক করুন।"
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <div className="border-2 border-primary bg-card p-6 sm:p-8 space-y-6">
            <div className="grid gap-6 md:grid-cols-[1fr_13rem] items-center">
              <div className="space-y-4">
                <div className="border border-border bg-secondary p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-secondary-foreground">Application ID</div>
                    <div className="text-2xl font-mono font-extrabold text-primary">
                      {submittedApp.applicationId}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(submittedApp.applicationId);
                      setCopiedId(true);
                      setTimeout(() => setCopiedId(false), 2000);
                    }}
                    className="h-9 px-3 rounded-sm border border-input bg-background text-xs font-bold inline-flex items-center gap-1 cursor-pointer no-print"
                  >
                    <Copy className="size-3.5" />
                    <span>{copiedId ? "কপি হয়েছে" : "কপি"}</span>
                  </button>
                </div>

                <dl className="grid sm:grid-cols-2 gap-3 text-sm">
                  <div><dt className="text-xs text-muted-foreground">চাকরির পদ</dt><dd className="font-bold">{submittedApp.jobTitleBn}</dd></div>
                  <div><dt className="text-xs text-muted-foreground">দেশ</dt><dd className="font-bold">{submittedApp.countryBn}</dd></div>
                  <div><dt className="text-xs text-muted-foreground">মোবাইল</dt><dd className="font-bold">{submittedApp.phone}</dd></div>
                  <div><dt className="text-xs text-muted-foreground">দায়িত্বপ্রাপ্ত প্রতিনিধি</dt><dd className="font-bold">{submittedApp.assignedRep}</dd></div>
                </dl>
              </div>

              <div className="border border-border bg-background p-4 flex flex-col items-center text-center gap-2">
                <QRCodeSVG value={trackUrl} size={148} fgColor="#084C35" bgColor="#F9FCF9" />
                <div className="text-xs font-bold text-primary inline-flex items-center gap-1">
                  <QrCode className="size-3.5" />
                  <span>QR Application Pass</span>
                </div>
                <div className="text-[11px] text-muted-foreground">{COMPANY_INFO.licenseNo}</div>
              </div>
            </div>

            <div className="border-t border-border pt-5 flex flex-wrap gap-3 no-print">
              <Link
                href={`/track?id=${submittedApp.applicationId}`}
                className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-sm bg-primary text-primary-foreground text-sm font-bold"
              >
                <span>আবেদন লাইভ ট্র্যাক করুন</span>
                <ArrowRight className="size-4" />
              </Link>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(waText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-sm border border-input bg-secondary text-secondary-foreground text-sm font-bold"
              >
                <MessageCircle className="size-4" />
                <span>WhatsApp-এ রসিদ পাঠান</span>
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-sm border border-input bg-background text-sm font-bold cursor-pointer"
              >
                <Printer className="size-4" />
                <span>প্রিন্ট / PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow={`অনলাইন আবেদন · ${COMPANY_INFO.licenseNo} · Work Visa (No IELTS)`}
        title="অনলাইন চাকরির আবেদন (৩টি সহজ ধাপ)"
        description="সঠিক তথ্য দিয়ে আবেদন জমা দিলেই সাথে সাথেই Application ID এবং QR Code পেয়ে যাবেন। প্রাথমিক আবেদনে কোনো ফি লাগে না।"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        {/* Returning Candidate Auto-fill */}
        <div className="border border-accent bg-accent/60 p-4 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-bold text-accent-foreground flex items-center gap-2">
              <SearchCheck className="size-4 shrink-0" />
              <span>আগে AZTEC-এ আবেদন করেছেন? মোবাইল নম্বর দিয়ে পুরনো তথ্য অটো-ফিল করুন:</span>
            </div>
            <div className="flex gap-2">
              <input
                type="tel"
                value={lookupPhone}
                onChange={(e) => setLookupPhone(e.target.value)}
                placeholder="01712345678"
                className="h-9 px-3 rounded-sm border border-input bg-background text-xs w-40"
              />
              <button
                type="button"
                onClick={handleLookupReturning}
                className="h-9 px-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-bold cursor-pointer shrink-0"
              >
                তথ্য আনুন
              </button>
            </div>
          </div>
          {lookupNotice && <div className="text-xs font-bold text-primary">{lookupNotice}</div>}
        </div>

        {/* Hairline 3-Step Tabs */}
        <div className="grid grid-cols-3 gap-px border border-border bg-border text-xs sm:text-sm font-bold text-center">
          {[
            { num: 1 as const, label: "১. ব্যক্তিগত তথ্য" },
            { num: 2 as const, label: "২. যোগ্যতা ও চাকরি" },
            { num: 3 as const, label: "৩. ডকুমেন্ট ও সাবমিট" },
          ].map((s) => (
            <div
              key={s.num}
              className={`py-3 px-2 ${
                step === s.num
                  ? "bg-primary text-primary-foreground"
                  : step > s.num
                  ? "bg-secondary text-primary"
                  : "bg-card text-muted-foreground"
              }`}
            >
              {s.label}
            </div>
          ))}
        </div>

        {errorMsg && (
          <div className="border border-destructive bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="border border-border bg-card p-6 sm:p-8 space-y-6">
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold border-b border-border pb-3">ধাপ ১: ব্যক্তিগত তথ্য</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">প্রার্থীর পুরো নাম *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="পাসপোর্ট / NID অনুযায়ী নাম"
                    className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">পিতার নাম *</label>
                  <input
                    type="text"
                    required
                    value={fatherName}
                    onChange={(e) => setFatherName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">মাতার নাম *</label>
                  <input
                    type="text"
                    required
                    value={motherName}
                    onChange={(e) => setMotherName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">মোবাইল নম্বর *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (sameWhatsapp) setWhatsapp(e.target.value);
                    }}
                    placeholder="01XXXXXXXXX"
                    className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <label className="text-xs font-bold">WhatsApp নম্বর *</label>
                    <label className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sameWhatsapp}
                        onChange={(e) => {
                          setSameWhatsapp(e.target.checked);
                          if (e.target.checked) setWhatsapp(phone);
                        }}
                        className="accent-primary"
                      />
                      <span>মোবাইলের মতো একই</span>
                    </label>
                  </div>
                  <input
                    type="tel"
                    required
                    disabled={sameWhatsapp}
                    value={sameWhatsapp ? phone : whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm disabled:opacity-70"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">জন্মতারিখ *</label>
                  <input
                    type="date"
                    required
                    value={dateOfBirth}
                    onChange={(e) => handleDobChange(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">বর্তমান বয়স (বছর) *</label>
                  <input
                    type="number"
                    min={18}
                    max={60}
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">বর্তমান ঠিকানা *</label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="জেলা, থানা, গ্রাম/এলাকা"
                    className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (!fullName.trim() || !fatherName.trim() || !motherName.trim() || !phone.trim() || !address.trim()) {
                      setErrorMsg("অনুগ্রহ করে সকল প্রয়োজনীয় ব্যক্তিগত তথ্য পূরণ করুন।");
                      return;
                    }
                    setErrorMsg(null);
                    setStep(2);
                  }}
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-sm bg-primary text-primary-foreground text-sm font-bold cursor-pointer"
                >
                  <span>পরবর্তী ধাপ</span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold border-b border-border pb-3">ধাপ ২: যোগ্যতা, পাসপোর্ট ও চাকরি</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">চাকরির বিজ্ঞপ্তি বাছাই করুন</label>
                  <select
                    value={selectedJobId}
                    onChange={(e) => handleJobSelect(e.target.value)}
                    className="w-full h-11 px-3 rounded-sm border border-input bg-background text-sm font-medium"
                  >
                    {activeJobs.map((j) => (
                      <option key={j.id} value={j.id}>
                        [{j.id}] {j.countryFlag} {j.titleBn} — {j.salaryForeign}
                      </option>
                    ))}
                    <option value="">সাধারণ আবেদন (অন্যান্য পদ)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">পছন্দের দেশ *</label>
                  <select
                    value={preferredCountry}
                    onChange={(e) => setPreferredCountry(e.target.value)}
                    className="w-full h-11 px-3 rounded-sm border border-input bg-background text-sm font-medium"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.slug} value={c.nameBn}>
                        {c.flag} {c.nameBn}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">পছন্দের পদ *</label>
                  <input
                    type="text"
                    value={preferredRole}
                    onChange={(e) => setPreferredRole(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">শিক্ষাগত যোগ্যতা *</label>
                  <select
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    className="w-full h-11 px-3 rounded-sm border border-input bg-background text-sm"
                  >
                    <option value="অক্ষরজ্ঞান / প্রাথমিক">অক্ষরজ্ঞান / প্রাথমিক</option>
                    <option value="অষ্টম শ্রেণি">অষ্টম শ্রেণি</option>
                    <option value="SSC পাস">SSC পাস</option>
                    <option value="HSC পাস">HSC পাস</option>
                    <option value="কারিগরি / ডিপ্লোমা">কারিগরি / ডিপ্লোমা</option>
                    <option value="স্নাতক">স্নাতক</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">কাজের অভিজ্ঞতা *</label>
                  <select
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(e.target.value)}
                    className="w-full h-11 px-3 rounded-sm border border-input bg-background text-sm"
                  >
                    <option value="নতুন (Fresher)">নতুন (Fresher / অভিজ্ঞতা নেই)</option>
                    <option value="১ বছর">১ বছর</option>
                    <option value="২ – ৩ বছর">২ – ৩ বছর</option>
                    <option value="৪ – ৫ বছর">৪ – ৫ বছর</option>
                    <option value="৫+ বছর">৫+ বছর</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold mb-1">পেশাগত দক্ষতা *</label>
                  <input
                    type="text"
                    required
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="যেমন: Heavy Driving License, AC Technician, Hotel Helper"
                    className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <div className="sm:col-span-2 border border-border bg-secondary/50 p-4 space-y-3">
                  <div className="text-xs font-bold">আপনার কি বৈধ পাসপোর্ট আছে? *</div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setHasPassport(true)}
                      className={`flex-1 h-10 rounded-sm border text-sm font-bold cursor-pointer ${
                        hasPassport
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background border-input"
                      }`}
                    >
                      হ্যাঁ, পাসপোর্ট আছে
                    </button>
                    <button
                      type="button"
                      onClick={() => setHasPassport(false)}
                      className={`flex-1 h-10 rounded-sm border text-sm font-bold cursor-pointer ${
                        !hasPassport
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background border-input"
                      }`}
                    >
                      না, এখনো করিনি
                    </button>
                  </div>
                  {hasPassport && (
                    <input
                      type="text"
                      value={passportNumber}
                      onChange={(e) => setPassportNumber(e.target.value.toUpperCase())}
                      placeholder="পাসপোর্ট নম্বর (ঐচ্ছিক — চাইলে পরে দিতে পারবেন)"
                      className="w-full h-10 px-3 rounded-sm border border-input bg-background text-sm font-mono"
                    />
                  )}
                </div>
              </div>
              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 h-11 px-5 rounded-sm border border-input bg-background text-sm font-bold cursor-pointer"
                >
                  <ArrowLeft className="size-4" />
                  <span>পেছনে</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!skills.trim()) {
                      setErrorMsg("অনুগ্রহ করে আপনার পেশাগত দক্ষতা উল্লেখ করুন।");
                      return;
                    }
                    setErrorMsg(null);
                    setStep(3);
                  }}
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-sm bg-primary text-primary-foreground text-sm font-bold cursor-pointer"
                >
                  <span>পরবর্তী ধাপ: ডকুমেন্ট</span>
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold border-b border-border pb-3">ধাপ ৩: ছবি ও ডকুমেন্ট আপলোড</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: "পাসপোর্ট সাইজ ছবি", accept: "image/*" },
                  { label: "পাসপোর্ট / NID কপি", accept: "image/*,.pdf" },
                  { label: "লাইসেন্স / অভিজ্ঞতা সনদ", accept: "image/*,.pdf" },
                ].map((slot) => {
                  const uploaded = documents.find((d) => d.label === slot.label);
                  return (
                    <div
                      key={slot.label}
                      className="border border-dashed border-primary/40 bg-secondary/40 p-4 text-center space-y-2.5"
                    >
                      <div className="size-10 bg-secondary text-primary mx-auto flex items-center justify-center">
                        {uploaded ? <FileUp className="size-5" /> : <Upload className="size-5" />}
                      </div>
                      <div className="text-xs font-bold">{slot.label}</div>
                      {uploaded ? (
                        <div className="space-y-1">
                          <div className="text-[11px] font-semibold text-primary truncate">
                            ✓ {uploaded.fileName} ({uploaded.sizeKb} KB)
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setDocuments((p) => p.filter((d) => d.label !== slot.label))
                            }
                            className="inline-flex items-center gap-1 text-[11px] text-destructive font-semibold cursor-pointer"
                          >
                            <Trash2 className="size-3" /> মুছুন
                          </button>
                        </div>
                      ) : (
                        <label className="inline-block px-3 py-1.5 rounded-sm border border-input bg-background text-xs font-bold text-primary cursor-pointer hover:bg-secondary">
                          ফাইল বাছাই করুন
                          <input
                            type="file"
                            accept={slot.accept}
                            onChange={(e) => handleFileUpload(slot.label, e)}
                            className="hidden"
                          />
                        </label>
                      )}
                    </div>
                  );
                })}
              </div>

              <label className="flex items-start gap-2.5 border border-border bg-secondary/50 p-4 text-xs sm:text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-1 accent-primary"
                />
                <span>
                  আমি স্বেচ্ছায় আমার তথ্য {COMPANY_INFO.name} ({COMPANY_INFO.licenseNo})-এর Work Visa নিয়োগ প্রক্রিয়ায় ব্যবহারের সম্মতি দিচ্ছি এবং{" "}
                  <Link href="/privacy" className="underline font-bold text-primary">
                    Privacy Policy ও শর্তাবলী
                  </Link>{" "}
                  মেনে নিচ্ছি।
                </span>
              </label>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 h-11 px-5 rounded-sm border border-input bg-background text-sm font-bold cursor-pointer"
                >
                  <ArrowLeft className="size-4" />
                  <span>পেছনে</span>
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 h-11 px-7 rounded-sm bg-primary text-primary-foreground text-sm font-bold cursor-pointer"
                >
                  <CheckCircle2 className="size-4" />
                  <span>আবেদন জমা দিন ও QR ID নিন</span>
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default function ApplyPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto px-4 py-14 text-sm text-muted-foreground">লোড হচ্ছে...</div>}>
      <ApplyInner />
    </Suspense>
  );
}
