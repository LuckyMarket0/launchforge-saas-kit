const stats = [
  { label: "Pages included", value: "12+" },
  { label: "UI components", value: "20+" },
  { label: "Deploy time", value: "5 min" },
  { label: "License", value: "Commercial" },
];

export function StatsBar() {
  return (
    <section className="border-y border-zinc-800/80 bg-zinc-900/30 px-4 py-10 sm:px-6">
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
            <p className="mt-1 text-sm text-zinc-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
