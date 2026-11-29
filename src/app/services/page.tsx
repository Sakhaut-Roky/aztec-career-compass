"use client";

import React, { useState } from "react";
import { Award, Briefcase, CheckCircle2, Globe2, ShieldCheck, Stethoscope, Users } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";
import { useAztecStore } from "@/context/AztecStoreContext";
import PageHeader from "@/components/PageHeader";

const SERVICES = [
  {
    icon: Briefcase,
    title: "সরাসরি Work Visa কর্মী নিয়োগ",
    desc: "সৌদি আরব, UAE, কাতার, মালয়েশিয়া, সিঙ্গাপুর ও ইউরোপের বৈধ কোম্পানিতে দক্ষ ও অদক্ষ কর্মী প্রেরণ।",
  },
  {
    icon: Award,
    title: "ডেলিগেট ইন্টারভিউ ও Trade Test",
    desc: "ঢাকায় অনুমোদিত সেন্টারে ব্যবহারিক দক্ষতা যাচাই এবং সরাসরি বা অনলাইন ইন্টারভিউ সমন্বয়।",
  },
  {
    icon: ShieldCheck,
    title: "ভিসা স্ট্যাম্পিং ও BMET ক্লিয়ারেন্স",
    desc: "দূতাবাস প্রসেসিং, পুলিশ ক্লিয়ারেন্স, ফিঙ্গারপ্রিন্ট ও সরকারি BMET স্মার্ট কার্ড সম্পন্ন।",
  },
  {
    icon: Stethoscope,
    title: "মেডিকেল ও ডকুমেন্টেশন সাপোর্ট",
    desc: "GAMCA / FOMEMA অনুমোদিত মেডিকেল চেকআপ এবং চুক্তিপত্র যাচাই সহায়তা।",
  },
  {
    icon: Users,
    title: "প্রি-ডিপারচার ট্রেনিং ও ওরিয়েন্টেশন",
    desc: "বিদেশের আইন, কর্মক্ষেত্রের নিরাপত্তা ও কাজের ভাষা প্রশিক্ষণ।",
  },
  {
    icon: Globe2,
    title: "Foreign Company Manpower Supply",
    desc: "বিদেশি কোম্পানির চাহিদাপত্র অনুযায়ী যাচাইকৃত দক্ষ জনশক্তি দ্রুত সরবরাহ।",
  },
];

export default function ServicesPage() {
  const { addEmployerRequest } = useAztecStore();
  const [companyName, setCompanyName] = useState("");
  const [country, setCountry] = useState("Saudi Arabia");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [phoneOrWhatsapp, setPhoneOrWhatsapp] = useState("");
  const [requiredTrades, setRequiredTrades] = useState("");
  const [workerCount, setWorkerCount] = useState("25");
  const [salaryOffer, setSalaryOffer] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !contactPerson.trim() || !email.trim()) return;
    const saved = addEmployerRequest({
      companyName: companyName.trim(),
      country,
      contactPerson: contactPerson.trim(),
      email: email.trim(),
      phoneOrWhatsapp: phoneOrWhatsapp.trim(),
      requiredTrades: requiredTrades.trim(),
      workerCount: Number(workerCount) || 10,
      salaryOffer: salaryOffer.trim(),
      notes: notes.trim(),
    });
    setSubmittedId(saved.id);
    setCompanyName("");
    setContactPerson("");
    setEmail("");
    setPhoneOrWhatsapp("");
    setRequiredTrades("");
    setSalaryOffer("");
    setNotes("");
  };

  return (
    <div>
      <PageHeader
        eyebrow={`আমাদের সেবা · ${COMPANY_INFO.licenseNo}`}
        title="আমাদের সেবা ও বিদেশি নিয়োগকর্তা পোর্টাল"
        description="চাকরিপ্রার্থী এবং বিদেশি নিয়োগকারী প্রতিষ্ঠান — উভয়ের জন্য স্বচ্ছ, নিরাপদ ও সরকার অনুমোদিত ম্যানপাওয়ার রিক্রুটমেন্ট সেবা।"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="bg-card p-6 space-y-3">
                <div className="size-11 bg-secondary text-primary flex items-center justify-center">
                  <Icon className="size-5" />
                </div>
                <h2 className="text-lg font-bold text-foreground">{s.title}</h2>
                <p className="text-sm leading-7 text-muted-foreground">{s.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Employer Manpower Request Form */}
        <section id="employer-form" className="border border-border bg-card p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <div className="text-sm font-bold text-primary">Foreign Employer Manpower Demand</div>
            <h2 className="text-2xl font-bold text-foreground">
              বিদেশি কোম্পানির জন্য কর্মী চাহিদা ফর্ম (Manpower Request Form)
            </h2>
            <p className="text-sm text-muted-foreground">
              Submit your manpower requirement from Bangladesh via {COMPANY_INFO.name} ({COMPANY_INFO.licenseNo}).
            </p>
          </div>

          {submittedId ? (
            <div className="border border-primary/40 bg-secondary p-5 text-sm font-bold text-primary flex items-center gap-2">
              <CheckCircle2 className="size-5 shrink-0" />
              <span>Manpower Request Submitted! Reference ID: {submittedId}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-xs font-bold mb-1">Company Name *</label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Destination Country *</label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full h-11 px-3 rounded-sm border border-input bg-background text-sm font-medium"
                >
                  <option value="Saudi Arabia">Saudi Arabia</option>
                  <option value="UAE">UAE</option>
                  <option value="Qatar">Qatar</option>
                  <option value="Kuwait">Kuwait</option>
                  <option value="Oman">Oman</option>
                  <option value="Malaysia">Malaysia</option>
                  <option value="Singapore">Singapore</option>
                  <option value="Romania / Europe">Romania / Europe</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Contact Person *</label>
                <input
                  type="text"
                  required
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Official Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Phone / WhatsApp *</label>
                <input
                  type="text"
                  required
                  value={phoneOrWhatsapp}
                  onChange={(e) => setPhoneOrWhatsapp(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Total Workers Needed *</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={workerCount}
                  onChange={(e) => setWorkerCount(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Required Trades *</label>
                <input
                  type="text"
                  required
                  value={requiredTrades}
                  onChange={(e) => setRequiredTrades(e.target.value)}
                  placeholder="Drivers, Welders, Helpers..."
                  className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Salary & Benefits</label>
                <input
                  type="text"
                  value={salaryOffer}
                  onChange={(e) => setSalaryOffer(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold mb-1">Notes</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3.5 rounded-sm border border-input bg-background text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="h-11 px-6 rounded-sm bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold cursor-pointer"
                >
                  Submit Manpower Demand
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
