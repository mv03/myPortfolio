export default function ResumeModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-card w-[90%] md:w-[70%] h-[80%] rounded-xl relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white">
          ✕
        </button>

        <iframe
          src="/Mudit_Vijay.pdf"
          title="Resume"
          className="w-full h-full rounded-xl"
        />
      </div>
    </div>
  );
}
