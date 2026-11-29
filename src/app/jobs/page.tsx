"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle, RotateCcw, Search } from "lucide-react";
import { COMPANY_INFO, COUNTRIES, TRADE_CATEGORIES } from "@/lib/constants";
import { useAztecStore } from "@/context/AztecStoreContext";
import PageHeader from "@/components/PageHeader";
import JobCircularCard from "@/components/JobCircularCard";

function JobsListInner() {
  const searchParams = useSearchParams();
  const { jobs, openAiChat } = useAztecStore();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [country, setCountry] = useState(searchParams.get("country") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [freeFoodOnly, setFreeFoodOnly] = useState(searchParams.get("freeFood") === "1");
  const [noExpOnly, setNoExpOnly] = useState(searchParams.get("noExp") === "1");
  const [noEnglishOnly, setNoEnglishOnly] = useState(false);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (job.status !== "active") return false;
      if (country && job.countrySlug !== country) return false;
      if (category && job.categorySlug !== category) return false;
      if (freeFoodOnly && !job.freeFoodAndAccommodation) return false;
      if (noExpOnly && !job.noExperienceOk) return false;
      if (noEnglishOnly && !job.noEnglishRequired) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay =
          `${job.id} ${job.titleBn} ${job.titleEn} ${job.countryBn} ${job.categoryBn} ${job.companyNameBn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [jobs, query, country, category, freeFoodOnly, noExpOnly, noEnglishOnly]);

  const resetFilters = () => {
    setQuery("");
    setCountry("");
    setCategory("");
    setFreeFoodOnly(false);
    setNoExpOnly(false);
    setNoEnglishOnly(false);
  };

  return (
    <div>
      <PageHeader
        eyebrow={`অনুমোদিত Work Visa সার্কুলার · লাইসেন্স ${COMPANY_INFO.licenseNo}`}
        title="বিদেশে চাকরির সুযোগ (Job Circulars)"
        description="দেশ, পেশা, ফ্রি থাকা-খাওয়া এবং অভিজ্ঞতা ছাড়াই চাকরি ফিল্টার করুন। এখানে প্রকাশিত সব চাকরি সরাসরি Work Visa-র জন্য — কোনো IELTS লাগে না।"
        rightSlot={
          <button
            type="button"
            onClick={() => openAiChat("আমার যোগ্যতা অনুযায়ী সেরা Work Visa চাকরি খুঁজে দিন")}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-sm bg-primary text-primary-foreground text-sm font-bold cursor-pointer"
          >
            <MessageCircle className="size-4 text-accent" />
            <span>AI দিয়ে চাকরি খুঁজুন</span>
          </button>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Filter Panel */}
        <div className="border border-border bg-secondary/50 p-5 space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="relative">
              <Search className="size-4 text-muted-foreground absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="পদের নাম, দেশ বা Job ID..."
                className="w-full h-11 pl-10 pr-3 rounded-sm border border-input bg-background text-sm focus:outline-none focus:border-primary"
              />
            </div>

            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="h-11 px-3 rounded-sm border border-input bg-background text-sm font-medium focus:outline-none focus:border-primary"
            >
              <option value="">সব দেশ (All Countries)</option>
              {COUNTRIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.flag} {c.nameBn}
                </option>
              ))}
            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-11 px-3 rounded-sm border border-input bg-background text-sm font-medium focus:outline-none focus:border-primary"
            >
              <option value="">সব পেশা / ট্রেড</option>
              {TRADE_CATEGORIES.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.nameBn}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border text-sm">
            <div className="flex flex-wrap gap-4 text-xs sm:text-sm font-medium">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={freeFoodOnly}
                  onChange={(e) => setFreeFoodOnly(e.target.checked)}
                  className="accent-primary"
                />
                <span>থাকা-খাওয়া ফ্রি</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={noExpOnly}
                  onChange={(e) => setNoExpOnly(e.target.checked)}
                  className="accent-primary"
                />
                <span>অভিজ্ঞতা ছাড়াই (Fresher)</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={noEnglishOnly}
                  onChange={(e) => setNoEnglishOnly(e.target.checked)}
                  className="accent-primary"
                />
                <span>No English Required</span>
              </label>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="font-bold text-primary">মোট: {filteredJobs.length}টি বিজ্ঞপ্তি</span>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <RotateCcw className="size-3.5" />
                <span>রিসেট</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2-Column Job Grid matching Reference /jobs */}
        {filteredJobs.length === 0 ? (
          <div className="border border-border bg-card p-10 text-center space-y-4">
            <p className="text-base font-bold text-foreground">
              এই ফিল্টার অনুযায়ী কোনো চাকরির বিজ্ঞপ্তি পাওয়া যায়নি।
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="h-10 px-5 rounded-sm bg-primary text-primary-foreground text-sm font-bold cursor-pointer"
            >
              সব বিজ্ঞপ্তি দেখুন
            </button>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {filteredJobs.map((job) => (
              <JobCircularCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-14 text-sm text-muted-foreground">লোড হচ্ছে...</div>}>
      <JobsListInner />
    </Suspense>
  );
}
