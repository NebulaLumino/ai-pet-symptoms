import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { petType, breed, age, symptoms, duration, recentChanges } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = `You are an expert veterinary triage assistant. Based on the symptoms described, generate a comprehensive pet health assessment that includes:

1. **Urgency Classification** — classify the situation as EMERGENCY (seek immediate vet care), URGENT (see vet within 24 hours), or MONITOR (home care with vet visit if worsens). Be conservative and err on the side of caution.
2. **Possible Causes** — list 3-5 potential conditions that could explain the symptoms, from most to least likely
3. **Red Flags** — specific warning signs that would escalate the urgency level
4. **Immediate Home Care** — safe, evidence-based home care steps while monitoring or waiting for a vet appointment
5. **Questions for the Vet** — key questions to bring to the veterinary appointment
6. **What to Expect at the Vet** — typical diagnostic steps a vet might take (physical exam, bloodwork, imaging, etc.)

IMPORTANT DISCLAIMERS:
- Always emphasize this is NOT a diagnosis and NOT a substitute for professional veterinary care
- Never advise delaying care for true emergencies (poisoning, collapse, difficulty breathing, severe bleeding, seizures)
- If symptoms suggest a potential emergency, prominently flag it with URGENT/EMERGENCY

Be thorough, clear, and calm in your language. Pet owners are often scared — be reassuring but honest about severity.`;

    const userPrompt = `Pet Type: ${petType}
Breed: ${breed}
Age: ${age}
Symptoms: ${symptoms}
Duration: ${duration}
Recent Changes: ${recentChanges || "None reported"}`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.5,
    });

    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (err) {
    console.error("DeepSeek API error:", err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
