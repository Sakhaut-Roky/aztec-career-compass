"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { COMPANY_INFO } from "@/lib/constants";
import { useAztecStore } from "@/context/AztecStoreContext";
import PageHeader from "@/components/PageHeader";

export default function ContactPage() {
  const { addContactInquiry } = useAztecStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("বিদেশে Work Visa চাকরি সংক্রান্ত");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    addContactInquiry({
      name: name.trim(),
      phone: phone.trim(),
      subject,
      message: message.trim(),
    });
    setSent(true);
    setName("");
    setPhone("");
    setMessage("");
  };

  return (
    <div>
      <PageHeader
        eyebrow={`যোগাযোগ · ${COMPANY_INFO.licenseNo}`}
        title="আমাদের বনানী অফিসে যোগাযোগ করুন"
        description="বিদেশে বৈধ Work Visa চাকরির যেকোনো তথ্য, কাগজপত্র যাচাই অথবা সরাসরি সাক্ষাতের জন্য যোগাযোগ করুন।"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="border border-border bg-card p-6 space-y-5">
              <h2 className="text-lg font-bold text-foreground">{COMPANY_INFO.name}</h2>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="size-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">প্রধান কার্যালয়</div>
                    <div className="text-muted-foreground">{COMPANY_INFO.officeFullBn}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="size-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">হটলাইন ও WhatsApp</div>
                    <a href={`tel:${COMPANY_INFO.hotlineRaw}`} className="font-bold text-primary">
                      {COMPANY_INFO.hotlineDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="size-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">ইমেইল ও ওয়েবসাইট</div>
                    <div className="text-muted-foreground">
                      {COMPANY_INFO.email} · {COMPANY_INFO.website}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="size-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">অফিস সময়</div>
                    <div className="text-muted-foreground">{COMPANY_INFO.workingHoursBn}</div>
                  </div>
                </li>
              </ul>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                  "আসসালামু আলাইকুম AZTEC! আমি সরাসরি কথা বলতে চাই।"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-sm bg-primary text-primary-foreground text-sm font-bold"
              >
                <MessageCircle className="size-4" />
                <span>WhatsApp-এ মেসেজ করুন</span>
              </a>
            </div>

            <div className="border border-border bg-secondary/60 p-5 text-xs text-secondary-foreground leading-6">
              <strong>অফিস ভিজিট নোট:</strong> {COMPANY_INFO.officeBn} (বনানী ব্লক-এফ, রোড ৪)। সরাসরি সাক্ষাতের সময় NID ও পাসপোর্ট (যদি থাকে) সাথে নিয়ে আসুন।
            </div>
          </div>

          <div className="lg:col-span-7 border border-border bg-card p-6 sm:p-8">
            <h2 className="text-xl font-bold text-foreground mb-1">সরাসরি মেসেজ পাঠান</h2>
            <p className="text-sm text-muted-foreground mb-6">
              আপনার প্রশ্ন লিখে পাঠালে আমাদের বনানী অফিসের প্রতিনিধি কল করবেন।
            </p>

            {sent ? (
              <div className="border border-primary/40 bg-secondary p-5 text-sm font-bold text-primary flex items-center gap-2">
                <CheckCircle2 className="size-5 shrink-0" />
                <span>ধন্যবাদ! আপনার মেসেজ জমা হয়েছে। শীঘ্রই যোগাযোগ করা হবে।</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold mb-1">আপনার নাম *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">মোবাইল / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full h-11 px-3.5 rounded-sm border border-input bg-background text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">বিষয়</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full h-11 px-3 rounded-sm border border-input bg-background text-sm font-medium"
                  >
                    <option value="বিদেশে Work Visa চাকরি সংক্রান্ত">বিদেশে Work Visa চাকরি সংক্রান্ত</option>
                    <option value="আবেদন স্ট্যাটাস ও ভিসা">আবেদন স্ট্যাটাস ও ভিসা</option>
                    <option value="ট্রেনিং ও Trade Test">ট্রেনিং ও Trade Test</option>
                    <option value="বিদেশি কোম্পানি / Employer">বিদেশি কোম্পানি / Employer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">বিস্তারিত বার্তা *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3.5 rounded-sm border border-input bg-background text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-sm bg-primary text-primary-foreground text-sm font-bold cursor-pointer"
                >
                  <Send className="size-4" />
                  <span>মেসেজ পাঠান</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
