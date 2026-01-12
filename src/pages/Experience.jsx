export default function Experience() {
  return (
    <section className="py-24 px-6 bg-black/20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Experience</h2>

        <div className="glass p-6 rounded-xl">
          <h3 className="text-xl font-semibold">
            Software Developer — Aptclouds
          </h3>
          <p className="text-slate-400 mt-2">
            React, Salesforce, Apex, REST APIs
          </p>

          <ul className="list-disc ml-6 mt-4 text-slate-300 space-y-2">
            <li>Built internal React tools used by enterprise clients</li>
            <li>Worked on Salesforce integrations and data workflows</li>
            <li>Improved UI performance and developer experience</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
