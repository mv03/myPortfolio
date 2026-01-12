const projects = [
  {
    title: "Safar Rahi",
    desc: "AI powered travel planning platform.",
    tech: ["React", "Spring Boot", "MongoDB"],
    github: "https://github.com/mv03/safarRahi_front",
  },
];

export default function Projects() {
  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-10 text-center">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="bg-card p-6 rounded-xl hover:scale-[1.02] transition">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="text-gray-400 mt-2">{p.desc}</p>

            <div className="flex flex-wrap gap-2 mt-4">
              {p.tech.map(t => (
                <span key={t} className="text-xs bg-gray-800 px-2 py-1 rounded">
                  {t}
                </span>
              ))}
            </div>

            <a href={p.github} target="_blank"
              className="inline-block mt-4 text-primary">
              View Code →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
