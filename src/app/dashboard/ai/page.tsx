"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function AIPlaygroundPage() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResponse("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      setResponse(data.reply ?? data.error ?? "No response");
    } catch {
      setResponse("Request failed. Check your API route.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <DashboardHeader title="AI Playground" />
      <p className="-mt-4 text-zinc-400">
        Demo OpenAI route. Add your key in <code className="text-violet-400">.env</code> for live responses.
      </p>

      <Card className="border-zinc-800 bg-zinc-900/50">
        <CardHeader>
          <CardTitle className="text-white">Try a prompt</CardTitle>
          <CardDescription>POST /api/ai — streaming-ready handler included.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Explain my SaaS in one sentence..."
            />
            <Button type="submit" disabled={loading || !prompt.trim()}>
              {loading ? "Generating..." : "Generate"}
            </Button>
          </form>
          {response && (
            <div className="mt-6 rounded-lg border border-zinc-800 bg-zinc-950 p-4 text-sm leading-relaxed text-zinc-300">
              {response}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
