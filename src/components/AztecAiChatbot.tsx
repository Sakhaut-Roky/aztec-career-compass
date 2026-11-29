"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { useAztecStore } from "@/context/AztecStoreContext";
import { COMPANY_INFO } from "@/lib/constants";
import type { AiChatMessage } from "@/types/aztec";
import type { CounselingState } from "@/lib/ai-counselor-engine";

const INITIAL_WELCOME: AiChatMessage = {
  id: "welcome-1",
  role: "assistant",
  timestamp: "এখন",
  content:
    "আসসালামু আলাইকুম! আমি **AZTEC AI চাকরি সহায়তা** (লাইসেন্স RL-2145)।\n\nআমরা শুধুমাত্র **সরাসরি Work Visa (বিদেশে চাকরি)** নিয়ে কাজ করি — কোনো IELTS বা Student Visa নয়।\n\nআপনি **কোন দেশে চাকরি** করতে আগ্রহী?",
  quickReplies: [
    "🇸🇦 সৌদি আরব",
    "🇦🇪 দুবাই (UAE)",
    "🇶🇦 কাতার",
    "🇲🇾 মালয়েশিয়া",
    "🇷🇴 রোমানিয়া (ইউরোপ)",
    "ফ্রি থাকা-খাওয়া Job",
  ],
};

function renderFormattedText(text: string) {
  return text.split("\n").map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={i} className={line.trim() === "" ? "h-1.5" : "leading-relaxed"}>
        {parts.map((part, idx) =>
          part.startsWith("**") && part.endsWith("**") ? (
            <strong key={idx} className="font-bold">
              {part.slice(2, -2)}
            </strong>
          ) : (
            <span key={idx}>{part}</span>
          )
        )}
      </p>
    );
  });
}

