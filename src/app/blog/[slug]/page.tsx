"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { ArrowLeft, MessageCircle, Share2 } from "lucide-react";
import { useAztecStore } from "@/context/AztecStoreContext";
import PageHeader from "@/components/PageHeader";

export default function BlogDetailPage() {
  const params = useParams<{ slug: string }>();
  const { blogPosts, jobs, openAiChat } = useAztecStore();

  const post = blogPosts.find((p) => p.slug === params?.slug);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">খবরটি পাওয়া যায়নি</h1>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 h-10 px-5 rounded-sm bg-primary text-primary-foreground text-sm font-bold"
        >
          <ArrowLeft className="size-4" />
          <span>প্রবাসী খবরে ফিরুন</span>
        </Link>
      </div>
    );
  }

  const relatedJobs = jobs
    .filter(
      (j) =>
        j.status === "active" &&
        (post.relatedCountrySlug ? j.countrySlug === post.relatedCountrySlug : true)
    )
    .slice(0, 2);

  return (
    <div>
      <PageHeader
        eyebrow={`${post.categoryBn} · ${post.publishedAt} · ${post.readTimeBn}`}
        title={post.titleBn}
        description={post.excerptBn}
        rightSlot={
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-sm border border-input bg-background text-xs font-bold"
          >
            <ArrowLeft className="size-3.5" />
            <span>সব খবর</span>
          </Link>
        }
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="relative aspect-[16/9] border border-border overflow-hidden bg-secondary">
          <Image src={post.coverImage} alt={post.titleBn} fill className="object-cover" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-y border-border py-3 text-xs text-muted-foreground">
          <span>
            লেখক: <strong className="text-foreground">{post.authorBn}</strong>
          </span>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(post.titleBn)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-sm border border-input bg-card hover:bg-secondary text-foreground font-semibold"
          >
            <Share2 className="size-3.5 text-primary" />
            <span>WhatsApp শেয়ার</span>
          </a>
        </div>

        <div className="space-y-6">
          {post.contentParagraphs.map((sec, idx) => (
            <div key={idx} className="space-y-3">
              {sec.heading && (
                <h2 className="text-xl font-bold text-primary">{sec.heading}</h2>
              )}
              <p className="text-base leading-8 text-foreground">{sec.body}</p>
              {sec.bullets && (
                <ul className="space-y-2 border-l-2 border-primary pl-5">
                  {sec.bullets.map((b) => (
                    <li key={b} className="text-sm leading-7 text-foreground">
                      • {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Related Circulars */}
        <div className="border border-border bg-secondary/60 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-bold text-foreground">সংশ্লিষ্ট অনুমোদিত চাকরির বিজ্ঞপ্তি</h3>
            <button
              type="button"
              onClick={() => openAiChat(`${post.titleBn} সম্পর্কে বিস্তারিত জানতে চাই`)}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-sm bg-primary text-primary-foreground text-xs font-bold cursor-pointer"
            >
              <MessageCircle className="size-3.5" />
              <span>AI-কে জিজ্ঞেস করুন</span>
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {relatedJobs.map((job) => (
              <Link
                key={job.id}
                href={`/jobs/${job.id}`}
                className="border border-border bg-card hover:border-primary/50 p-4 block transition-colors"
              >
                <div className="text-xs font-bold text-primary">
                  {job.countryFlag} {job.countryBn} · {job.id}
                </div>
                <div className="text-sm font-bold text-foreground mt-1">{job.titleBn}</div>
                <div className="text-xs font-semibold text-muted-foreground mt-1">
                  {job.salaryForeign} ({job.salaryBdtApprox})
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
