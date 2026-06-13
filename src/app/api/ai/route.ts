import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as { prompt?: string };
  const prompt = body.prompt?.trim();

  if (!prompt) {
    return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      reply: `[Demo mode] You asked: "${prompt}". Add OPENAI_API_KEY to .env to enable live AI responses.`,
    });
  }

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a helpful SaaS assistant." },
          { role: "user", content: prompt },
        ],
        max_tokens: 300,
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: "OpenAI request failed." }, { status: 502 });
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const reply = data.choices?.[0]?.message?.content ?? "No response generated.";

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ error: "Failed to reach OpenAI." }, { status: 500 });
  }
}
