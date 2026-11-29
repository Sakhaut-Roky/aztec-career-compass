"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  INITIAL_AI_LEADS,
  INITIAL_APPLICATIONS,
  INITIAL_BLOG_POSTS,
  INITIAL_EMPLOYER_REQUESTS,
  INITIAL_JOBS,
  INITIAL_NOTIFICATIONS,
} from "@/lib/seed-data";
import { REPRESENTATIVES, STATUS_MAP } from "@/lib/constants";
import type {
  AiLeadRecord,
  ApplicationStatus,
  BlogPost,
  CandidateApplication,
  ContactInquiry,
  EmployerRequest,
  JobAlertSubscriber,
  JobCircular,
  NotificationLog,
  TrainingRegistration,
} from "@/types/aztec";

const STORAGE_KEY = "aztec_career_compass_v1";

interface PersistedState {
  jobs: JobCircular[];
  applications: CandidateApplication[];
  aiLeads: AiLeadRecord[];
  blogPosts: BlogPost[];
  employerRequests: EmployerRequest[];
  notifications: NotificationLog[];
  jobAlerts: JobAlertSubscriber[];
  trainingRegistrations: TrainingRegistration[];
  contactInquiries: ContactInquiry[];
}

interface AztecStoreContextValue extends PersistedState {
  hydrated: boolean;
  // Chat drawer controls
  chatOpen: boolean;
  chatSeedPrompt: string | null;
  openAiChat: (initialPrompt?: string) => void;
  closeAiChat: () => void;
  clearChatSeedPrompt: () => void;
  // Job CRUD
  addJob: (job: JobCircular) => void;
  updateJob: (job: JobCircular) => void;
  toggleJobStatus: (jobId: string, status: JobCircular["status"]) => void;
  deleteJob: (jobId: string) => void;
  // Application CRUD
  submitApplication: (
    payload: Omit<
      CandidateApplication,
      "applicationId" | "status" | "assignedRep" | "submittedAt" | "updatedAt" | "timeline"
    >
  ) => CandidateApplication;
  updateApplicationStatus: (
    applicationId: string,
    status: ApplicationStatus,
    noteBn?: string,
    interviewSlot?: string
  ) => void;
  assignApplicationRep: (applicationId: string, repName: string) => void;
  findCandidateByPhone: (phone: string) => CandidateApplication | undefined;
  // AI Leads
  addAiLead: (lead: Omit<AiLeadRecord, "id" | "createdAt" | "status" | "assignedRep">) => AiLeadRecord;
  updateAiLeadStatus: (leadId: string, status: AiLeadRecord["status"]) => void;
  // Blog CMS
  addBlogPost: (post: BlogPost) => void;
  deleteBlogPost: (slug: string) => void;
  // Employer Request
  addEmployerRequest: (
    req: Omit<EmployerRequest, "id" | "createdAt" | "status">
  ) => EmployerRequest;
  updateEmployerRequestStatus: (id: string, status: EmployerRequest["status"]) => void;
  // Job Alerts, Training & Contact
  addJobAlert: (sub: Omit<JobAlertSubscriber, "id" | "subscribedAt">) => void;
  addTrainingRegistration: (reg: Omit<TrainingRegistration, "id" | "createdAt">) => void;
  addContactInquiry: (inq: Omit<ContactInquiry, "id" | "createdAt">) => void;
  // Reset demo data
  resetDemoData: () => void;
}

const defaultState: PersistedState = {
  jobs: INITIAL_JOBS,
  applications: INITIAL_APPLICATIONS,
  aiLeads: INITIAL_AI_LEADS,
  blogPosts: INITIAL_BLOG_POSTS,
  employerRequests: INITIAL_EMPLOYER_REQUESTS,
  notifications: INITIAL_NOTIFICATIONS,
  jobAlerts: [],
  trainingRegistrations: [],
  contactInquiries: [],
};

const AztecStoreContext = createContext<AztecStoreContextValue | null>(null);

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function nowTimeStr() {
  const d = new Date();
  return `${d.toISOString().slice(0, 10)} ${d.toTimeString().slice(0, 5)}`;
}

