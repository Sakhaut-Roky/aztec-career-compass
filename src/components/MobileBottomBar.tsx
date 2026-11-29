"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, FileSearch, Home, MessageCircle, Send } from "lucide-react";
import { useAztecStore } from "@/context/AztecStoreContext";

export default function MobileBottomBar() {
  const pathname = usePathname();
  const { openAiChat } = useAztecStore();

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur border-t border-border no-print"
    >
      <div className="grid grid-cols-5 h-15">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
            pathname === "/" ? "text-primary bg-secondary/70" : "text-muted-foreground"
          }`}
        >
          <Home className="size-4" />
          <span>হোম</span>
        </Link>
        <Link
          href="/jobs"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
            pathname.startsWith("/jobs") ? "text-primary bg-secondary/70" : "text-muted-foreground"
          }`}
        >
          <Briefcase className="size-4" />
          <span>চাকরি</span>
        </Link>
        <button
          type="button"
          onClick={() => openAiChat()}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold bg-primary text-primary-foreground cursor-pointer"
        >
          <MessageCircle className="size-4 text-accent" />
          <span>AI সহায়তা</span>
        </button>
        <Link
          href="/track"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
            pathname.startsWith("/track") ? "text-primary bg-secondary/70" : "text-muted-foreground"
          }`}
        >
          <FileSearch className="size-4" />
          <span>ট্র্যাক</span>
        </Link>
        <Link
          href="/apply"
          className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
            pathname.startsWith("/apply") ? "text-primary bg-secondary/70" : "text-muted-foreground"
          }`}
        >
          <Send className="size-4" />
          <span>Apply</span>
        </Link>
      </div>
    </nav>
  );
}
