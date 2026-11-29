"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Banknote,
  Calendar,
  Clock,
  MessageCircle,
  Share2,
  Users,
  Utensils,
} from "lucide-react";
import type { JobCircular } from "@/types/aztec";
import { COMPANY_INFO } from "@/lib/constants";
import { useAztecStore } from "@/context/AztecStoreContext";

interface JobCircularCardProps {
  job: JobCircular;
}

export default function JobCircularCard({ job }: JobCircularCardProps) {
  const { openAiChat } = useAztecStore();

  const shareText = `${job.countryFlag} ${job.titleBn}\nJob ID: ${job.id}\nবেতন: ${job.salaryForeign} (${job.salaryBdtApprox})\nIELTS লাগে না | ${COMPANY_INFO.name} (${COMPANY_INFO.licenseNo})`;

  return (
    <article className="bg-card border border-border hover:border-primary/50 transition-colors p-5 sm:p-6 flex flex-col justify-between gap-4">
      {/* Top Row: Square Flag Box + Country/JobID + Pill */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="size-12 bg-secondary border border-border/60 flex items-center justify-center text-2xl shrink-0"
              aria-hidden="true"
            >
              {job.countryFlag}
            </div>
            <div>
              <div className="text-sm font-bold text-foreground">{job.countryBn}</div>
              <div className="text-xs font-mono font-semibold text-muted-foreground">
                Job ID: {job.id}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-1.5">
            <span className="rounded-md bg-secondary text-secondary-foreground px-2.5 py-1 text-xs font-semibold">
              No IELTS
            </span>
            {job.noExperienceOk && (
              <span className="rounded-md bg-accent/80 text-accent-foreground px-2 py-1 text-xs font-semibold">
                Fresher OK
              </span>
            )}
          </div>
        </div>

        {/* Title & Company */}
        <div>
          <Link href={`/jobs/${job.id}`} className="block group">
            <h3 className="text-xl font-bold leading-7 text-foreground group-hover:text-primary transition-colors">
              {job.titleBn}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground mt-1">
            {job.companyNameBn} · {job.categoryBn}
          </p>
        </div>

        {/* Middle Hairline-Bounded 2x2 Spec Grid */}
        <div className="border-y border-border py-4 grid sm:grid-cols-2 gap-3 text-sm text-foreground">
          <div className="flex items-center gap-2">
            <Users className="size-4 text-primary shrink-0" />
            <span>চাহিদা: {job.vacancies} জন</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-4 text-primary shrink-0" />
            <span>বয়স: {job.ageLimitBn}</span>
          </div>
          <div className="flex items-center gap-2">
            <Banknote className="size-4 text-primary shrink-0" />
            <span className="font-semibold">{job.salaryForeign}</span>
          </div>
          <div className="flex items-center gap-2">
            {job.freeFoodAndAccommodation ? (
              <>
                <Utensils className="size-4 text-primary shrink-0" />
                <span>থাকা-খাওয়া ফ্রি</span>
              </>
            ) : (
              <>
                <Calendar className="size-4 text-primary shrink-0" />
                <span>শেষ তারিখ: {job.deadline}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer Row: BDT Salary + Crisp Sharp Actions */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs text-muted-foreground">আনুমানিক বেতন (টাকায়)</div>
            <div className="text-base font-extrabold text-primary">{job.salaryBdtApprox}</div>
          </div>

          <Link
            href={`/jobs/${job.id}`}
            className="inline-flex items-center gap-1 h-9 px-3 rounded-sm border border-input bg-background hover:bg-secondary text-xs font-semibold text-foreground transition-colors"
          >
            <span>বিস্তারিত</span>
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Link
            href={`/apply?job=${job.id}`}
            className="flex-1 text-center h-9 leading-9 px-3 rounded-sm bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition-colors"
          >
            Apply করুন
          </Link>
          <button
            type="button"
            onClick={() => openAiChat(`${job.id} চাকরির বেতন, সুবিধা ও কাগজপত্র জানান`)}
            title="AI-কে জিজ্ঞেস করুন"
            className="h-9 px-3 rounded-sm border border-input bg-secondary/70 hover:bg-secondary text-secondary-foreground text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <MessageCircle className="size-3.5" />
            <span>AI</span>
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noopener noreferrer"
            title="WhatsApp-এ শেয়ার করুন"
            className="h-9 w-9 rounded-sm border border-input bg-background hover:bg-secondary text-primary inline-flex items-center justify-center transition-colors"
          >
            <Share2 className="size-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
