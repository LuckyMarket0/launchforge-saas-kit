const stack = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "App Router",
  "OpenAI API",
  "Prisma ready",
  "Vercel deploy",
];

export function TechStack() {
  return (
    <section className="border-t border-zinc-800 bg-zinc-950 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-medium uppercase tracking-wider text-zinc-500">Built with</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-2 text-sm text-zinc-300"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