export function AztecStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(defaultState);
  const [hydrated, setHydrated] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatSeedPrompt, setChatSeedPrompt] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        setState({
          jobs: parsed.jobs?.length ? parsed.jobs : INITIAL_JOBS,
          applications: parsed.applications?.length ? parsed.applications : INITIAL_APPLICATIONS,
          aiLeads: parsed.aiLeads?.length ? parsed.aiLeads : INITIAL_AI_LEADS,
          blogPosts: parsed.blogPosts?.length ? parsed.blogPosts : INITIAL_BLOG_POSTS,
          employerRequests: parsed.employerRequests?.length
            ? parsed.employerRequests
            : INITIAL_EMPLOYER_REQUESTS,
          notifications: parsed.notifications?.length
            ? parsed.notifications
            : INITIAL_NOTIFICATIONS,
          jobAlerts: parsed.jobAlerts ?? [],
          trainingRegistrations: parsed.trainingRegistrations ?? [],
          contactInquiries: parsed.contactInquiries ?? [],
        });
      }
    } catch {
      // Ignore malformed localStorage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  const openAiChat = useCallback((initialPrompt?: string) => {
    if (initialPrompt) setChatSeedPrompt(initialPrompt);
    setChatOpen(true);
  }, []);

  const closeAiChat = useCallback(() => setChatOpen(false), []);
  const clearChatSeedPrompt = useCallback(() => setChatSeedPrompt(null), []);

  const addJob = useCallback((job: JobCircular) => {
    setState((prev) => ({
      ...prev,
      jobs: [job, ...prev.jobs],
      notifications: [
        {
          id: `NTF-${Date.now().toString().slice(-4)}`,
          channel: "WhatsApp",
          recipientName: "Job Alert Subscribers",
          recipientContact: "Broadcast List",
          messageBn: `à¦¨à¦¤à§à¦¨ Work Visa à¦¸à¦¾à¦°à§à¦•à§à¦²à¦¾à¦° (${job.id}): ${job.titleBn} â€” à¦¬à§‡à¦¤à¦¨ ${job.salaryForeign}`,
          sentAt: nowTimeStr(),
          status: "delivered",
        },
        ...prev.notifications,
      ],
    }));
  }, []);

  const updateJob = useCallback((job: JobCircular) => {
    setState((prev) => ({
      ...prev,
      jobs: prev.jobs.map((j) => (j.id === job.id ? job : j)),
    }));
  }, []);

  const toggleJobStatus = useCallback((jobId: string, status: JobCircular["status"]) => {
    setState((prev) => ({
      ...prev,
      jobs: prev.jobs.map((j) => (j.id === jobId ? { ...j, status } : j)),
    }));
  }, []);

  const deleteJob = useCallback((jobId: string) => {
    setState((prev) => ({
      ...prev,
      jobs: prev.jobs.filter((j) => j.id !== jobId),
    }));
  }, []);

  const submitApplication = useCallback(
    (
      payload: Omit<
        CandidateApplication,
        "applicationId" | "status" | "assignedRep" | "submittedAt" | "updatedAt" | "timeline"
      >
    ): CandidateApplication => {
      const randomNum = Math.floor(2000 + Math.random() * 7999);
      const applicationId = `AZT-2026-${randomNum}`;
      const assignedRep = payload.countryBn.includes("à¦°à§‹à¦®à¦¾à¦¨à¦¿à§Ÿà¦¾") || payload.countryBn.includes("à¦®à¦¾à¦²à§Ÿà§‡à¦¶à¦¿à§Ÿà¦¾")
        ? REPRESENTATIVES[2].name
        : REPRESENTATIVES[0].name;

      const today = todayStr();
      const newApp: CandidateApplication = {
        ...payload,
        applicationId,
        status: "received",
        assignedRep,
        submittedAt: today,
        updatedAt: today,
        timeline: [
          {
            status: "received",
            date: today,
            noteBn: "à¦†à¦ªà¦¨à¦¾à¦° Online Application à¦¸à¦«à¦²à¦­à¦¾à¦¬à§‡ à¦œà¦®à¦¾ à¦¹à§Ÿà§‡à¦›à§‡ à¦à¦¬à¦‚ à¦ªà§à¦°à¦¾à¦¥à¦®à¦¿à¦• à¦¯à¦¾à¦šà¦¾à¦‡à§Ÿà§‡à¦° à¦œà¦¨à§à¦¯ à¦ªà¦¾à¦ à¦¾à¦¨à§‹ à¦¹à§Ÿà§‡à¦›à§‡à¥¤",
          },
        ],
      };

      const ntf: NotificationLog = {
        id: `NTF-${Date.now().toString().slice(-4)}`,
        channel: "WhatsApp",
        recipientName: payload.fullName,
        recipientContact: payload.whatsapp || payload.phone,
        messageBn: `AZTEC (RL-2145): à¦†à¦ªà¦¨à¦¾à¦° à¦†à¦¬à§‡à¦¦à¦¨ (${applicationId}) à¦—à§à¦°à¦¹à¦£ à¦•à¦°à¦¾ à¦¹à§Ÿà§‡à¦›à§‡à¥¤ à¦“à§Ÿà§‡à¦¬à¦¸à¦¾à¦‡à¦Ÿà§‡ à¦²à¦¾à¦‡à¦­ à¦Ÿà§à¦°à§à¦¯à¦¾à¦• à¦•à¦°à§à¦¨à¥¤`,
        sentAt: nowTimeStr(),
        status: "delivered",
      };

      setState((prev) => ({
        ...prev,
        applications: [newApp, ...prev.applications],
        notifications: [ntf, ...prev.notifications],
      }));

      return newApp;
    },
    []
  );

  const updateApplicationStatus = useCallback(
    (
      applicationId: string,
      status: ApplicationStatus,
      noteBn?: string,
      interviewSlot?: string
    ) => {
      const today = todayStr();
      setState((prev) => {
        const target = prev.applications.find((a) => a.applicationId === applicationId);
        const statusInfo = STATUS_MAP[status];
        const nextApps = prev.applications.map((app) => {
          if (app.applicationId !== applicationId) return app;
          return {
            ...app,
            status,
            interviewSlot: interviewSlot ?? app.interviewSlot,
            updatedAt: today,
            timeline: [
              ...app.timeline,
              {
                status,
                date: today,
                noteBn: noteBn?.trim() || statusInfo.descriptionBn,
              },
            ],
          };
        });

        const nextNotifications = target
          ? [
              {
                id: `NTF-${Date.now().toString().slice(-4)}`,
                channel: "WhatsApp" as const,
                recipientName: target.fullName,
                recipientContact: target.whatsapp || target.phone,
                messageBn: `AZTEC à¦†à¦ªà¦¡à§‡à¦Ÿ (${applicationId}): à¦¸à§à¦Ÿà§à¦¯à¦¾à¦Ÿà¦¾à¦¸ à¦ªà¦°à¦¿à¦¬à¦°à§à¦¤à¦¿à¦¤ à¦¹à§Ÿà§‡à¦›à§‡ â€” "${statusInfo.labelBn}"à¥¤ ${noteBn?.trim() || ""}`,
                sentAt: nowTimeStr(),
                status: "delivered" as const,
              },
              ...prev.notifications,
            ]
          : prev.notifications;

        return {
          ...prev,
          applications: nextApps,
          notifications: nextNotifications,
        };
      });
    },
    []
  );

  const assignApplicationRep = useCallback((applicationId: string, repName: string) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.applicationId === applicationId ? { ...a, assignedRep: repName } : a
      ),
    }));
  }, []);

  const findCandidateByPhone = useCallback(
    (phone: string) => {
      const normalized = phone.replace(/\D/g, "").slice(-10);
      if (normalized.length < 8) return undefined;
      return state.applications.find((a) =>
        a.phone.replace(/\D/g, "").endsWith(normalized)
      );
    },
    [state.applications]
  );

  const addAiLead = useCallback(
    (lead: Omit<AiLeadRecord, "id" | "createdAt" | "status" | "assignedRep">): AiLeadRecord => {
      const assignedRep =
        lead.targetCountry.includes("à¦°à§‹à¦®à¦¾à¦¨à¦¿à§Ÿà¦¾") || lead.targetCountry.includes("à¦®à¦¾à¦²à§Ÿà§‡à¦¶à¦¿à§Ÿà¦¾")
          ? REPRESENTATIVES[2].name
          : REPRESENTATIVES[0].name;
      const newLead: AiLeadRecord = {
        ...lead,
        id: `LEAD-${Math.floor(810 + Math.random() * 180)}`,
        createdAt: nowTimeStr(),
        status: "new",
        assignedRep,
      };
      setState((prev) => ({
        ...prev,
        aiLeads: [newLead, ...prev.aiLeads],
        notifications: [
          {
            id: `NTF-${Date.now().toString().slice(-4)}`,
            channel: "WhatsApp",
            recipientName: assignedRep,
            recipientContact: "Internal CRM Alert",
            messageBn: `à¦¨à¦¤à§à¦¨ AI Handover Lead (${newLead.id}): ${lead.candidateName} (${lead.phone}) â€” ${lead.targetCountry} / ${lead.targetRole}`,
            sentAt: nowTimeStr(),
            status: "delivered",
          },
          ...prev.notifications,
        ],
      }));
      return newLead;
    },
    []
  );

  const updateAiLeadStatus = useCallback((leadId: string, status: AiLeadRecord["status"]) => {
    setState((prev) => ({
      ...prev,
      aiLeads: prev.aiLeads.map((l) => (l.id === leadId ? { ...l, status } : l)),
    }));
  }, []);

  const addBlogPost = useCallback((post: BlogPost) => {
    setState((prev) => ({
      ...prev,
      blogPosts: [post, ...prev.blogPosts],
    }));
  }, []);

  const deleteBlogPost = useCallback((slug: string) => {
    setState((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.filter((b) => b.slug !== slug),
    }));
  }, []);

  const addEmployerRequest = useCallback(
    (req: Omit<EmployerRequest, "id" | "createdAt" | "status">): EmployerRequest => {
      const created: EmployerRequest = {
        ...req,
        id: `EMP-${Math.floor(310 + Math.random() * 680)}`,
        createdAt: todayStr(),
        status: "new",
      };
      setState((prev) => ({
        ...prev,
        employerRequests: [created, ...prev.employerRequests],
      }));
      return created;
    },
    []
  );

  const updateEmployerRequestStatus = useCallback(
    (id: string, status: EmployerRequest["status"]) => {
      setState((prev) => ({
        ...prev,
        employerRequests: prev.employerRequests.map((r) =>
          r.id === id ? { ...r, status } : r
        ),
      }));
    },
    []
  );

  const addJobAlert = useCallback((sub: Omit<JobAlertSubscriber, "id" | "subscribedAt">) => {
    setState((prev) => ({
      ...prev,
      jobAlerts: [
        { ...sub, id: `ALR-${Date.now().toString().slice(-4)}`, subscribedAt: todayStr() },
        ...prev.jobAlerts,
      ],
    }));
  }, []);

  const addTrainingRegistration = useCallback(
    (reg: Omit<TrainingRegistration, "id" | "createdAt">) => {
      setState((prev) => ({
        ...prev,
        trainingRegistrations: [
          { ...reg, id: `TRN-${Date.now().toString().slice(-4)}`, createdAt: todayStr() },
          ...prev.trainingRegistrations,
        ],
      }));
    },
    []
  );

  const addContactInquiry = useCallback((inq: Omit<ContactInquiry, "id" | "createdAt">) => {
    setState((prev) => ({
      ...prev,
      contactInquiries: [
        { ...inq, id: `INQ-${Date.now().toString().slice(-4)}`, createdAt: nowTimeStr() },
        ...prev.contactInquiries,
      ],
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    setState(defaultState);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  return (
    <AztecStoreContext.Provider
      value={{
        ...state,
        hydrated,
        chatOpen,
        chatSeedPrompt,
        openAiChat,
        closeAiChat,
        clearChatSeedPrompt,
        addJob,
        updateJob,
        toggleJobStatus,
        deleteJob,
        submitApplication,
        updateApplicationStatus,
        assignApplicationRep,
        findCandidateByPhone,
        addAiLead,
        updateAiLeadStatus,
        addBlogPost,
        deleteBlogPost,
        addEmployerRequest,
        updateEmployerRequestStatus,
        addJobAlert,
        addTrainingRegistration,
        addContactInquiry,
        resetDemoData,
      }}
    >
      {children}
    </AztecStoreContext.Provider>
  );
}

export function useAztecStore() {
  const ctx = useContext(AztecStoreContext);
  if (!ctx) throw new Error("useAztecStore must be used inside AztecStoreProvider");
  return ctx;
}

