export type ApplicationStatus =
  | "received"
  | "screening"
  | "interview"
  | "medical"
  | "final_selected"
  | "visa_processing"
  | "ready_to_fly"
  | "on_hold";

export interface StatusMeta {
  key: ApplicationStatus;
  step: number;
  labelBn: string;
  shortBn: string;
  descriptionBn: string;
  colorClass: string;
  badgeClass: string;
}

export interface CountryInfo {
  slug: string;
  nameBn: string;
  nameEn: string;
  flag: string;
  regionBn: string;
  currency: string;
  avgSalaryBdt: string;
  processingTimeBn: string;
  popularTradesBn: string[];
  highlightBn: string;
  visaTypeBn: string;
}

export interface TradeCategory {
  slug: string;
  nameBn: string;
  nameEn: string;
  iconName:
    | "truck"
    | "zap"
    | "flame"
    | "factory"
    | "utensils"
    | "package"
    | "hardHat"
    | "sparkles";
  accentBg: string;
  accentText: string;
  sampleSalaryBdt: string;
}

export interface JobCircular {
  id: string; // e.g., AZT-KSA-204
  titleBn: string;
  titleEn: string;
  countrySlug: string;
  countryBn: string;
  countryFlag: string;
  companyNameBn: string;
  companyConfidential?: boolean;
  categorySlug: string;
  categoryBn: string;
  jobTypeBn: "Full-Time Work Visa" | "Contract Work Visa" | "Company Direct Visa";
  vacancies: number;
  salaryForeign: string;
  salaryBdtApprox: string;
  salaryBreakdownBn: {
    basic: string;
    overtime: string;
    allowance: string;
  };
  qualificationBn: string;
  educationBn: string;
  experienceBn: string;
  noIeltsRequired: true;
  noExperienceOk: boolean;
  noEnglishRequired: boolean;
  freeFoodAndAccommodation: boolean;
  ageLimitBn: string;
  dutyHoursBn: string;
  accommodationFoodBn: string;
  medicalBenefitsBn: string;
  contractPeriodBn: string;
  deadline: string; // YYYY-MM-DD
  requiredDocumentsBn: string[];
  prosBn: string[];
  consOrNotesBn: string[];
  estimatedCostNoteBn: string;
  status: "active" | "paused" | "expired";
  featured?: boolean;
  postedAt: string;
}

export interface UploadedDocMeta {
  label: string;
  fileName: string;
  sizeKb: number;
  previewDataUrl?: string;
}

export interface ApplicationTimelineEntry {
  status: ApplicationStatus;
  date: string;
  noteBn: string;
}

export interface CandidateApplication {
  applicationId: string; // AZT-2026-XXXX
  jobId: string;
  jobTitleBn: string;
  countryBn: string;
  fullName: string;
  fatherName: string;
  motherName: string;
  phone: string;
  whatsapp: string;
  address: string;
  dateOfBirth: string;
  age: number;
  education: string;
  skills: string;
  experienceYears: string;
  hasPassport: boolean;
  passportNumber?: string;
  preferredCountry: string;
  preferredRole: string;
  documents: UploadedDocMeta[];
  status: ApplicationStatus;
  assignedRep: string;
  interviewSlot?: string;
  submittedAt: string;
  updatedAt: string;
  timeline: ApplicationTimelineEntry[];
}

export interface AiChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: string;
  quickReplies?: string[];
  matchedJobIds?: string[];
  offerHandover?: boolean;
}

export interface AiLeadRecord {
  id: string;
  candidateName: string;
  phone: string;
  whatsapp: string;
  targetCountry: string;
  targetRole: string;
  age?: string;
  hasPassport?: string;
  hasLicenseOrExp?: string;
  matchedJobIds: string[];
  summaryBn: string;
  channel: "Website AI Chat" | "WhatsApp AI" | "Messenger AI";
  status: "new" | "contacted" | "converted";
  assignedRep: string;
  createdAt: string;
  transcript: { role: "assistant" | "user"; text: string }[];
}

export interface BlogPost {
  slug: string;
  titleBn: string;
  excerptBn: string;
  categoryBn:
    | "ভিসা ও ইমিগ্রেশন"
    | "মধ্যপ্রাচ্য নিউজ"
    | "ইউরোপ ও এশিয়া"
    | "প্রতারণা সতর্কতা"
    | "সফল প্রবাসীর গল্প";
  coverImage: string;
  authorBn: string;
  publishedAt: string;
  readTimeBn: string;
  featured?: boolean;
  tags: string[];
  contentParagraphs: {
    heading?: string;
    body: string;
    bullets?: string[];
  }[];
  relatedCountrySlug?: string;
}

export interface EmployerRequest {
  id: string;
  companyName: string;
  country: string;
  contactPerson: string;
  email: string;
  phoneOrWhatsapp: string;
  requiredTrades: string;
  workerCount: number;
  salaryOffer: string;
  notes: string;
  createdAt: string;
  status: "new" | "reviewing" | "quoted";
}

export interface NotificationLog {
  id: string;
  channel: "WhatsApp" | "SMS" | "Email";
  recipientName: string;
  recipientContact: string;
  messageBn: string;
  sentAt: string;
  status: "delivered" | "queued";
}

export interface JobAlertSubscriber {
  id: string;
  phoneOrEmail: string;
  preferredCountry: string;
  preferredTrade: string;
  subscribedAt: string;
}

export interface TrainingRegistration {
  id: string;
  name: string;
  phone: string;
  moduleTitle: string;
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}
