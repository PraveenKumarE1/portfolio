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
          setStatusMessage("Thank you! Your message has been delivered to Praveen.");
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
        setStatusMessage("Thank you! Your message was delivered directly to Praveen's inbox.");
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
      setStatusMessage("Could not send directly. Please use the email button.");
    }
  };

  return (
    <section id="contact" className="relative pt-20 pb-12 bg-transparent overflow-hidden">
      {/* Figma Pic Cyan & Violet ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#38BDF8]/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-8 right-1/4 w-80 h-80 bg-[#7C3AED]/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Medium Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-unbounded text-[#38BDF8] tracking-widest uppercase block mb-2">
              // 06 · GET IN TOUCH
            </span>
            <h2 className="font-unbounded text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Contact <span className="text-[#38BDF8]">Me</span>
            </h2>
            <p className="font-montserrat text-sm text-slate-400 mt-2">
              Open for AI/ML internships, full-stack builds, and engineering collaborations.
            </p>
          </div>

          <button
            onClick={handleCopyEmail}
            className="button-panda !py-2.5 !px-6 !text-xs self-start sm:self-auto"
          >
            <span>{copied ? "Email Copied!" : "Copy Email"}</span>
            <i className={`text-base ${copied ? "ri-checkbox-circle-line text-emerald-300" : "ri-file-copy-line"}`} />
          </button>
        </div>

        {/* Balanced Medium 2-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-7 mb-12">
          {/* Left Column: Contact Details & Social Channels */}
          <div className="lg:col-span-5 glass-panel !rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] text-lg shrink-0">
                  <i className="ri-mail-send-line" />
                </span>
                <div className="min-w-0">
                  <span className="font-unbounded text-[11px] uppercase tracking-wider text-[#38BDF8] block">Email</span>
                  <a href={`mailto:${personal.email}`} className="font-montserrat text-sm text-white hover:text-[#38BDF8] truncate block font-medium">
                    {personal.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-[#7C3AED]/15 border border-[#7C3AED]/30 flex items-center justify-center text-[#A78BFA] text-lg shrink-0">
                  <i className="ri-phone-line" />
                </span>
                <div>
                  <span className="font-unbounded text-[11px] uppercase tracking-wider text-[#A78BFA] block">Phone</span>
                  <a href={`tel:${personal.phone}`} className="font-montserrat text-sm text-white hover:text-[#38BDF8] font-medium">
                    {personal.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-slate-300 text-lg shrink-0">
                  <i className="ri-map-pin-line" />
                </span>
                <div>
                  <span className="font-unbounded text-[11px] uppercase tracking-wider text-slate-400 block">Location</span>
                  <span className="font-montserrat text-sm text-slate-200">{personal.location}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-2.5">
              <span className="text-[11px] font-montserrat text-emerald-400 flex items-center gap-1.5 font-medium mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for internships &amp; engineering roles
              </span>

              <div className="grid grid-cols-3 gap-2.5">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl glass-pill text-xs font-montserrat text-slate-200 hover:border-[#38BDF8] hover:text-white transition-all"
                >
                  <i className="ri-linkedin-box-fill text-base text-[#38BDF8]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl glass-pill text-xs font-montserrat text-slate-200 hover:border-[#38BDF8] hover:text-white transition-all"
                >
                  <i className="ri-github-fill text-base text-[#38BDF8]" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://wa.me/916374507701"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl glass-pill text-xs font-montserrat text-slate-200 hover:border-emerald-400 hover:text-emerald-300 transition-all"
                >
                  <i className="ri-whatsapp-line text-base text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Medium Message Form */}
          <div className="lg:col-span-7 glass-panel !rounded-3xl p-6 sm:p-8">
            <h3 className="font-unbounded text-lg sm:text-xl font-bold text-white mb-1">
              Send a <span className="text-[#38BDF8]">Message</span>
            </h3>
            <p className="font-montserrat text-xs text-slate-400 mb-5">
              Send your project ideas or hiring inquiries directly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-montserrat text-xs text-slate-300 block mb-1.5 font-medium">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Smith"
                    className="w-full px-4 py-3 rounded-xl bg-[#06070B]/80 border border-white/10 text-white placeholder-slate-500 font-montserrat text-sm focus:outline-none focus:border-[#38BDF8] transition-colors"
                  />
                </div>
                <div>
                  <label className="font-montserrat text-xs text-slate-300 block mb-1.5 font-medium">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#06070B]/80 border border-white/10 text-white placeholder-slate-500 font-montserrat text-sm focus:outline-none focus:border-[#38BDF8] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="font-montserrat text-xs text-slate-300 block mb-1.5 font-medium">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project, role, or collaboration idea..."
                  className="w-full px-4 py-3 rounded-xl bg-[#06070B]/80 border border-white/10 text-white placeholder-slate-500 font-montserrat text-sm focus:outline-none focus:border-[#38BDF8] transition-colors resize-none"
                />
              </div>

              {submitStatus === "success" && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-montserrat text-xs flex items-center gap-2">
                  <i className="ri-checkbox-circle-fill text-emerald-400 text-base shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 font-montserrat text-xs flex items-center justify-between gap-2">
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
                className="w-full button-panda !py-3.5 justify-center text-sm"
              >
                {submitStatus === "submitting" ? (
                  <>
                    <i className="ri-loader-4-line animate-spin text-base" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <i className="ri-send-plane-fill text-base" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 font-montserrat text-xs text-slate-400">
          <span>
            All Rights Reserved By <b className="font-unbounded text-white">PRAVEEN KUMAR E</b>
          </span>
          <div className="flex items-center gap-4">
            <span>&#169; {new Date().getFullYear()}</span>
            <span>·</span>
            <a href="#home" className="text-[#38BDF8] hover:text-white transition-colors flex items-center gap-1">
              <span>Back to Top</span>
              <i className="ri-arrow-up-line" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
