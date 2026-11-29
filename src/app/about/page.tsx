import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";
import PageHeader from "@/components/PageHeader";

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow={`আমাদের সম্পর্কে · লাইসেন্স ${COMPANY_INFO.licenseNo}`}
        title={COMPANY_INFO.name}
        description={`${COMPANY_INFO.taglineBn} সরকার অনুমোদিত রিক্রুটিং এজেন্সি হিসেবে আমরা বাংলাদেশের দক্ষ ও সাধারণ কর্মীদের জন্য স্বচ্ছ ও নিরাপদ Work Visa কর্মসংস্থান নিশ্চিত করি।`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid gap-8 lg:grid-cols-12 border border-border bg-card">
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <div className="text-sm font-bold text-primary">আমাদের পরিচয়</div>
            <h2 className="text-2xl font-bold text-foreground">
              শুধুমাত্র সরাসরি Work Visa — কোনো IELTS বা Student Visa নয়
            </h2>
            <p className="text-sm sm:text-base leading-7 text-muted-foreground">
              {COMPANY_INFO.name} বিদেশি নিয়োগকারী কোম্পানির কাছ থেকে বৈধ চাহিদাপত্র সংগ্রহ করে বাংলাদেশের সাধারণ মানুষের কাছে সহজ বাংলায় পৌঁছে দেয়। AI কাউন্সেলিং, QR Code Application ID ও ৮-ধাপের লাইভ ট্র্যাকিংয়ের মাধ্যমে আমরা দালালমুক্ত অভিবাসন গড়ে তুলছি।
            </p>
            <div className="border border-accent bg-accent/60 p-4 text-xs font-bold text-accent-foreground">
              অফিস: {COMPANY_INFO.officeFullBn} · হটলাইন: {COMPANY_INFO.hotlineDisplay}
            </div>
          </div>
          <div className="lg:col-span-6 relative min-h-[260px] bg-secondary">
            <Image
              src="/images/hero-workers.jpg"
              alt="AZTEC Manpower Employment and Training Ltd."
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="space-y-5">
          <h2 className="text-2xl font-bold text-foreground">আমাদের মূল লক্ষ্যসমূহ</h2>
          <div className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {[
              "সাধারণ ও স্বল্পশিক্ষিত মানুষের জন্য সহজ বাংলায় বিদেশে চাকরি খোঁজা।",
              "বিদেশি কোম্পানির সঙ্গে বাংলাদেশের দক্ষ ও অদক্ষ কর্মীদের সরাসরি সংযোগ।",
              "ডিজিটাল অনলাইন আবেদন, QR Application ID ও লাইভ স্ট্যাটাস ট্র্যাকিং।",
              "AI প্রযুক্তির মাধ্যমে বাংলায় প্রাথমিক কাউন্সেলিং ও কাগজপত্রের সঠিক গাইড।",
              "স্বচ্ছ, দালালমুক্ত ও সরকারি BMET বিধিবিধান অনুসারী নিয়োগ ব্যবস্থা।",
              "কোনো চাকরি বা ভিসার মিথ্যা নিশ্চয়তা না দিয়ে শতভাগ নৈতিক অভিবাসন।",
            ].map((g) => (
              <div key={g} className="bg-card p-5 flex items-start gap-3">
                <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm leading-6 text-foreground">{g}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-sm bg-primary text-primary-foreground text-sm font-bold"
          >
            <span>চলমান চাকরির বিজ্ঞপ্তি দেখুন</span>
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center h-11 px-6 rounded-sm border border-input bg-card text-sm font-bold text-foreground"
          >
            অফিসে যোগাযোগ করুন
          </Link>
        </div>
      </div>
    </div>
  );
}
