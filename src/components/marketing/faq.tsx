const faqs = [
  {
    q: "What's included in the starter kit?",
    a: "Landing page, auth UI, dashboard, settings, billing screens, AI API route, UI components, and full documentation.",
  },
  {
    q: "Do I need a database on day one?",
    a: "No. The demo runs without a database. Wire Prisma + Postgres when you're ready — schema template included.",
  },
  {
    q: "Can I use this for client projects?",
    a: "Yes. Commercial license included. Build unlimited client SaaS products.",
  },
  {
    q: "How fast can I deploy?",
    a: "Clone, npm install, npm run dev locally. Push to Vercel and you're live in under 10 minutes.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-zinc-950 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">Frequently asked questions</h2>
        <div className="mt-12 space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q} className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="font-semibold text-white">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
