"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Share2,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";
import { useAztecStore } from "@/context/AztecStoreContext";
import PageHeader from "@/components/PageHeader";

export default function JobDetailPage() {
  const params = useParams<{ id: string }>();
  const { jobs, openAiChat } = useAztecStore();

  const job = jobs.find((j) => j.id.toLowerCase() === (params?.id || "").toLowerCase());

  if (!job) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-foreground">চাকরির বিজ্ঞপ্তিটি পাওয়া যায়নি</h1>
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 h-10 px-5 rounded-sm bg-primary text-primary-foreground text-sm font-bold"
        >
          <ArrowLeft className="size-4" />
          <span>সব চাকরির বিজ্ঞপ্তি দেখুন</span>
        </Link>
      </div>
    );
  }

  const shareText = `${job.countryFlag} ${job.titleBn}\nJob ID: ${job.id}\nবেতন: ${job.salaryForeign} (${job.salaryBdtApprox})\nIELTS লাগে না | ${COMPANY_INFO.name} (${COMPANY_INFO.licenseNo})`;

  return (
    <div>
      <PageHeader
        eyebrow={`${job.countryFlag} ${job.countryBn} · Job ID: ${job.id} · Work Visa (No IELTS)`}
        title={job.titleBn}
        description={`নিয়োগকারী প্রতিষ্ঠান: ${job.companyNameBn} · মোট কর্মী চাহিদা: ${job.vacancies} জন · আবেদনের শেষ তারিখ: ${job.deadline}`}
        rightSlot={
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-sm border border-input bg-background hover:bg-card text-xs font-bold text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            <span>সব চাকরি</span>
          </Link>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] items-start">
          {/* Left Detailed <dl> Specifications */}
          <div className="space-y-8">
            <dl className="grid gap-px border border-border bg-border sm:grid-cols-2">
              {[
                { label: "দেশের নাম ও পতাকা", value: `${job.countryFlag} ${job.countryBn}` },
                { label: "নিয়োগকারী কোম্পানি", value: job.companyNameBn },
                { label: "চাকরির ধরন", value: `${job.jobTypeBn} (No IELTS)` },
                { label: "মোট কর্মী চাহিদা", value: `${job.vacancies} জন` },
                { label: "বেতন (বিদেশি মুদ্রা)", value: job.salaryForeign },
                { label: "আনুমানিক বেতন (টাকা)", value: job.salaryBdtApprox },
                { label: "শিক্ষাগত যোগ্যতা", value: job.educationBn },
                { label: "কাজের অভিজ্ঞতা", value: job.experienceBn },
                { label: "বয়সসীমা", value: job.ageLimitBn },
                { label: "কাজের সময় (Duty Hours)", value: job.dutyHoursBn },
                { label: "থাকা ও খাওয়ার সুবিধা", value: job.accommodationFoodBn },
                { label: "মেডিকেল ও অন্যান্য সুবিধা", value: job.medicalBenefitsBn },
                { label: "চুক্তির মেয়াদ", value: job.contractPeriodBn },
                { label: "আবেদনের শেষ তারিখ", value: job.deadline },
              ].map((row) => (
                <div key={row.label} className="bg-card p-4 sm:p-5">
                  <dt className="text-xs font-bold text-muted-foreground">{row.label}</dt>
                  <dd className="text-sm sm:text-base font-bold text-foreground mt-1">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Salary Breakdown */}
            <div className="border border-border bg-card p-6 space-y-4">
              <h2 className="text-lg font-bold text-foreground">বেতন ও সুবিধার বিস্তারিত বিবরণ</h2>
              <div className="grid gap-4 sm:grid-cols-3 text-sm">
                <div className="border-l-2 border-primary pl-3.5">
                  <div className="text-xs text-muted-foreground">বেসিক বেতন</div>
                  <div className="font-bold text-foreground mt-0.5">{job.salaryBreakdownBn.basic}</div>
                </div>
                <div className="border-l-2 border-primary pl-3.5">
                  <div className="text-xs text-muted-foreground">ওভারটাইম (Overtime)</div>
                  <div className="font-bold text-foreground mt-0.5">{job.salaryBreakdownBn.overtime}</div>
                </div>
                <div className="border-l-2 border-primary pl-3.5">
                  <div className="text-xs text-muted-foreground">অন্যান্য ভাতা</div>
                  <div className="font-bold text-primary mt-0.5">{job.salaryBreakdownBn.allowance}</div>
                </div>
              </div>
              <p className="text-sm leading-7 text-muted-foreground pt-2 border-t border-border">
                <strong className="text-foreground">যোগ্যতা:</strong> {job.qualificationBn}
              </p>
            </div>

            {/* Pros & Important Notes */}
            <div className="grid gap-5 md:grid-cols-2">
              <div className="border border-border bg-secondary/50 p-5 space-y-3">
                <h3 className="text-base font-bold text-primary flex items-center gap-2">
                  <CheckCircle2 className="size-4" />
                  <span>এই চাকরির সুবিধাগুলো</span>
                </h3>
                <ul className="space-y-2 text-sm text-foreground">
                  {job.prosBn.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-accent bg-accent/50 p-5 space-y-3">
                <h3 className="text-base font-bold text-accent-foreground flex items-center gap-2">
                  <AlertCircle className="size-4" />
                  <span>বিবেচ্য বিষয় ও শর্ত</span>
                </h3>
                <ul className="space-y-2 text-sm text-accent-foreground">
                  {job.consOrNotesBn.map((n) => (
                    <li key={n} className="flex items-start gap-2">
                      <span className="font-bold">•</span>
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Required Documents */}
            <div className="border border-border bg-card p-6 space-y-4">
              <h2 className="text-lg font-bold text-foreground">প্রয়োজনীয় কাগজপত্র (Documents)</h2>
              <ul className="grid gap-2.5 sm:grid-cols-2 text-sm">
                {job.requiredDocumentsBn.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-center gap-2.5 border border-border bg-background px-3.5 py-2.5"
                  >
                    <CheckCircle2 className="size-4 text-primary shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground pt-2 border-t border-border">
                <strong>প্রসেসিং নীতিমালা:</strong> {job.estimatedCostNoteBn}
              </p>
            </div>
          </div>

          {/* Right Mint Sidebar matching Reference /jobs/[id] */}
          <aside className="border border-border bg-secondary p-6 space-y-5 lg:sticky lg:top-24">
            <div>
              <div className="text-xs font-bold text-secondary-foreground">মাসিক বেতন</div>
              <div className="text-2xl font-extrabold text-primary mt-1">{job.salaryForeign}</div>
              <div className="text-sm font-bold text-foreground">≈ {job.salaryBdtApprox}</div>
            </div>

            <div className="space-y-2.5">
              <Link
                href={`/apply?job=${job.id}`}
                className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-sm bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold transition-colors"
              >
                <span>অনলাইনে Apply করুন</span>
                <ArrowRight className="size-4" />
              </Link>

              <button
                type="button"
                onClick={() => openAiChat(`${job.id} চাকরির বিস্তারিত ও কাগজপত্র জানান`)}
                className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-sm bg-accent hover:bg-accent/90 text-accent-foreground text-xs font-bold cursor-pointer transition-colors"
              >
                <MessageCircle className="size-4" />
                <span>AI চাকরি সহায়তায় জিজ্ঞেস করুন</span>
              </button>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-sm border border-input bg-background hover:bg-card text-xs font-semibold text-foreground transition-colors"
              >
                <Share2 className="size-3.5" />
                <span>WhatsApp-এ শেয়ার করুন</span>
              </a>
            </div>

            <div className="border-t border-border pt-4 space-y-1.5 text-xs text-secondary-foreground">
              <div>✓ Job ID: <span className="font-mono font-bold">{job.id}</span></div>
              <div>✓ সরকারি লাইসেন্স: {COMPANY_INFO.licenseNo}</div>
              <div>✓ IELTS বা Student Visa নয় — সরাসরি Work Visa</div>
              <div>✓ আবেদনের সাথে সাথে QR Code ID পাবেন</div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
