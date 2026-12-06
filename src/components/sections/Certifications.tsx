import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certifications } from "../../data/portfolio";

const AUTOPLAY_INTERVAL = 3200;

export default function Certifications() {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [activeCert, setActiveCert] = useState<(typeof certifications)[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "hackathon" | "technical">("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"3d" | "grid">("3d");
  const [isPaused, setIsPaused] = useState(false);

  const handleCopy = (id: number, text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredCerts = certifications.filter((cert) => {
    if (activeFilter === "hackathon") {
      return (
        cert.title.toLowerCase().includes("hackathon") ||
        cert.badge.toLowerCase().includes("hack") ||
        cert.badge.toLowerCase().includes("participation")
      );
    }
    if (activeFilter === "technical") {
      return !cert.title.toLowerCase().includes("hackathon") && !cert.badge.toLowerCase().includes("participation");
    }
    return true;
  });

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeFilter]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : filteredCerts.length - 1));
  }, [filteredCerts.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < filteredCerts.length - 1 ? prev + 1 : 0));
  }, [filteredCerts.length]);

  // Automatic transition across certificates
  useEffect(() => {
    if (viewMode !== "3d" || isPaused || filteredCerts.length <= 1) return;
    const timer = setInterval(handleNext, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [viewMode, isPaused, filteredCerts.length, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeCert) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext, activeCert]);

  const activeItem = filteredCerts[currentIndex] || filteredCerts[0];

  const hackathonCount = certifications.filter(
    (c) =>
      c.title.toLowerCase().includes("hackathon") ||
      c.badge.toLowerCase().includes("participation")
  ).length;

  const technicalCount = certifications.length - hackathonCount;

  // Ordered sequence starting from active card (Askja active + Katla/Hekla peeking grayscale cards)
  const orderedCards = filteredCerts.map((_, offset) => {
    const idx = (currentIndex + offset) % filteredCerts.length;
    return { cert: filteredCerts[idx], idx, offset };
  });

  return (
    <section id="certifications" className="relative py-24 bg-[#06070B] overflow-hidden">
      {/* Ambient Cyan & Violet glow */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-[#0891B2]/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -left-32 w-96 h-96 bg-[#7C3AED]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 text-left">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-unbounded text-[#38BDF8] tracking-widest uppercase block">
                // 05 · ACCREDITATIONS
              </span>
              <span className="text-slate-600">|</span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-montserrat bg-[#0891B2]/15 border border-[#0891B2]/35 text-[#38BDF8] font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Verified Credentials</span>
              </span>
            </div>

            <h2 className="font-unbounded text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.2]">
              Verified <span className="text-[#38BDF8]">Credentials</span>
              <br />
              &amp; Achievements
            </h2>
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center gap-2 glass-pill p-1 rounded-full self-start md:self-end">
            <button
              onClick={() => setViewMode("3d")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                viewMode === "3d" ? "bg-[#0891B2] text-white shadow-md shadow-[#38BDF8]/30" : "text-slate-400 hover:text-white"
              }`}
            >
              <i className="ri-compass-3-line" />
              <span>Showcase View</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                viewMode === "grid" ? "bg-[#0891B2] text-white shadow-md shadow-[#38BDF8]/30" : "text-slate-400 hover:text-white"
              }`}
            >
              <i className="ri-grid-fill" />
              <span>Grid View</span>
            </button>
          </div>
        </div>

        {/* Filter Navigation Tabs (shown prominently on Grid View; subtle mobile pills on Showcase) */}
        <div className={`flex-wrap gap-2.5 mb-8 ${viewMode === "grid" ? "flex" : "flex lg:hidden"}`}>
          {(
            [
              {
                key: "all" as const,
                label: "All Certificates",
                icon: null,
                count: certifications.length,
              },
              {
                key: "hackathon" as const,
                label: "Hackathons & Events",
                icon: "ri-trophy-line",
                count: hackathonCount,
              },
              {
                key: "technical" as const,
                label: "Courses & Training",
                icon: "ri-award-line",
                count: technicalCount,
              },
            ] as { key: "all" | "hackathon" | "technical"; label: string; icon: string | null; count: number }[]
          ).map((tab) => {
            const isSelected = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-montserrat font-medium transition-all duration-300 ${
                  isSelected
                    ? "bg-[#0891B2] text-white shadow-lg shadow-[#38BDF8]/35 border border-[#38BDF8]/60 scale-105"
                    : "glass-pill text-slate-300 hover:text-white hover:border-[#38BDF8]/40"
                }`}
              >
                {tab.icon && <i className={`${tab.icon} text-sm`} />}
                <span>{tab.label}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 text-white">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ════════════════════════════════════════════════════════════════════════
            MODE 1: VOLCANOS EDITORIAL DARK SHOWCASE SLIDER (pin.it/5hn9fAc8x)
            - Moody fading atmospheric background from active credential
            - Top-right vertical editorial filter stack with active white hairline
            - Left column: Bold display title, horizontal hairline + summary, bottom KPI counters
            - Right track: Vibrant active ATM-size card + grayscale peeking cards
            - Bottom track bar: Flat white dash indicators + minimal VIEW ALL trigger
            - Double-click anywhere on showcase to Pause / Resume auto-rotation
            ════════════════════════════════════════════════════════════════════════ */}
        {viewMode === "3d" && activeItem ? (
          <div
            onDoubleClick={(e) => {
              e.stopPropagation();
              setIsPaused((prev) => !prev);
            }}
            className="relative rounded-[2rem] border border-white/10 bg-[#05060A] p-6 sm:p-10 lg:p-12 overflow-hidden select-none shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Atmospheric Dark Fade Backdrop from Active Credential */}
            <AnimatePresence mode="wait">
              {activeItem.image && (
                <motion.div
                  key={`bg-${activeItem.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.24 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-y-0 left-0 w-full lg:w-[62%] pointer-events-none"
                >
                  <img
                    src={activeItem.image}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover object-center blur-[2px] saturate-50 scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(5,6,10,0.45) 0%, rgba(5,6,10,0.88) 65%, rgba(5,6,10,1) 100%), linear-gradient(180deg, rgba(5,6,10,0.75) 0%, rgba(5,6,10,0.35) 50%, rgba(5,6,10,0.96) 100%)",
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Top-Right Vertical Editorial Navigation List (Desktop) */}
            <div className="hidden lg:flex justify-end mb-6 relative z-20">
              <nav aria-label="Credential categories" className="flex flex-col items-start gap-2 text-xs font-montserrat">
                {(
                  [
                    { key: "all" as const, label: "All Credentials" },
                    { key: "hackathon" as const, label: "Hackathons & Events" },
                    { key: "technical" as const, label: "Courses & Training" },
                  ] as const
                ).map((item) => {
                  const isActive = activeFilter === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveFilter(item.key);
                      }}
                      className={`group flex items-center gap-4 transition-colors duration-300 ${
                        isActive ? "text-white font-semibold" : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      <span
                        className={`block h-[1px] transition-all duration-300 ${
                          isActive ? "w-14 bg-white" : "w-14 bg-transparent group-hover:bg-white/25"
                        }`}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Main Two-Column Showcase Stage */}
            <div className="relative z-10 flex flex-col lg:flex-row items-stretch lg:items-end justify-between gap-10 lg:gap-10">
              {/* Left Editorial Summary + Bottom KPI Metrics */}
              <div className="w-full lg:w-[39%] flex flex-col justify-between text-left min-h-[272px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h3 className="font-unbounded text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-white tracking-tight leading-[1.18] mb-5">
                      {activeItem.title}
                    </h3>

                    <div className="flex items-start gap-4 mb-6">
                      <span className="mt-2.5 w-6 h-[1px] bg-white/45 shrink-0" />
                      <div className="space-y-2.5">
                        <p className="font-montserrat text-xs sm:text-[13px] leading-relaxed text-slate-300">
                          Issued by <span className="text-white font-medium">{activeItem.issuer}</span> in{" "}
                          <span className="text-[#38BDF8]">{activeItem.date}</span>. Verified under credential track{" "}
                          <span className="font-mono text-slate-200">{activeItem.code}</span>.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveCert(activeItem);
                            }}
                            className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#38BDF8] hover:text-white transition-colors"
                          >
                            <span>Inspect Certificate</span>
                            <i className="ri-arrow-right-up-line text-sm" />
                          </button>

                          <span className="text-slate-700">·</span>

                          <button
                            onClick={(e) => handleCopy(activeItem.id, activeItem.code, e)}
                            className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.15em] text-slate-400 hover:text-white transition-colors"
                          >
                            {copiedId === activeItem.id ? (
                              <>
                                <i className="ri-check-line text-emerald-400" />
                                <span className="text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <i className="ri-file-copy-line" />
                                <span>Copy ID</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom-Left Editorial Metrics */}
                <div className="flex items-end gap-10 pt-4 border-t border-white/[0.06] lg:border-t-0">
                  <div>
                    <div className="font-montserrat font-light text-3xl sm:text-4xl text-white tracking-tight leading-none mb-1.5">
                      {String(certifications.length).padStart(2, "0")}
                    </div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
                      Total Credentials
                    </div>
                  </div>
                  <div>
                    <div className="font-montserrat font-light text-3xl sm:text-4xl text-white tracking-tight leading-none mb-1.5">
                      {String(hackathonCount).padStart(2, "0")}
                    </div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
                      Hackathons &amp; Events
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Horizontal Track: Vivid Active ATM-Sized Card + Grayscale Peeking Cards */}
              <div className="w-full lg:w-[61%] flex flex-col">
                <div className="relative overflow-hidden py-1 -mr-4 sm:-mr-6 lg:-mr-12 pr-4">
                  <div className="flex items-center gap-5 transition-transform duration-500">
                    {orderedCards.map(({ cert, idx, offset }) => {
                      const isActive = offset === 0;
                      const yearMatch = cert.date.match(/\d{4}/);
                      const cardMetric = yearMatch ? yearMatch[0] : String(idx + 1).padStart(2, "0");

                      return (
                        <motion.div
                          key={cert.id}
                          layout
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (isActive) {
                              setActiveCert(cert);
                            } else {
                              setCurrentIndex(idx);
                            }
                          }}
                          className={`relative shrink-0 atm-size-card rounded-sm overflow-hidden cursor-pointer transition-all duration-500 ${
                            isActive
                              ? "w-[310px] sm:w-[370px] xl:w-[430px] h-[196px] sm:h-[234px] xl:h-[272px] atm-size-card-active ring-1 ring-white/25 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
                              : "w-[280px] sm:w-[340px] xl:w-[390px] h-[177px] sm:h-[215px] xl:h-[246px] grayscale brightness-[0.42] opacity-55 hover:opacity-85 hover:brightness-75 border border-white/10"
                          }`}
                        >
                          {cert.image ? (
                            <img
                              src={cert.image}
                              alt={cert.title}
                              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                            />
                          ) : null}

                          {/* Directional Scrim for Crisp Typography Over Photo */}
                          <div
                            className="absolute inset-0"
                            style={{
                              background: isActive
                                ? "linear-gradient(125deg, rgba(5,6,10,0.82) 0%, rgba(5,6,10,0.42) 52%, rgba(5,6,10,0.18) 100%)"
                                : "linear-gradient(135deg, rgba(5,6,10,0.88) 0%, rgba(5,6,10,0.6) 100%)",
                            }}
                          />

                          {/* Card Overlay Content (Askja / Katla / Hekla Typographic Hierarchy) */}
                          <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between text-left">
                            <div>
                              <h4
                                className={`font-unbounded text-base sm:text-lg font-semibold leading-snug line-clamp-2 mb-3 ${
                                  isActive ? "text-white" : "text-slate-300"
                                }`}
                              >
                                {cert.issuer}
                              </h4>
                              <span
                                className={`block w-4 h-[1px] ${
                                  isActive ? "bg-white/80" : "bg-white/30"
                                }`}
                              />
                            </div>

                            <div>
                              <div
                                className={`font-montserrat font-light text-2xl sm:text-3xl leading-none mb-1.5 ${
                                  isActive ? "text-white" : "text-slate-300"
                                }`}
                              >
                                {cardMetric}
                              </div>
                              <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-300">
                                <span className={isActive ? "text-[#38BDF8]" : "text-slate-400"}>▲</span>
                                <span className="truncate max-w-[200px]">{cert.badge}</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Track Controls: Segmented White Progress Dashes + Minimal VIEW ALL */}
                <div className="mt-7 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    {filteredCerts.map((cert, idx) => {
                      const isActive = idx === currentIndex;
                      return (
                        <button
                          key={cert.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentIndex(idx);
                          }}
                          aria-label={`Select credential ${idx + 1}: ${cert.title}`}
                          className={`h-[2px] transition-all duration-300 ${
                            isActive
                              ? "w-8 bg-white shadow-[0_0_8px_rgba(255,255,255,0.65)]"
                              : "w-6 bg-white/20 hover:bg-white/45"
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setViewMode("grid");
                    }}
                    className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300 hover:text-white transition-colors"
                  >
                    <span className="w-6 h-[1px] bg-white/40" />
                    <span>VIEW ALL</span>
                  </button>
                </div>
              </div>
            </div>

            {isPaused && (
              <div className="relative z-20 flex justify-center mt-6">
                <span className="text-[11px] font-mono px-3 py-1 rounded-full glass-pill text-[#38BDF8] border-[#38BDF8]/40">
                  Paused · Double-click showcase to continue
                </span>
              </div>
            )}
          </div>
        ) : (
          /* ══════════════════════════════════════════════════
              MODE 2: STATIC 3-COLUMN GRID VIEW
              ══════════════════════════════════════════════════ */
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredCerts.map((cert) => (
              <article
                key={cert.id}
                onClick={() => setActiveCert(cert)}
                className="glass-panel p-7 flex flex-col justify-between cursor-pointer group"
              >
                <div className="relative z-10 mb-4 flex items-center justify-between">
                  <span className="font-montserrat text-[11px] font-semibold px-3 py-1 rounded-full bg-[#0891B2]/25 text-[#38BDF8] border border-[#0891B2]/50">
                    {cert.badge}
                  </span>

                  <div className="flex items-center gap-1 text-amber-400 text-sm">
                    <i className="ri-star-fill" />
                    <i className="ri-star-fill" />
                    <i className="ri-star-fill" />
                    <i className="ri-star-fill" />
                    <i className="ri-star-fill" />
                  </div>
                </div>

                {cert.image && (
                  <div className="relative h-44 rounded-2xl overflow-hidden border border-white/10 mb-5 bg-black/60 group/img">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover object-center group-hover/img:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/50 backdrop-blur-[2px]">
                      <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-void border border-first/50 text-xs font-montserrat text-white shadow-xl">
                        <i className="ri-eye-line text-first" /> Click to Expand
                      </span>
                    </div>
                  </div>
                )}

                <div className="relative z-10 flex-1 flex flex-col justify-between mb-4">
                  <div>
                    <h3 className="font-unbounded text-base sm:text-lg font-bold text-white mb-2 leading-snug group-hover:text-[#38BDF8] transition-colors line-clamp-2">
                      {cert.title}
                    </h3>

                    <p className="font-montserrat text-xs text-[#38BDF8] font-medium mb-1">
                      {cert.issuer}
                    </p>

                    <p className="font-montserrat text-xs text-slate-400 mb-4">
                      {cert.date}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-void border border-white/[0.06] flex items-center justify-between text-xs font-montserrat">
                    <div className="min-w-0 pr-2">
                      <span className="text-[10px] text-slate-500 block uppercase">Identifier:</span>
                      <span className="text-slate-300 truncate block text-[11px]" title={cert.code}>
                        {cert.code}
                      </span>
                    </div>

                    <button
                      onClick={(e) => handleCopy(cert.id, cert.code, e)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-[#38BDF8]/20 text-slate-400 hover:text-white transition-colors shrink-0"
                      title="Copy Certificate Identifier"
                    >
                      {copiedId === cert.id ? (
                        <i className="ri-check-line text-emerald-400 text-base" />
                      ) : (
                        <i className="ri-file-copy-line text-base" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Expanded Certificate Modal Lightbox */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-6 bg-black/90 backdrop-blur-md"
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel rounded-[2.5rem] p-6 sm:p-8 shadow-2xl text-left !border-[#38BDF8]/60"
              style={{
                boxShadow: "0 0 65px rgba(56, 189, 248, 0.35)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-void hover:bg-[#38BDF8]/20 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-all"
                aria-label="Close modal"
              >
                <i className="ri-close-line text-xl" />
              </button>

              <div className="mb-6 pr-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-montserrat text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-[#0891B2]/25 border border-[#0891B2]/50 text-[#38BDF8] font-semibold">
                    {activeCert.badge}
                  </span>
                  <span className="font-montserrat text-xs text-slate-400">{activeCert.date}</span>
                </div>
                <h3 className="font-unbounded text-2xl sm:text-3xl font-bold text-white">
                  {activeCert.title}
                </h3>
                <p className="font-montserrat text-sm text-[#38BDF8] font-medium mt-1">
                  {activeCert.issuer}
                </p>
              </div>

              {activeCert.image && (
                <div className="rounded-2xl overflow-hidden border border-white/15 mb-6 bg-black shadow-2xl flex items-center justify-center max-h-[55vh]">
                  <img
                    src={activeCert.image}
                    alt={activeCert.title}
                    className="w-full h-auto max-h-[55vh] object-contain"
                  />
                </div>
              )}

              <div className="p-4 rounded-2xl bg-void border border-white/10 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-montserrat">
                <div>
                  <span className="text-slate-400 block mb-0.5">Official Verification ID:</span>
                  <span className="font-mono text-white text-sm font-semibold select-all">
                    {activeCert.code}
                  </span>
                </div>

                <button
                  onClick={(e) => handleCopy(activeCert.id, activeCert.code, e)}
                  className="button-secondary-panda inline-flex items-center gap-2 text-xs py-2 px-4 self-start sm:self-auto"
                >
                  {copiedId === activeCert.id ? (
                    <>
                      <i className="ri-check-line text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <i className="ri-file-copy-line" />
                      <span>Copy ID</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => setActiveCert(null)}
                  className="button-panda inline-flex items-center gap-2 text-xs"
                >
                  <span>Close Viewer</span>
                  <i className="ri-close-line" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
