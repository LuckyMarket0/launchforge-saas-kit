import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote: "Launched my AI wrapper in a weekend. Saved at least 3 weeks of setup.",
    author: "Alex M.",
    role: "Indie hacker",
  },
  {
    quote: "Clean code, modern stack. My agency uses it as the base for every SaaS client.",
    author: "Sarah K.",
    role: "Freelance developer",
  },
  {
    quote: "Better value than $299 boilerplates. The dashboard alone is worth it.",
    author: "James T.",
    role: "Startup founder",
  },
];

export function Testimonials() {
  return (
    <section className="px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">Loved by builders</h2>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.author} className="border-zinc-800 bg-zinc-900/50">
              <CardContent className="p-6">
                <p className="text-zinc-300">&ldquo;{item.quote}&rdquo;</p>
                <div className="mt-4">
                  <p className="font-medium text-white">{item.author}</p>
                  <p className="text-sm text-zinc-500">{item.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
