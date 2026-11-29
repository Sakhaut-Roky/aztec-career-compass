"use client";

import React, { useState } from "react";
import { MessageCircle, Plus, Search } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/seed-data";
import { useAztecStore } from "@/context/AztecStoreContext";
import PageHeader from "@/components/PageHeader";

export default function FaqPage() {
  const { openAiChat } = useAztecStore();
  const [search, setSearch] = useState("");

  const filtered = FAQ_ITEMS.filter((item) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return `${item.q} ${item.a} ${item.category}`.toLowerCase().includes(q);
  });

  return (
    <div>
      <PageHeader
        eyebrow="সচরাচর জিজ্ঞাসা (FAQ)"
        title="সাধারণ প্রশ্ন ও স্পষ্ট উত্তর"
        description="Work Visa, পাসপোর্ট, খরচ, সরকারি লাইসেন্স RL-2145, আবেদন ট্র্যাকিং এবং AI সহায়তা সম্পর্কে বিস্তারিত জানুন।"
        rightSlot={
          <div className="relative w-full sm:w-72">
            <Search className="size-4 text-muted-foreground absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="প্রশ্ন খুঁজুন..."
              className="w-full h-10 pl-9 pr-3 rounded-sm border border-input bg-background text-sm focus:outline-none focus:border-primary"
            />
          </div>
        }
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
        {/* Exact Reference Native <details> Rotating Plus Accordion */}
        <div className="divide-y divide-border border-y border-border">
          {filtered.map((item, idx) => (
            <details key={item.q} open={idx === 0} className="group py-5">
              <summary className="flex items-start justify-between gap-4 cursor-pointer list-none">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-primary">{item.category}</div>
                  <div className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {item.q}
                  </div>
                </div>
                <Plus className="size-5 text-primary shrink-0 mt-1 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm sm:text-base leading-7 text-muted-foreground pr-6">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <div className="border border-border bg-secondary/60 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-foreground">আপনার প্রশ্নটি এখানে নেই?</h2>
            <p className="text-sm text-muted-foreground">
              সরাসরি বাংলায় আমাদের AI চাকরি সহায়তায় প্রশ্ন করুন।
            </p>
          </div>
          <button
            type="button"
            onClick={() => openAiChat()}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-sm bg-primary text-primary-foreground text-sm font-bold cursor-pointer shrink-0"
          >
            <MessageCircle className="size-4 text-accent" />
            <span>AI-কে জিজ্ঞেস করুন</span>
          </button>
        </div>
      </div>
    </div>
  );
}
