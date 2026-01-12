export default function Blogs() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Writing</h2>

        <div className="space-y-4">
          <a className="glass p-4 rounded-xl block hover:opacity-80">
            How I designed an AI-powered travel planner
          </a>
          <a className="glass p-4 rounded-xl block hover:opacity-80">
            Lessons from building production React apps
          </a>
        </div>
      </div>
    </section>
  );
}
