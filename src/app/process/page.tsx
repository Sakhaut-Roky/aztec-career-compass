import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";
import PageHeader from "@/components/PageHeader";

const STEPS = [
  {
    num: "ধাপ ০১",
    title: "অনলাইন আবেদন ও Application ID",
    desc: "ওয়েবসাইট থেকে ৩টি সহজ ধাপে আবেদন জমা দিন অথবা AI চাকরি সহায়তার মাধ্যমে উপযুক্ত চাকরি নির্বাচন করুন। সাথে সাথেই QR Code সহ Application ID পাবেন।",
  },
  {
    num: "ধাপ ০২",
    title: "প্রাথমিক কাগজপত্র যাচাই",
    desc: "AZTEC প্রতিনিধি আপনার বয়স, পাসপোর্ট, অভিজ্ঞতা ও লাইসেন্স যাচাই করে ইন্টারভিউয়ের জন্য শর্টলিস্ট করবেন।",
  },
  {
    num: "ধাপ ০৩",
    title: "কোম্পানি Interview ও Trade Test",
    desc: "বিদেশি কোম্পানির প্রতিনিধির সাথে সরাসরি বা অনলাইন সাক্ষাৎকার এবং প্রযোজ্য ক্ষেত্রে ব্যবহারিক দক্ষতা পরীক্ষা (কোনো IELTS লাগে না)।",
  },
  {
    num: "ধাপ ০৪",
    title: "অনুমোদিত Medical চেকআপ",
    desc: "নির্বাচিত হওয়ার পর GAMCA বা সংশ্লিষ্ট দেশের অনুমোদিত মেডিকেল সেন্টারে স্বাস্থ্য পরীক্ষা সম্পন্ন করা হয়।",
  },
  {
    num: "ধাপ ০৫",
    title: "চুক্তিপত্র, Visa Stamping ও BMET কার্ড",
    desc: "মূল Employment Contract বুঝিয়ে দেওয়ার পর দূতাবাসে Work Visa স্ট্যাম্পিং, ফিঙ্গারপ্রিন্ট ও BMET স্মার্ট কার্ড সম্পন্ন হয়।",
  },
  {
    num: "ধাপ ০৬",
    title: "প্রি-ডিপারচার ব্রিফিং ও নিরাপদ যাত্রা",
    desc: "বিদেশের শ্রম আইন ও নিরাপত্তা ব্রিফিং শেষে পাসপোর্ট, ভিসা ও এয়ার টিকিট হস্তান্তর করা হয়।",
  },
];

export default function ProcessPage() {
  return (
    <div>
      <PageHeader
        eyebrow={`নিরাপদ অভিবাসন · ${COMPANY_INFO.licenseNo}`}
        title="বিদেশে যাওয়ার সম্পূর্ণ প্রক্রিয়া"
        description="আবেদন থেকে ফ্লাইট পর্যন্ত প্রতিটি ধাপ স্বচ্ছভাবে অনুসরণ করুন এবং Application ID দিয়ে ঘরে বসেই লাইভ স্ট্যাটাস দেখুন।"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.num} className="border-l-2 border-primary pl-5 space-y-2">
              <div className="text-sm font-extrabold text-primary">{s.num}</div>
              <h2 className="text-lg font-bold text-foreground">{s.title}</h2>
              <p className="text-sm leading-7 text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="border border-border bg-card p-6 space-y-4">
            <h3 className="text-lg font-bold text-foreground">প্রয়োজনীয় কাগজপত্রের তালিকা</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                "বৈধ ই-পাসপোর্ট / MRP (ন্যূনতম ১ বছর মেয়াদ)",
                "জাতীয় পরিচয়পত্র (NID) ও জন্ম নিবন্ধন",
                "সাদা ব্যাকগ্রাউন্ডে ৮ কপি পাসপোর্ট সাইজ ছবি",
                "পুলিশ ক্লিয়ারেন্স সার্টিফিকেট (প্রযোজ্য দেশের জন্য)",
                "ড্রাইভিং লাইসেন্স বা কারিগরি অভিজ্ঞতার সনদ",
              ].map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 text-primary shrink-0 mt-1" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-accent bg-accent/60 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-accent-foreground">দালাল ও প্রতারণা সতর্কতা</h3>
              <p className="text-sm leading-7 text-accent-foreground">
                ভিজিট বা স্টুডেন্ট ভিসার নামে কাজের প্রলোভনে পা দেবেন না। {COMPANY_INFO.name} ({COMPANY_INFO.licenseNo}) শুধুমাত্র বৈধ Work Visa প্রসেস করে এবং সব লেনদেন সরাসরি বনানী অফিসের রসিদের মাধ্যমে সম্পন্ন হয়।
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/apply"
                className="inline-flex items-center gap-2 h-10 px-5 rounded-sm bg-primary text-primary-foreground text-sm font-bold"
              >
                <span>এখনই Apply করুন</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/track"
                className="inline-flex items-center h-10 px-4 rounded-sm border border-input bg-background text-sm font-bold"
              >
                আবেদন ট্র্যাক করুন
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
