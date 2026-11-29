"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { AlertTriangle, MessageCircle, QrCode, Search } from "lucide-react";
import { APPLICATION_STATUSES, COMPANY_INFO, STATUS_MAP } from "@/lib/constants";
import { useAztecStore } from "@/context/AztecStoreContext";
import PageHeader from "@/components/PageHeader";

function TrackInner() {
  const searchParams = useSearchParams();
  const { applications } = useAztecStore();

  const [query, setQuery] = useState(searchParams.get("id") || "AZT-2026-1042");
  const [searchedQuery, setSearchedQuery] = useState(searchParams.get("id") || "AZT-2026-1042");

  const activeApp = useMemo(() => {
    const q = searchedQuery.trim().toLowerCase();
    if (!q) return undefined;
    return applications.find(
      (a) =>
        a.applicationId.toLowerCase() === q ||
        a.phone.replace(/\D/g, "").includes(q.replace(/\D/g, "") || "___")
    );
  }, [applications, searchedQuery]);

  const activeSteps = APPLICATION_STATUSES.filter((s) => s.key !== "on_hold");

  return (
    <div>
      <PageHeader
        eyebrow="আবেদনের অবস্থা"
        title="Application ID দিয়ে খুঁজুন"
        description="আপনার Application ID অথবা মোবাইল নম্বর লিখে ৮-ধাপের লাইভ অগ্রগতি দেখুন।"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Search Band matching Reference /track screenshot */}
        <div className="border border-border bg-secondary/60 p-5 space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearchedQuery(query);
            }}
            className="space-y-2"
          >
            <label className="block text-xs font-bold text-secondary-foreground">
              Application ID বা মোবাইল নম্বর
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="যেমন: AZT-2026-1042 বা 01712345678"
                className="flex-1 h-11 px-3.5 rounded-sm border border-input bg-background text-sm font-mono font-semibold focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-sm bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold cursor-pointer shrink-0"
              >
                <Search className="size-4" />
                <span>অবস্থা দেখুন</span>
              </button>
            </div>
          </form>

          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span>পরীক্ষার নমুনা ID:</span>
            {applications.slice(0, 4).map((a) => (
              <button
                key={a.applicationId}
                type="button"
                onClick={() => {
                  setQuery(a.applicationId);
                  setSearchedQuery(a.applicationId);
                }}
                className="font-mono font-bold text-primary underline hover:text-foreground cursor-pointer"
              >
                {a.applicationId}
              </button>
            ))}
          </div>
        </div>

        {!activeApp ? (
          <div className="border border-border bg-card p-10 text-center space-y-3">
            <p className="text-base font-bold">
              &ldquo;{searchedQuery}&rdquo; দিয়ে কোনো আবেদন পাওয়া যায়নি।
            </p>
            <Link
              href="/apply"
              className="inline-flex items-center h-10 px-5 rounded-sm bg-primary text-primary-foreground text-sm font-bold"
            >
              নতুন আবেদন করুন
            </Link>
          </div>
        ) : (
          <div className="border border-border bg-card p-6 sm:p-8 space-y-8">
            {/* Top Summary Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-border pb-6">
              <div className="space-y-4 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-muted-foreground">Application ID</div>
                    <div className="text-2xl font-mono font-extrabold text-foreground">
                      {activeApp.applicationId}
                    </div>
                  </div>
                  <span className="border border-primary/30 bg-secondary text-primary px-3.5 py-1.5 text-xs font-bold">
                    {STATUS_MAP[activeApp.status].labelBn}
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-border text-sm">
                  <div>
                    <dt className="text-xs text-muted-foreground">প্রার্থী</dt>
                    <dd className="font-bold text-foreground mt-0.5">{activeApp.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">পদ</dt>
                    <dd className="font-bold text-foreground mt-0.5">{activeApp.jobTitleBn}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">দেশ</dt>
                    <dd className="font-bold text-foreground mt-0.5">{activeApp.countryBn}</dd>
                  </div>
                </dl>
              </div>

              <div className="border border-border bg-background p-3 flex flex-col items-center gap-1.5 shrink-0">
                <QRCodeSVG
                  value={`https://${COMPANY_INFO.website}/track?id=${activeApp.applicationId}`}
                  size={108}
                  fgColor="#084C35"
                  bgColor="#F9FCF9"
                />
                <span className="text-[11px] font-bold text-primary inline-flex items-center gap-1">
                  <QrCode className="size-3" /> Verified QR
                </span>
              </div>
            </div>

            {activeApp.status === "on_hold" && (
              <div className="border border-destructive bg-destructive/10 p-4 flex items-start gap-3 text-sm text-destructive">
                <AlertTriangle className="size-5 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">আবেদন বাতিল বা স্থগিত (ধাপ ৮)</div>
                  <p className="text-xs mt-1">{STATUS_MAP.on_hold.descriptionBn}</p>
                </div>
              </div>
            )}

            {/* Exact Reference Dot Timeline (border-l-2 on mobile, sm:border-t-2 lg:grid-cols-4 on desktop) */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold text-foreground">
                  আবেদনের অগ্রগতি (৮-ধাপের স্ট্যাটাস সিস্টেম)
                </h2>
                <span className="text-xs text-muted-foreground">
                  ধাপ ১–৭ সক্রিয় · ধাপ ৮ (স্থগিত/বাতিল) প্রয়োজনে প্রযোজ্য
                </span>
              </div>

              <ol className="grid gap-5 border-l-2 border-border pl-5 sm:border-l-0 sm:pl-0 sm:grid-cols-2 lg:grid-cols-4">
                {activeSteps.map((s) => {
                  const curStep = STATUS_MAP[activeApp.status].step;
                  const isDone = activeApp.status !== "on_hold" && s.step < curStep;
                  const isCurrent = activeApp.status !== "on_hold" && s.step === curStep;
                  return (
                    <li
                      key={s.key}
                      className={`relative sm:border-t-2 sm:pt-4 ${
                        isDone || isCurrent ? "sm:border-primary" : "sm:border-border"
                      }`}
                    >
                      <span
                        className={`inline-block size-4 rounded-full mb-2 ${
                          isCurrent
                            ? "bg-primary ring-4 ring-primary/20"
                            : isDone
                            ? "bg-primary"
                            : "bg-muted border border-border"
                        }`}
                      />
                      <div className="text-xs font-bold text-primary">ধাপ {s.step}</div>
                      <div className="text-sm font-bold text-foreground mt-0.5">{s.labelBn}</div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Timeline Logs + Assigned Rep */}
            <div className="grid gap-6 lg:grid-cols-12 border-t border-border pt-6">
              <div className="lg:col-span-7 space-y-3">
                <h3 className="text-sm font-bold text-foreground">আপডেট লগ</h3>
                <div className="divide-y divide-border border border-border">
                  {[...activeApp.timeline].reverse().map((item, idx) => (
                    <div key={idx} className="p-3.5 bg-background text-sm space-y-0.5">
                      <div className="flex items-center justify-between text-xs">
                        <strong className="text-primary">{STATUS_MAP[item.status].labelBn}</strong>
                        <span className="text-muted-foreground">{item.date}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.noteBn}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 border border-border bg-secondary/50 p-5 space-y-3 h-fit">
                <div className="text-xs font-bold text-primary">দায়িত্বপ্রাপ্ত প্রতিনিধি</div>
                <div className="text-sm font-bold text-foreground">{activeApp.assignedRep}</div>
                {activeApp.interviewSlot && (
                  <div className="border border-accent bg-accent/70 p-2.5 text-xs font-bold text-accent-foreground">
                    ইন্টারভিউ সূচি: {activeApp.interviewSlot}
                  </div>
                )}
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `আসসালামু আলাইকুম, Application ID: ${activeApp.applicationId} সম্পর্কে আপডেট জানতে চাই।`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-sm bg-primary text-primary-foreground text-xs font-bold"
                >
                  <MessageCircle className="size-3.5" />
                  <span>WhatsApp-এ যোগাযোগ</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto px-4 py-14 text-sm text-muted-foreground">লোড হচ্ছে...</div>}>
      <TrackInner />
    </Suspense>
  );
}
