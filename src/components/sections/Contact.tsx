import { useState } from "react";
import { personal } from "../../data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("submitting");

    try {
      try {
        const localRes = await fetch("http://127.0.0.1:5001/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (localRes.ok) {
          setSubmitStatus("success");
          setStatusMessage("Message delivered to Praveen.");
          setFormData({ name: "", email: "", message: "" });
          return;
        }
      } catch {
        // Fallback to web3forms / mailto
      }

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "05bc1335-ee17-48f8-b326-80f0c05f0a0d",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          to: personal.email,
          subject: `Portfolio Message from ${formData.name}`,
        }),
      });

      if (res.ok) {
        setSubmitStatus("success");
        setStatusMessage("Message delivered directly to Praveen's inbox.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus("success");
        setStatusMessage("Opening your mail client...");
        const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
        const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
        window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
      }
    } catch {
      setSubmitStatus("error");
      setStatusMessage("Could not send directly. Please click below to email.");
    }
  };

  return (
    <section id="contact" className="relative py-14 bg-[#06070B] overflow-hidden">
      {/* Subtle Figma Pic Cyan & Violet glow */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#38BDF8]/12 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-6 right-1/4 w-72 h-72 bg-[#7C3AED]/12 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-unbounded text-[#38BDF8] tracking-widest uppercase block mb-1.5">
              // 06 · CONTACT
            </span>
            <h2 className="font-unbounded text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Contact <span className="text-[#38BDF8]">Me</span>
            </h2>
          </div>

          <button
            onClick={handleCopyEmail}
            className="button-panda !py-2 !px-5 !text-xs self-start sm:self-auto"
          >
            <span>{copied ? "Email Copied!" : "Copy Email"}</span>
            <i className={copied ? "ri-checkbox-circle-line text-emerald-300" : "ri-file-copy-line"} />
          </button>
        </div>

        {/* Reduced Compact 2-Column Layout: Info Left + Form Right */}
        <div className="grid lg:grid-cols-12 gap-5 mb-10">
          {/* Left: Compact Contact Info & Quick Links */}
          <div className="lg:col-span-5 glass-panel !rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3 text-xs font-montserrat">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                  <i className="ri-mail-send-line" />
                </span>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Email</span>
                  <a href={`mailto:${personal.email}`} className="text-white hover:text-[#38BDF8] truncate block font-medium">
                    {personal.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-[#7C3AED]/15 border border-[#7C3AED]/30 flex items-center justify-center text-[#A78BFA] shrink-0">
                  <i className="ri-phone-line" />
                </span>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Phone</span>
                  <a href={`tel:${personal.phone}`} className="text-white hover:text-[#38BDF8] font-medium">
                    {personal.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-slate-300 shrink-0">
                  <i className="ri-map-pin-line" />
                </span>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Location</span>
                  <span className="text-slate-200">{personal.location}</span>
                </div>
              </div>
            </div>

            {/* Compact Quick Action Links */}
            <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-2">
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2 rounded-xl glass-pill text-[11px] font-montserrat text-slate-200 hover:border-[#38BDF8] hover:text-white transition-all"
              >
                <i className="ri-linkedin-box-fill text-[#38BDF8]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2 rounded-xl glass-pill text-[11px] font-montserrat text-slate-200 hover:border-[#38BDF8] hover:text-white transition-all"
              >
                <i className="ri-github-fill text-[#38BDF8]" />
                <span>GitHub</span>
              </a>
              <a
                href="https://wa.me/916374507701"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-2 rounded-xl glass-pill text-[11px] font-montserrat text-slate-200 hover:border-emerald-400 hover:text-emerald-300 transition-all"
              >
                <i className="ri-whatsapp-line text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Compact Message Form */}
          <div className="lg:col-span-7 glass-panel !rounded-2xl p-5 sm:p-6">
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#06070B]/80 border border-white/10 text-white placeholder-slate-500 font-montserrat text-xs focus:outline-none focus:border-[#38BDF8] transition-colors"
                />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Your Email"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#06070B]/80 border border-white/10 text-white placeholder-slate-500 font-montserrat text-xs focus:outline-none focus:border-[#38BDF8] transition-colors"
                />
              </div>

              <textarea
                required
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Write a brief message..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#06070B]/80 border border-white/10 text-white placeholder-slate-500 font-montserrat text-xs focus:outline-none focus:border-[#38BDF8] transition-colors resize-none"
              />

              {submitStatus === "success" && (
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-montserrat text-xs flex items-center gap-2">
                  <i className="ri-checkbox-circle-fill text-emerald-400" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 font-montserrat text-xs flex items-center justify-between gap-2">
                  <span>{statusMessage}</span>
                  <a
                    href={`mailto:${personal.email}?subject=Contact&body=${encodeURIComponent(formData.message)}`}
                    className="underline text-white"
                  >
                    Open Mail
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={submitStatus === "submitting"}
                className="w-full button-panda !py-2.5 justify-center !text-xs"
              >
                {submitStatus === "submitting" ? (
                  <>
                    <i className="ri-loader-4-line animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <i className="ri-send-plane-fill" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Minimal Compact Footer */}
        <footer className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-2 font-montserrat text-xs text-slate-400">
          <span>
            &#169; {new Date().getFullYear()} <b className="font-unbounded text-white">PRAVEEN KUMAR E</b>
          </span>
          <a href="#home" className="text-[#38BDF8] hover:text-white transition-colors flex items-center gap-1">
            <span>Back to Top</span>
            <i className="ri-arrow-up-line" />
          </a>
        </footer>
      </div>
    </section>
  );
}
