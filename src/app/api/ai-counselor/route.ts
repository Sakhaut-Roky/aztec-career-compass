import { NextRequest, NextResponse } from "next/server";
import {
  ETHICAL_DISCLAIMER_BN,
  runLocalCounselorTurn,
  type CounselingState,
} from "@/lib/ai-counselor-engine";
import { INITIAL_JOBS } from "@/lib/seed-data";
import type { JobCircular } from "@/types/aztec";

interface CounselorRequestBody {
  message: string;
  state?: CounselingState;
  jobs?: JobCircular[];
  history?: { role: "assistant" | "user"; content: string }[];
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CounselorRequestBody;
    const message = (body.message ?? "").trim();
    const state: CounselingState = body.state ?? { stage: "country" };
    const jobs: JobCircular[] =
      Array.isArray(body.jobs) && body.jobs.length > 0 ? body.jobs : INITIAL_JOBS;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Always run deterministic engine first to keep structured counseling state & job matches accurate
    const localReply = runLocalCounselorTurn(message, state, jobs);

    // Optional live OpenAI enhancement if OPENAI_API_KEY is configured in environment
    const openAiKey = process.env.OPENAI_API_KEY;
    if (openAiKey && openAiKey.trim().length > 10) {
      try {
        const activeCircularSummary = jobs
          .filter((j) => j.status === "active")
          .map(
            (j) =>
              `[${j.id}] ${j.titleBn} | Country: ${j.countryBn} | Salary: ${j.salaryForeign} (${j.salaryBdtApprox}) | Age: ${j.ageLimitBn} | Food/Acc: ${j.accommodationFoodBn} | Exp: ${j.experienceBn} | No IELTS`
          )
          .join("\n");

        const systemPrompt = `You are AZTEC AI Counselor for AZTEC Manpower Employment and Training Ltd. (Government Approved Recruiting Agency, Licence No. RL-2145, House 29, Road 4, Block F, Banani, Dhaka, Bangladesh, www.aztec.bd).
CRITICAL RULES:
1. Reply in warm, simple, natural Bengali mixed with common everyday English words (like Work Visa, Salary, Driving License, Passport, Apply, Free থাকা-খাওয়া) so even less-educated Bangladeshi workers understand effortlessly.
2. AZTEC ONLY handles Overseas Employment / Direct Work Visas (চাকরির ভিসা). NEVER offer IELTS coaching or Student Visas. If asked about IELTS or Student Visa, politely clarify AZTEC only sends workers on Work Visas without IELTS.
3. ONLY recommend jobs from the approved active circulars list below. Never invent jobs or fake salaries.
4. NEVER guarantee a job or visa. Always note that final verification is done by an AZTEC human representative.
5. Guide candidates step by step (Country -> Role -> Experience/License -> Age -> Passport -> Job match -> Offer human representative handover).
6. Keep responses concise, structured with bullet points, and encouraging.

ACTIVE APPROVED CIRCULARS:
${activeCircularSummary}`;

        const recentHistory = (body.history ?? []).slice(-6).map((m) => ({
          role: m.role,
          content: m.content,
        }));

        const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openAiKey}`,
          },
          body: JSON.stringify({
            model: process.env.OPENAI_MODEL || "gpt-4o-mini",
            temperature: 0.4,
            max_tokens: 450,
            messages: [
              { role: "system", content: systemPrompt },
              ...recentHistory,
              { role: "user", content: message },
            ],
          }),
        });

        if (aiRes.ok) {
          const data = (await aiRes.json()) as {
            choices?: { message?: { content?: string } }[];
          };
          const llmText = data.choices?.[0]?.message?.content?.trim();
          if (llmText) {
            return NextResponse.json({
              ...localReply,
              text: llmText.includes("নিশ্চয়তা")
                ? llmText
                : `${llmText}\n\n${ETHICAL_DISCLAIMER_BN}`,
              provider: "openai-live",
            });
          }
        }
      } catch {
        // Gracefully fall back to deterministic engine if external API fails
      }
    }

    return NextResponse.json({
      ...localReply,
      provider: "aztec-smart-engine",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