export default function AztecAiChatbot() {
  const pathname = usePathname();
  const {
    jobs,
    chatOpen,
    chatSeedPrompt,
    openAiChat,
    closeAiChat,
    clearChatSeedPrompt,
    addAiLead,
  } = useAztecStore();

  const isAdminRoute = pathname.startsWith("/admin");

  const [messages, setMessages] = useState<AiChatMessage[]>([INITIAL_WELCOME]);
  const [counselingState, setCounselingState] = useState<CounselingState>({ stage: "country" });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [showHandoverForm, setShowHandoverForm] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadConsent, setLeadConsent] = useState(true);
  const [handoverDone, setHandoverDone] = useState<string | null>(null);
  const [lastMatchedJobIds, setLastMatchedJobIds] = useState<string[]>([]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, showHandoverForm, handoverDone]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: AiChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai-counselor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          state: counselingState,
          jobs,
          history: messages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();

      if (data.nextState) setCounselingState(data.nextState);
      if (Array.isArray(data.matchedJobIds) && data.matchedJobIds.length > 0) {
        setLastMatchedJobIds(data.matchedJobIds);
      }
      if (data.offerHandover && data.nextState?.stage === "handover") {
        setShowHandoverForm(true);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.text || "দুঃখিত, আবার চেষ্টা করুন।",
          quickReplies: data.quickReplies || [],
          matchedJobIds: data.matchedJobIds || [],
          offerHandover: Boolean(data.offerHandover),
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: "সংযোগে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
          timestamp: "এখন",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (chatOpen && chatSeedPrompt) {
      const prompt = chatSeedPrompt;
      clearChatSeedPrompt();
      void sendMessage(prompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatOpen, chatSeedPrompt]);

  const handleRestart = () => {
    setMessages([INITIAL_WELCOME]);
    setCounselingState({ stage: "country" });
    setShowHandoverForm(false);
    setHandoverDone(null);
    setLastMatchedJobIds([]);
  };

  const handleHandoverSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim() || !leadConsent) return;

    const saved = addAiLead({
      candidateName: leadName.trim(),
      phone: leadPhone.trim(),
      whatsapp: leadPhone.trim(),
      targetCountry: counselingState.countryLabel || "সৌদি আরব / অন্যান্য",
      targetRole: counselingState.roleLabel || "Work Visa Job",
      age: counselingState.age,
      hasPassport: counselingState.hasPassport,
      hasLicenseOrExp: counselingState.hasLicenseOrExp,
      matchedJobIds: lastMatchedJobIds,
      summaryBn: `প্রার্থী: ${leadName} | দেশ: ${counselingState.countryLabel || "-"} | কাজ: ${counselingState.roleLabel || "-"} | বয়স: ${counselingState.age || "-"} | পাসপোর্ট: ${counselingState.hasPassport || "-"}`,
      channel: "Website AI Chat",
      transcript: messages.map((m) => ({ role: m.role, text: m.content })),
    });

    setHandoverDone(saved.id);
    setShowHandoverForm(false);
    setMessages((prev) => [
      ...prev,
      {
        id: `ho-${Date.now()}`,
        role: "assistant",
        content: `ধন্যবাদ **${leadName}**! আপনার তথ্য AZTEC প্রতিনিধির কাছে পাঠানো হয়েছে (Lead ID: **${saved.id}**)। দ্রুত **${leadPhone}** নম্বরে যোগাযোগ করা হবে।`,
        timestamp: "এখন",
      },
    ]);
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `আসসালামু আলাইকুম AZTEC! AI চ্যাট থেকে যোগাযোগ করছি:\nদেশ: ${counselingState.countryLabel || "-"}\nকাজ: ${counselingState.roleLabel || "-"}\nবয়স: ${counselingState.age || "-"}\nপাসপোর্ট: ${counselingState.hasPassport || "-"}`
  )}`;

  if (!chatOpen) {
    if (isAdminRoute) return null;
    return (
      <button
        type="button"
        onClick={() => openAiChat()}
        aria-label="AZTEC AI Counselor খুলুন"
        className="hidden md:flex fixed bottom-5 right-5 z-50 items-center gap-3 pl-3.5 pr-5 py-3 rounded-sm bg-primary hover:bg-primary/95 text-primary-foreground border border-accent/60 shadow-xl transition-all hover:-translate-y-0.5 cursor-pointer no-print"
      >
        <span className="relative flex size-9 items-center justify-center rounded-sm bg-accent text-accent-foreground shrink-0">
          <Bot className="size-5" />
          <span className="absolute -top-1 -right-1 flex size-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full size-2.5 bg-emerald-500 border border-primary" />
          </span>
        </span>
        <span className="text-left leading-tight">
          <span className="text-sm font-bold flex items-center gap-1.5">
            <span>AZTEC AI Counselor</span>
            <Sparkles className="size-3.5 text-accent" />
          </span>
          <span className="block text-[11px] text-primary-foreground/85 mt-0.5">
            বাংলায় ফ্রি চাকরি পরামর্শ নিন
          </span>
        </span>
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="AZTEC চাকরি সহায়তা AI চ্যাট"
      className="fixed bottom-16 md:bottom-6 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[25rem] max-h-[min(75vh,40rem)] flex flex-col border border-border bg-background shadow-xl no-print"
    >
      {/* Sharp Institutional Emerald Header */}
      <div className="bg-primary px-4 py-3 text-primary-foreground flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="size-9 rounded-full bg-primary-foreground/15 flex items-center justify-center shrink-0">
            <Sparkles className="size-4 text-accent" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold">চাকরি সহায়তা (AI Counselor)</div>
            <div className="text-[11px] text-primary-foreground/80">
              Work Visa পরামর্শ · বাংলায় ২৪/৭
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleRestart}
            title="নতুন করে শুরু করুন"
            className="h-8 w-8 rounded-sm hover:bg-primary-foreground/15 inline-flex items-center justify-center cursor-pointer"
          >
            <RotateCcw className="size-4" />
          </button>
          <button
            type="button"
            onClick={closeAiChat}
            aria-label="Close chat"
            className="h-8 w-8 rounded-sm hover:bg-primary-foreground/15 inline-flex items-center justify-center cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>

      {/* Omnichannel Bar */}
      <div className="border-b border-border bg-secondary/70 px-3.5 py-2 flex items-center justify-between text-xs shrink-0">
        <span className="font-semibold text-secondary-foreground">সরাসরি চ্যাট:</span>
        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-primary text-primary-foreground font-semibold"
          >
            <MessageCircle className="size-3" />
            <span>WhatsApp</span>
          </a>
          <a
            href={COMPANY_INFO.messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border border-input bg-background text-foreground font-semibold"
          >
            <ExternalLink className="size-3" />
            <span>Messenger</span>
          </a>
        </div>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
        {messages.map((msg) => {
          const matchedJobs = (msg.matchedJobIds || [])
            .map((id) => jobs.find((j) => j.id === id))
            .filter(Boolean);

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[90%] rounded-md px-3 py-2 text-sm ${
                  msg.role === "user"
                    ? "ml-auto bg-primary text-primary-foreground"
                    : "border border-border bg-secondary text-foreground"
                }`}
              >
                {msg.role === "assistant" ? renderFormattedText(msg.content) : msg.content}
              </div>

              {matchedJobs.length > 0 && (
                <div className="w-full max-w-[92%] mt-2 space-y-2">
                  {matchedJobs.map(
                    (job) =>
                      job && (
                        <div key={job.id} className="border border-border bg-card p-3 space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-primary">
                              {job.countryFlag} {job.id}
                            </span>
                            <span className="rounded-md bg-secondary px-2 py-0.5 font-semibold text-secondary-foreground">
                              No IELTS
                            </span>
                          </div>
                          <div className="text-xs font-bold text-foreground">{job.titleBn}</div>
                          <div className="text-xs font-semibold text-primary">
                            {job.salaryForeign} ({job.salaryBdtApprox})
                          </div>
                          <div className="flex gap-2 pt-1">
                            <Link
                              href={`/apply?job=${job.id}`}
                              onClick={closeAiChat}
                              className="flex-1 text-center py-1.5 rounded-sm bg-primary text-primary-foreground text-xs font-bold"
                            >
                              Apply করুন
                            </Link>
                            <Link
                              href={`/jobs/${job.id}`}
                              onClick={closeAiChat}
                              className="px-3 py-1.5 rounded-sm border border-input bg-background text-xs font-semibold"
                            >
                              বিস্তারিত
                            </Link>
                          </div>
                        </div>
                      )
                  )}
                </div>
              )}

              {msg.role === "assistant" && msg.quickReplies && msg.quickReplies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {msg.quickReplies.map((qr) => (
                    <button
                      key={qr}
                      type="button"
                      onClick={() => {
                        if (qr.includes("প্রতিনিধির সাথে")) {
                          setShowHandoverForm(true);
                        } else {
                          void sendMessage(qr);
                        }
                      }}
                      className="rounded-sm border border-input bg-background hover:bg-secondary px-2.5 py-1.5 text-xs font-semibold text-foreground transition-colors cursor-pointer"
                    >
                      {qr}
                    </button>
                  ))}
                </div>
              )}

              {msg.role === "assistant" && msg.offerHandover && !showHandoverForm && !handoverDone && (
                <button
                  type="button"
                  onClick={() => setShowHandoverForm(true)}
                  className="mt-2 inline-flex items-center gap-1.5 px-3 py-2 rounded-sm bg-accent text-accent-foreground border border-primary/25 text-xs font-bold cursor-pointer"
                >
                  <UserCheck className="size-3.5" />
                  <span>AZTEC প্রতিনিধির কাছে পাঠান (Human Handover)</span>
                </button>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="inline-block border border-border bg-secondary px-3 py-2 rounded-md text-xs text-muted-foreground">
            তথ্য যাচাই করা হচ্ছে...
          </div>
        )}

        {showHandoverForm && (
          <form
            onSubmit={handleHandoverSubmit}
            className="border border-primary/40 bg-card p-3.5 space-y-2.5"
          >
            <div className="flex items-center justify-between text-xs font-bold text-primary">
              <span>AZTEC প্রতিনিধির সাথে সংযোগ</span>
              <button
                type="button"
                onClick={() => setShowHandoverForm(false)}
                className="text-muted-foreground hover:text-foreground cursor-pointer"
              >
                বাদ দিন
              </button>
            </div>
            <input
              type="text"
              required
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              placeholder="আপনার পুরো নাম"
              className="w-full h-9 px-3 rounded-sm border border-input bg-background text-xs focus:outline-none focus:border-primary"
            />
            <input
              type="tel"
              required
              value={leadPhone}
              onChange={(e) => setLeadPhone(e.target.value)}
              placeholder="মোবাইল / WhatsApp (01XXXXXXXXX)"
              className="w-full h-9 px-3 rounded-sm border border-input bg-background text-xs focus:outline-none focus:border-primary"
            />
            <label className="flex items-start gap-2 text-[11px] text-muted-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={leadConsent}
                onChange={(e) => setLeadConsent(e.target.checked)}
                required
                className="mt-0.5 accent-primary"
              />
              <span>আমার সম্মতিতে তথ্য ও চ্যাট সারাংশ AZTEC প্রতিনিধির কাছে পাঠাতে অনুমতি দিচ্ছি।</span>
            </label>
            <button
              type="submit"
              className="w-full h-9 rounded-sm bg-primary text-primary-foreground text-xs font-bold cursor-pointer"
            >
              প্রতিনিধির কাছে পাঠান
            </button>
          </form>
        )}

        {handoverDone && (
          <div className="border border-primary/30 bg-secondary p-3 space-y-2 text-xs">
            <div className="font-bold text-primary flex items-center gap-1.5">
              <CheckCircle2 className="size-4" />
              <span>CRM-এ যুক্ত হয়েছে ({handoverDone})</span>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 h-8 rounded-sm bg-primary text-primary-foreground font-semibold"
            >
              <MessageCircle className="size-3.5" />
              <span>WhatsApp-এ সরাসরি পাঠান</span>
            </a>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input Footer + Ethical Disclaimer */}
      <div className="border-t border-border p-3 space-y-2 bg-background shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="দেশ বা কাজের নাম লিখুন... (যেমন: সৌদি আরব)"
            className="flex-1 h-9 px-3 rounded-sm border border-input bg-background text-sm focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="h-9 w-9 rounded-sm bg-primary hover:bg-primary/90 disabled:opacity-40 text-primary-foreground inline-flex items-center justify-center cursor-pointer shrink-0"
          >
            <Send className="size-4" />
          </button>
        </form>
        <p className="text-[11px] text-muted-foreground leading-snug">
          বিঃদ্রঃ AI কোনো চাকরি বা ভিসার নিশ্চয়তা দেয় না; চূড়ান্ত যাচাই AZTEC ({COMPANY_INFO.licenseNo}) প্রতিনিধি করবেন।
        </p>
      </div>
    </div>
  );
}
