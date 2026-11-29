"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search } from "lucide-react";
import { useAztecStore } from "@/context/AztecStoreContext";
import PageHeader from "@/components/PageHeader";

const CATEGORIES = [
  "সব খবর",
  "মধ্যপ্রাচ্য নিউজ",
  "ভিসা ও ইমিগ্রেশন",
  "ইউরোপ ও এশিয়া",
  "প্রতারণা সতর্কতা",
  "সফল প্রবাসীর গল্প",
];

export default function BlogPage() {
  const { blogPosts } = useAztecStore();
  const [cat, setCat] = useState("সব খবর");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return blogPosts.filter((p) => {
      if (cat !== "সব খবর" && p.categoryBn !== cat) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (!`${p.titleBn} ${p.excerptBn} ${p.tags.join(" ")}`.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [blogPosts, cat, search]);

  return (
    <div>
      <PageHeader
        eyebrow="প্রবাসী নিউজ ও ব্লগ"
        title="জানুন, বুঝুন, তারপর সিদ্ধান্ত নিন"
        description="বিদেশের শ্রমবাজার, নতুন Work Visa আপডেট, প্রতারণা সতর্কতা এবং সফল প্রবাসীদের বাস্তব অভিজ্ঞতা।"
        rightSlot={
          <div className="relative w-full sm:w-72">
            <Search className="size-4 text-muted-foreground absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="খবর খুঁজুন..."
              className="w-full h-10 pl-9 pr-3 rounded-sm border border-input bg-background text-sm focus:outline-none focus:border-primary"
            />
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`h-9 px-4 rounded-sm border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                cat === c
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground border-border hover:bg-secondary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col border border-border bg-card hover:border-primary/50 transition-colors"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-secondary">
                <Image
                  src={post.coverImage}
                  alt={post.titleBn}
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-xs font-semibold">
                    <span className="text-primary">{post.categoryBn}</span>
                    <span className="text-muted-foreground">
                      {" "}· {post.publishedAt} · {post.readTimeBn}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold leading-7 text-foreground group-hover:text-primary transition-colors">
                    {post.titleBn}
                  </h2>
                  <p className="text-sm leading-6 text-muted-foreground line-clamp-2">
                    {post.excerptBn}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-primary">
                  <span>পড়ুন</span>
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
