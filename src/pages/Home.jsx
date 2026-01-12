import Hero from "./Hero";
import Projects from "./Projects";
import ResumeModal from "./ResumeModal";
import Footer from "./Footer";
import { useState } from "react";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Ambient background blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-[400px] h-[400px] bg-cyan-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-fuchsia-500/10 rounded-full blur-3xl" />
      </div>

      {/* Page content */}
      <Hero onResumeClick={() => setOpen(true)} />
      <Projects />
      <Footer />

      {/* Resume Modal */}
      <ResumeModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
