import React from "react";
import { COMPANY_INFO } from "@/lib/constants";
import PageHeader from "@/components/PageHeader";

export default function PrivacyPage() {
  return (
    <div>
      <PageHeader
        eyebrow={`ডাটা নিরাপত্তা ও শর্তাবলী · ${COMPANY_INFO.licenseNo}`}
        title="Privacy Policy ও স্বচ্ছতার নীতিমালা"
        description={`${COMPANY_INFO.name} — আবেদনকারীর ব্যক্তিগত তথ্য সুরক্ষা, Role-Based প্রবেশাধিকার এবং নৈতিক নিয়োগ নীতিমালা।`}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="border border-border bg-card p-6 sm:p-10 space-y-6 text-sm sm:text-base leading-8 text-foreground">
          <section className="space-y-1.5">
            <h2 className="text-lg font-bold text-primary">১. ব্যক্তিগত তথ্য ও ডকুমেন্ট সুরক্ষা</h2>
            <p className="text-muted-foreground">
              আবেদনকারীর নাম, মোবাইল, পাসপোর্ট, ছবি ও অভিজ্ঞতার কাগজপত্র শুধুমাত্র বৈধ বিদেশে কর্মসংস্থান (Work Visa) প্রক্রিয়ায় ব্যবহৃত হয়। সম্মতি ছাড়া কোনো তথ্য তৃতীয় পক্ষের সাথে শেয়ার করা হয় না।
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-lg font-bold text-primary">২. সীমিত ও অনুমোদিত প্রবেশাধিকার</h2>
            <p className="text-muted-foreground">
              প্রার্থীদের ডকুমেন্টে শুধুমাত্র অনুমোদিত Admin এবং সংশ্লিষ্ট বরাদ্দকৃত প্রতিনিধির (Role Management) প্রবেশাধিকার থাকে।
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-lg font-bold text-primary">৩. AI সহায়তা ও ভিসা নিশ্চয়তা নীতিমালা</h2>
            <p className="text-muted-foreground">
              AI Chatbot শুধুমাত্র অনুমোদিত Job Circular-এর ভিত্তিতে প্রাথমিক তথ্য ও পরামর্শ দেয়। AI কোনো চাকরি বা ভিসার নিশ্চয়তা দেয় না; চূড়ান্ত যাচাই AZTEC প্রতিনিধি ও সরকারি বিধিবিধান অনুযায়ী সম্পন্ন হয়।
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="text-lg font-bold text-primary">৪. শুধুমাত্র Work Visa (IELTS বা Student Visa নয়)</h2>
            <p className="text-muted-foreground">
              {COMPANY_INFO.name} ({COMPANY_INFO.licenseNo}) কোনো IELTS কোচিং বা Student Visa এজেন্সি নয়। এ সংক্রান্ত কোনো বিভ্রান্তি দেখলে অবিলম্বে আমাদের বনানী অফিসে ({COMPANY_INFO.hotlineDisplay}) জানান।
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
