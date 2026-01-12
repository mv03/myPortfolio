import profile from "../assets/Mudit Vijay.jpg";
import { Github, Linkedin, Twitter } from "lucide-react";

export default function Hero({ onResumeClick }) {
  return (
    <section className="min-h-screen flex items-center px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT */}
        <div>
          <h1 className="text-5xl font-bold leading-tight">
            Hi, I’m <span className="text-cyan-400">Mudit Vijay</span>
          </h1>

          <p className="mt-4 text-xl text-slate-400">
            Full-Stack Developer (React · Java · Spring Boot)
          </p>

          <p className="mt-6 text-slate-300 max-w-xl">
            I build scalable web applications, AI-powered platforms, and clean
            user experiences. Currently building <b>Safar Rahi</b>.
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mt-6">
            {["React", "Java", "Spring Boot", "MongoDB", "Python", "AWS"].map(
              (t) => (
                <span key={t} className="pill">
                  {t}
                </span>
              )
            )}
          </div>

          {/* CTA */}
          <div className="flex flex-wrap items-center gap-4 mt-10">

  {/* BIG GITHUB BUTTON */}
  <a
    href="https://github.com/mv03"
    target="_blank"
    className="flex items-center gap-3 px-8 py-4 rounded-2xl
               bg-gradient-to-r from-gray-800 to-gray-900
               border border-white/10
               hover:border-white/20 hover:-translate-y-0.5
               transition font-medium"
  >
    <Github size={22} />
    View GitHub
  </a>

  {/* Resume */}
  <button
    onClick={onResumeClick}
    className="btn-primary"
  >
    View Resume
  </button>

  {/* Small social icons */}
  <a
    href="https://linkedin.com/in/muditvijay03"
    className="p-3 rounded-xl glass hover:opacity-80"
  >
    <Linkedin />
  </a>

  <a
    href="https://twitter.com/muditvj303"
    className="p-3 rounded-xl glass hover:opacity-80"
  >
    <Twitter />
  </a>
</div>

        </div>

        {/* RIGHT */}
        <div className="flex justify-center">
          <div className="relative">
            {/* Gradient ring */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyan-400 to-indigo-500 blur-sm opacity-70" />

            {/* Image container */}
            <div className="relative p-1 rounded-3xl bg-gradient-to-tr from-cyan-400 to-indigo-500">
              <div className="bg-slate-900 rounded-3xl p-2">
                <img
                  src={profile}
                  alt="Mudit Vijay"
                  className="w-72 h-72 rounded-2xl object-cover"
                />
              </div>
            </div>

            {/* Corner accents */}
            <span className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-cyan-400" />
            <span className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-indigo-400" />
          </div>
        </div>
      </div>
    </section>
  );
}
