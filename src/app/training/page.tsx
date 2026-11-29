"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { TRAINING_MODULES } from "@/lib/seed-data";
import { useAztecStore } from "@/context/AztecStoreContext";
import PageHeader from "@/components/PageHeader";

export default function TrainingPage() {
  const { addTrainingRegistration } = useAztecStore();
  const [selectedModule, setSelectedModule] = useState(TRAINING_MODULES[0].titleBn);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    addTrainingRegistration({ name: name.trim(), phone: phone.trim(), moduleTitle: selectedModule });
    setDone(true);
    setName("");
    setPhone("");
  };

  return (
    <div>
      <PageHeader
        eyebrow="দক্ষতা উন্নয়ন (কোনো IELTS কোচিং নয়)"
        title="প্রশিক্ষণ ও দক্ষতা উন্নয়ন (Training)"
        description="বিদেশে কাজের প্রস্তুতি, ব্যবহারিক ট্রেড স্কিল, কর্মক্ষেত্রের সাধারণ ভাষা, বিদেশের আইন-কানুন, Workplace Safety এবং কর্মীর অধিকার ও দায়িত্ব।"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid gap-8 lg:grid-cols-12 border border-border bg-card">
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-3">
            <div className="text-sm font-bold text-primary">ব্যবহারিক কর্মমুখী প্রশিক্ষণ</div>
            <h2 className="text-2xl font-bold text-foreground">
              বিদেশে যাওয়ার আগে Trade Test ও কাজের প্রস্তুতি নিন
            </h2>
            <p className="text-sm sm:text-base leading-7 text-muted-foreground">
              আমাদের প্রশিক্ষণ কোনো একাডেমিক IELTS কোর্স নয় — এটি সম্পূর্ণভাবে দক্ষ ও সাধারণ কর্মীদের জন্য বাস্তব Trade Test, আরবি/ইংরেজি/মালয় কাজের ভাষা এবং নিরাপদ কর্মপরিবেশের প্রস্তুতি।
            </p>
          </div>
          <div className="lg:col-span-6 relative min-h-[260px] bg-secondary">
            <Image
              src="/images/training-center.jpg"
              alt="AZTEC Vocational Training Center"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {TRAINING_MODULES.map((mod) => (
            <div key={mod.id} className="bg-card p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-md bg-secondary text-secondary-foreground px-2.5 py-1 font-bold">
                    {mod.tagBn}
                  </span>
                  <span className="text-muted-foreground font-semibold">{mod.durationBn}</span>
                </div>
                <h3 className="text-lg font-bold text-foreground">{mod.titleBn}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{mod.descBn}</p>
                <ul className="space-y-1.5 pt-2 border-t border-border text-xs">
                  {mod.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <CheckCircle2 className="size-3.5 text-primary shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedModule(mod.titleBn);
                  setDone(false);
                  document.getElementById("training-reg")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full h-9 rounded-sm border border-input bg-background hover:bg-primary hover:text-primary-foreground text-xs font-bold transition-colors cursor-pointer"
              >
                রেজিস্ট্রেশন করুন
              </button>
            </div>
          ))}
        </div>

        <div id="training-reg" className="border border-border bg-secondary/60 p-6 sm:p-8 max-w-2xl">
          <h3 className="text-xl font-bold text-foreground mb-4">ট্রেনিং প্রি-রেজিস্ট্রেশন ফর্ম</h3>
          {done ? (
            <div className="border border-primary/40 bg-card p-4 text-sm font-bold text-primary">
              ✓ আপনার ট্রেনিং রেজিস্ট্রেশন জমা হয়েছে। আমাদের কো-অর্ডিনেটর শীঘ্রই কল করবেন।
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <select
                value={selectedModule}
                onChange={(e) => setSelectedModule(e.target.value)}
                className="w-full h-11 px-3 rounded-sm border border-input bg-background text-sm font-medium"
              >
                {TRAINING_MODULES.map((m) => (
                  <option key={m.id} value={m.titleBn}>
                    {m.titleBn}
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="আপনার পুরো নাম"
                className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="মোবাইল / WhatsApp নম্বর"
                className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
              />
              <button
                type="submit"
                className="h-11 px-6 rounded-sm bg-primary text-primary-foreground text-sm font-bold cursor-pointer"
              >
                নিবন্ধন নিশ্চিত করুন
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
