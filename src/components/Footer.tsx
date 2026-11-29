import React from "react";
import Link from "next/link";
import { ArrowRight, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="mt-16 bg-foreground text-background pb-16 md:pb-0 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 py-12 md:grid-cols-[1.35fr_0.85fr_1fr]">
          {/* Column 1: Inverted AZTEC Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="size-11 bg-background/10 text-background flex items-center justify-center border border-background/20">
                <Globe className="size-6" />
              </div>
              <div className="leading-tight">
                <div className="text-lg font-extrabold tracking-tight text-background">
                  {COMPANY_INFO.shortName}
                </div>
                <div className="text-[0.65rem] font-semibold uppercase tracking-wider text-background/70">
                  MANPOWER · {COMPANY_INFO.licenseNo}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-sm font-bold text-background">{COMPANY_INFO.name}</p>
              <p className="text-sm text-background/80 leading-7">
                {COMPANY_INFO.taglineBn} শুধুমাত্র সরকার অনুমোদিত সরাসরি Work Visa / বিদেশে চাকরির নিয়োগ — কোনো IELTS বা Student Visa নয়।
              </p>
              <p className="text-xs text-background/65">{COMPANY_INFO.taglineEn}</p>
            </div>

            <div className="inline-block border border-background/25 bg-background/5 px-3 py-1.5 text-xs font-semibold text-background/90">
              Government Approved · Recruiting Licence {COMPANY_INFO.licenseNo}
            </div>
          </div>

          {/* Column 2: Useful Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
              দরকারি লিংক
            </h3>
            <ul className="space-y-2.5 text-sm text-background/80">
              <li><Link href="/jobs" className="hover:text-accent transition-colors">বিদেশে চাকরির সুযোগ</Link></li>
              <li><Link href="/countries" className="hover:text-accent transition-colors">দেশভিত্তিক চাকরি</Link></li>
              <li><Link href="/apply" className="hover:text-accent transition-colors">অনলাইন চাকরির আবেদন</Link></li>
              <li><Link href="/track" className="hover:text-accent transition-colors">আবেদন ট্র্যাক করুন</Link></li>
              <li><Link href="/blog" className="hover:text-accent transition-colors">প্রবাসী নিউজ ও ব্লগ</Link></li>
              <li><Link href="/services#employer-form" className="hover:text-accent transition-colors">Foreign Employer Request</Link></li>
              <li><Link href="/faq" className="hover:text-accent transition-colors">সচরাচর জিজ্ঞাসা (FAQ)</Link></li>
              <li><Link href="/privacy" className="hover:text-accent transition-colors">Privacy Policy ও শর্তাবলী</Link></li>
              <li><Link href="/admin" className="hover:text-accent transition-colors font-semibold text-accent">Admin Dashboard →</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
              যোগাযোগ
            </h3>
            <ul className="space-y-3 text-sm text-background/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="size-4 text-accent shrink-0 mt-1" />
                <span>{COMPANY_INFO.officeFullBn}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 text-accent shrink-0" />
                <a href={`tel:${COMPANY_INFO.hotlineRaw}`} className="hover:text-accent">
                  {COMPANY_INFO.hotlineDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 text-accent shrink-0" />
                <span>{COMPANY_INFO.email} · {COMPANY_INFO.website}</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-sm border border-background/40 hover:bg-background/10 text-xs font-semibold text-background transition-colors"
              >
                <span>যোগাযোগের ফর্ম</span>
                <ArrowRight className="size-3.5" />
              </Link>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  "আসসালামু আলাইকুম, আমি AZTEC-এর মাধ্যমে বিদেশে Work Visa চাকরি সম্পর্কে জানতে চাই।"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-sm bg-primary hover:bg-primary/90 text-xs font-semibold text-primary-foreground transition-colors"
              >
                <MessageCircle className="size-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>

            <p className="text-xs text-background/60 leading-relaxed pt-1">
              সতর্কতা: কোনো চাকরি বা ভিসার মিথ্যা নিশ্চয়তা দেওয়া হয় না। সব লেনদেন ও যাচাই সরাসরি বনানী অফিসের মাধ্যমে সম্পন্ন করুন।
            </p>
          </div>
        </div>

        {/* Clean Institutional Bottom Bar — Zero Third-Party Company Promotion */}
        <div className="border-t border-background/15 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-background/70">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} · লাইসেন্স {COMPANY_INFO.licenseNo}। সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p>সরকারি বিধিবিধান ও BMET নীতিমালা অনুযায়ী পরিচালিত।</p>
        </div>
      </div>
    </footer>
  );
}
