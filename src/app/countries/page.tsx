"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { COMPANY_INFO, COUNTRIES } from "@/lib/constants";
import { useAztecStore } from "@/context/AztecStoreContext";
import PageHeader from "@/components/PageHeader";

export default function CountriesPage() {
  const { jobs, openAiChat } = useAztecStore();

  return (
    <div>
      <PageHeader
        eyebrow={`দেশভিত্তিক Work Visa · ${COMPANY_INFO.licenseNo}`}
        title="দেশভিত্তিক চাকরির সুযোগ (Countries)"
        description="মধ্যপ্রাচ্য, এশিয়া ও ইউরোপের প্রতিটি দেশের গড় মাসিক বেতন, ভিসা প্রসেসিং সময়, জনপ্রিয় পেশা এবং সক্রিয় সার্কুলার দেখুন।"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid gap-5 md:grid-cols-2">
          {COUNTRIES.map((country) => {
            const list = jobs.filter(
              (j) => j.status === "active" && j.countrySlug === country.slug
            );
            const vacancies = list.reduce((s, j) => s + j.vacancies, 0);

            return (
              <div
                key={country.slug}
                className="border border-border bg-card p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className="size-12 bg-secondary border border-border/60 flex items-center justify-center text-2xl">
                        {country.flag}
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-foreground">{country.nameBn}</h2>
                        <div className="text-xs text-muted-foreground">
                          {country.nameEn} · {country.regionBn}
                        </div>
                      </div>
                    </div>
                    <span className="rounded-md bg-secondary text-secondary-foreground px-2.5 py-1 text-xs font-bold">
                      {vacancies} পদ সক্রিয়
                    </span>
                  </div>

                  <p className="text-sm leading-7 text-muted-foreground">{country.highlightBn}</p>

                  <dl className="grid grid-cols-2 gap-px border border-border bg-border text-xs">
                    <div className="bg-background p-3">
                      <dt className="text-muted-foreground">গড় মাসিক বেতন</dt>
                      <dd className="text-sm font-bold text-primary mt-0.5">{country.avgSalaryBdt}</dd>
                    </div>
                    <div className="bg-background p-3">
                      <dt className="text-muted-foreground">প্রসেসিং সময়</dt>
                      <dd className="text-sm font-bold text-foreground mt-0.5">{country.processingTimeBn}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap gap-1.5">
                    {country.popularTradesBn.map((t) => (
                      <span
                        key={t}
                        className="rounded-sm border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-4 border-t border-border">
                  <Link
                    href={`/jobs?country=${country.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-sm bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold"
                  >
                    <span>চাকরি দেখুন ({list.length})</span>
                    <ArrowRight className="size-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openAiChat(country.nameBn)}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-sm border border-input bg-secondary text-secondary-foreground text-xs font-bold cursor-pointer"
                  >
                    <MessageCircle className="size-3.5" />
                    <span>AI পরামর্শ</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
