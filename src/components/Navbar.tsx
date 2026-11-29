"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Globe,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  UserCog,
  X,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";
import { useAztecStore } from "@/context/AztecStoreContext";

const NAV_LINKS = [
  { href: "/jobs", label: "চাকরির সুযোগ" },
  { href: "/countries", label: "দেশভিত্তিক" },
  { href: "/process", label: "বিদেশযাত্রার ধাপ" },
  { href: "/services", label: "আমাদের সেবা" },
  { href: "/training", label: "প্রশিক্ষণ" },
  { href: "/blog", label: "প্রবাসী খবর" },
  { href: "/about", label: "আমাদের সম্পর্কে" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { chatOpen, openAiChat, closeAiChat } = useAztecStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="w-full no-print">
      {/* Tier 1: Institutional Emerald Utility Strip */}
      <div className="bg-primary text-primary-foreground text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-9 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium">
              সরকার অনুমোদিত রিক্রুটিং এজেন্সি · লাইসেন্স {COMPANY_INFO.licenseNo}
            </span>
            <span className="hidden xl:inline text-primary-foreground/50">|</span>
            <span className="hidden xl:inline font-semibold text-accent">
              {COMPANY_INFO.name}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-x-4 text-primary-foreground/95">
            <a
              href={`tel:${COMPANY_INFO.hotlineRaw}`}
              className="inline-flex items-center gap-1.5 hover:text-accent transition-colors font-medium"
            >
              <Phone className="size-3.5" />
              <span>{COMPANY_INFO.hotlineDisplay}</span>
            </a>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-primary-foreground/85">
              <MapPin className="size-3.5" />
              <span>{COMPANY_INFO.officeBn}</span>
            </span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 border border-primary-foreground/30 hover:bg-primary-foreground/10 px-2 py-0.5 rounded-sm text-xs font-medium transition-colors"
            >
              <UserCog className="size-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Tier 2: Sticky Architectural Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex min-h-[4.5rem] items-center justify-between gap-4 py-2">
          {/* Brand Lockup — Sharp Square Icon + Compact AZTEC */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="size-11 bg-secondary text-primary flex items-center justify-center border border-border/70 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Globe className="size-6" />
            </div>
            <div className="leading-tight">
              <div className="text-lg font-extrabold tracking-tight text-foreground">
                {COMPANY_INFO.shortName}
              </div>
              <div className="text-[0.65rem] font-semibold uppercase tracking-wider text-muted-foreground">
                MANPOWER · {COMPANY_INFO.licenseNo}
              </div>
            </div>
          </Link>

          {/* Center Inline Nav (Desktop xl+) */}
          <nav className="hidden xl:flex items-center gap-5" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`py-3 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 ${
                  isActive(item.href)
                    ? "text-primary border-primary"
                    : "text-foreground border-transparent hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => (chatOpen ? closeAiChat() : openAiChat())}
              aria-label="AZTEC AI চাকরি সহায়তা চ্যাট"
              title="AZTEC AI Counselor"
              className={`h-9 w-9 rounded-sm border flex items-center justify-center transition-colors cursor-pointer ${
                chatOpen
                  ? "bg-accent text-accent-foreground border-primary/40"
                  : "bg-background text-foreground border-input hover:bg-secondary hover:text-primary"
              }`}
            >
              <MessageCircle className="size-4" />
            </button>

            <Link
              href="/track"
              className="hidden sm:inline-flex items-center justify-center h-9 px-3 text-xs font-semibold rounded-sm border border-input bg-background hover:bg-secondary text-foreground transition-colors whitespace-nowrap"
            >
              আবেদন ট্র্যাক
            </Link>

            <Link
              href="/apply"
              className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 text-xs font-semibold rounded-sm bg-primary hover:bg-primary/90 text-primary-foreground transition-colors whitespace-nowrap"
            >
              <span>Apply করুন</span>
              <ArrowRight className="size-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Open menu"
              className="xl:hidden h-9 w-9 rounded-sm border border-input bg-background flex items-center justify-center text-foreground cursor-pointer"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer (All 10 Client Menus + Blog + Admin) */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-border bg-background max-h-[80vh] overflow-y-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-3">
              <div className="border border-accent bg-accent/60 px-3.5 py-2.5 text-xs font-semibold text-accent-foreground">
                শুধুমাত্র সরাসরি Work Visa / বিদেশে চাকরি · কোনো IELTS বা Student Visa নয়
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border border border-border">
                {[
                  { href: "/", label: "হোম (Home)" },
                  { href: "/jobs", label: "বিদেশে চাকরির সুযোগ" },
                  { href: "/countries", label: "দেশভিত্তিক চাকরি" },
                  { href: "/apply", label: "অনলাইন চাকরির আবেদন" },
                  { href: "/track", label: "আবেদন ট্র্যাক করুন" },
                  { href: "/services", label: "আমাদের সেবা ও Employer Form" },
                  { href: "/process", label: "বিদেশে যাওয়ার প্রক্রিয়া" },
                  { href: "/training", label: "প্রশিক্ষণ ও দক্ষতা উন্নয়ন" },
                  { href: "/blog", label: "প্রবাসী নিউজ ও ব্লগ" },
                  { href: "/faq", label: "সচরাচর জিজ্ঞাসা (FAQ)" },
                  { href: "/about", label: "আমাদের সম্পর্কে" },
                  { href: "/contact", label: "যোগাযোগ (Banani)" },
                  { href: "/admin", label: "Admin Dashboard & CRM" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive(item.href)
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-foreground hover:bg-secondary"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
