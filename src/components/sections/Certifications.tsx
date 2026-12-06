import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certifications } from "../../data/portfolio";

const AUTOPLAY_INTERVAL = 3200;

export default function Certifications() {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [activeCert, setActiveCert] = useState<(typeof certifications)[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "hackathon" | "technical">("all");
  const [searchQuery, setSearchQuery] = useState("");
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
    const matchesCategory =
      activeFilter === "hackathon"
        ? cert.title.toLowerCase().includes("hackathon") ||
          cert.badge.toLowerCase().includes("hack") ||
          cert.badge.toLowerCase().includes("participation")
        : activeFilter === "technical"
        ? !cert.title.toLowerCase().includes("hackathon") &&
          !cert.badge.toLowerCase().includes("participation")
        : true;

    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      cert.title.toLowerCase().includes(q) ||
      cert.issuer.toLowerCase().includes(q) ||
      cert.badge.toLowerCase().includes(q) ||
      cert.date.toLowerCase().includes(q) ||
      cert.code.toLowerCase().includes(q);

    return matchesCategory && matchesQuery;
  });

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeFilter, searchQuery]);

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
  const totalCount = filteredCerts.length;
  const prevIndex = totalCount > 1 ? (currentIndex - 1 + totalCount) % totalCount : 0;
  const nextIndex = totalCount > 1 ? (currentIndex + 1) % totalCount : 0;

  const hackathonCount = certifications.filter(
    (c) =>
      c.title.toLowerCase().includes("hackathon") ||
      c.badge.toLowerCase().includes("participation")
  ).length;

  const technicalCount = certifications.length - hackathonCount;

  const getCardYear = (dateStr: string) => {
    const match = dateStr.match(/\d{4}/);
    return match ? match[0] : "Verified";
  };

  return (
    <section id="certifications" className="relative py-24 bg-transparent overflow-hidden">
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

        {/* Filter Navigation Tabs (shown on Grid View & Mobile) */}
        <div className={`flex-wrap gap-2.5 mb-8 ${viewMode === "grid" ? "flex" : "flex md:hidden"}`}>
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
            MODE 1: CINEMATIC 3-CARD PEEK SPOTLIGHT SLIDER (pin.it/290uSjAi2)
            - Atmospheric full-bleed dark backdrop matching active credential
            - Top editorial header strip: Left category nav | Center title | Right white pill actions
            - Center spotlight ATM-size card (430x272) + Left/Right peeking cards
            - Centered title inside each card, bottom-left track label, bottom-right white pill badge
            - Centered floating white search pill at bottom + Double-click Pause/Resume
            ════════════════════════════════════════════════════════════════════════ */}
        {viewMode === "3d" ? (
          <div
            onDoubleClick={(e) => {
              e.stopPropagation();
              setIsPaused((prev) => !prev);
            }}
            className="relative rounded-[2rem] border border-white/15 bg-[#06080E] px-5 sm:px-8 lg:px-10 pt-6 pb-9 overflow-hidden select-none shadow-[0_32px_95px_rgba(0,0,0,0.88)]"
          >
            {/* Atmospheric Dark Full-Bleed Scrim Background keyed to active certificate */}
            <AnimatePresence mode="wait">
              {activeItem?.image && (
                <motion.div
                  key={`backdrop-${activeItem.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.34 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="absolute inset-0 pointer-events-none"
                >
                  <img
                    src={activeItem.image}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover object-center blur-[3px] saturate-75 scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(6,8,14,0.35) 0%, rgba(6,8,14,0.88) 72%, rgba(6,8,14,0.98) 100%)",
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Minimal Showcase Header Bar matching pin.it/290uSjAi2 */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 mb-8">
              {/* Left Category Links */}
              <div className="hidden md:flex items-center gap-6 text-xs font-montserrat">
                {(
                  [
                    { key: "all" as const, label: "All" },
                    { key: "hackathon" as const, label: "Hackathons" },
                    { key: "technical" as const, label: "Courses" },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.key}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveFilter(cat.key);
                    }}
                    className={`transition-colors cursor-pointer ${
                      activeFilter === cat.key
                        ? "text-white font-semibold underline decoration-[#38BDF8] underline-offset-8"
                        : "text-slate-300/80 hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Center Editorial Wordmark */}
              <div className="mx-auto md:mx-0 text-center">
                <span className="font-unbounded text-sm sm:text-base tracking-[0.22em] uppercase text-white/95 font-semibold">
                  CERTIFICATIONS
                </span>
              </div>

              {/* Right Frosted White Utility Pill (Matching top-right pill in pin.it/290uSjAi2) */}
              <div className="flex items-center gap-2 ml-auto md:ml-0">
                <div className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#090B10] shadow-lg">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsPaused((prev) => !prev);
                    }}
                    title={isPaused ? "Resume Auto-Slide" : "Pause Auto-Slide"}
                    className="w-7 h-7 rounded-full hover:bg-black/10 flex items-center justify-center transition-colors"
                  >
                    <i className={`${isPaused ? "ri-play-fill" : "ri-pause-fill"} text-sm`} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setViewMode("grid");
                    }}
                    title="Switch to Grid View"
                    className="w-7 h-7 rounded-full hover:bg-black/10 flex items-center justify-center transition-colors"
                  >
                    <i className="ri-grid-fill text-sm" />
                  </button>
                </div>
              </div>
            </div>

            {/* 3-Card Cinematic Horizontal Peek Carousel */}
            {activeItem ? (
              <div className="relative z-10 h-[285px] sm:h-[300px] flex items-center justify-center overflow-hidden">
                {[
                  ...(totalCount > 2 ? [{ cert: filteredCerts[prevIndex], slot: -1, idx: prevIndex }] : []),
                  { cert: activeItem, slot: 0, idx: currentIndex },
                  ...(totalCount > 1 ? [{ cert: filteredCerts[nextIndex], slot: 1, idx: nextIndex }] : []),
                ].map(({ cert, slot, idx }) => {
                  const isCenter = slot === 0;
                  const xShift = slot * 465;

                  return (
                    <motion.article
                      key={`${cert.id}-${slot}`}
                      initial={false}
                      animate={{
                        x: xShift,
                        scale: isCenter ? 1 : 0.88,
                        opacity: isCenter ? 1 : 0.72,
                      }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isCenter) {
                          setActiveCert(cert);
                        } else {
                          setCurrentIndex(idx);
                        }
                      }}
                      className={`absolute w-[310px] sm:w-[430px] h-[220px] sm:h-[272px] atm-size-card rounded-2xl overflow-hidden cursor-pointer ${
                        isCenter
                          ? "z-20 atm-size-card-active ring-1 ring-white/30"
                          : "z-10 hidden md:block hover:opacity-90 border border-white/15"
                      }`}
                    >
                      {cert.image ? (
                        <img
                          src={cert.image}
                          alt={cert.title}
                          className={`w-full h-full object-cover object-center transition-transform duration-700 ${
                            isCenter ? "hover:scale-105" : ""
                          }`}
                        />
                      ) : null}

                      {/* Cinematic Depth Scrim */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background: isCenter
                            ? "linear-gradient(180deg, rgba(6,8,14,0.28) 0%, rgba(6,8,14,0.48) 50%, rgba(6,8,14,0.88) 100%)"
                            : "linear-gradient(180deg, rgba(6,8,14,0.45) 0%, rgba(6,8,14,0.68) 55%, rgba(6,8,14,0.92) 100%)",
                        }}
                      />

                      {/* Centered Editorial Title Overlay (Matching "THE ODYSSEY") */}
                      <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 text-center pointer-events-none px-2">
                        <h3 className="font-unbounded font-bold uppercase tracking-wider text-base sm:text-xl text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] line-clamp-2">
                          {cert.title}
                        </h3>
                      </div>

                      {/* Bottom Metadata Strip + Crisp White Pill Badge (Matching "☆ 9.3/10") */}
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3 text-left">
                        <div className="min-w-0">
                          <p className="font-montserrat text-xs sm:text-sm font-semibold text-white truncate">
                            {cert.issuer}
                          </p>
                          <p className="font-mono text-[10px] text-slate-300/90 truncate">
                            {cert.badge} · {cert.date}
                          </p>
                        </div>

                        <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-[#090B10] font-mono text-[11px] font-bold shadow-lg">
                          <i className="ri-star-line text-xs" />
                          <span>{getCardYear(cert.date)}</span>
                        </span>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            ) : (
              <div className="relative z-10 h-[240px] flex flex-col items-center justify-center gap-3 text-center">
                <p className="text-sm font-montserrat text-slate-300">
                  No credentials match "{searchQuery}"
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSearchQuery("");
                    setActiveFilter("all");
                  }}
                  className="px-4 py-1.5 rounded-full bg-white text-[#090B10] text-xs font-mono font-semibold"
                >
                  Reset Filter
                </button>
              </div>
            )}

            {/* Centered Floating White Search Pill Bar Below Cards (Matching pin.it/290uSjAi2) */}
            <div
              onClick={(e) => e.stopPropagation()}
              onDoubleClick={(e) => e.stopPropagation()}
              className="relative z-20 max-w-xl mx-auto mt-6"
            >
              <div className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-white text-[#090B10] shadow-[0_18px_45px_rgba(0,0,0,0.65)]">
                <i className="ri-search-line text-slate-500 text-base shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Certifications, Hackathons, Issuers, IDs..."
                  className="w-full bg-transparent text-xs sm:text-sm font-montserrat text-[#090B10] placeholder-slate-500 focus:outline-none"
                />
                {searchQuery ? (
                  <button
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="text-slate-500 hover:text-black shrink-0"
                  >
                    <i className="ri-close-line text-base" />
                  </button>
                ) : null}
                {activeItem && (
                  <button
                    onClick={() => handleCopy(activeItem.id, activeItem.code)}
                    title={`Copy active ID: ${activeItem.code}`}
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#090B10]/10 hover:bg-[#0891B2]/20 text-[10px] font-mono font-semibold text-[#090B10] transition-colors"
                  >
                    {copiedId === activeItem.id ? (
                      <>
                        <i className="ri-check-line text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <span>
                          {String(currentIndex + 1).padStart(2, "0")}/
                          {String(totalCount).padStart(2, "0")}
                        </span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {isPaused && (
                <div className="flex justify-center mt-3">
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full glass-pill text-[#38BDF8] border-[#38BDF8]/40">
                    Paused · Double-click showcase to continue
                  </span>
                </div>
              )}
            </div>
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
