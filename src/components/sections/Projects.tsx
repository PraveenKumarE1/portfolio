import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../../data/portfolio";
import {
  syncPortfolioWithGitHubAndN8n,
  getSavedN8nWebhookUrl,
  saveN8nWebhookUrl,
  type LiveRepoMeta,
} from "../../services/githubN8nSync";
import n8nWorkflowTemplate from "../../../n8n/github-portfolio-sync-workflow.json";

const projectQuickGrasp: Record<number, { simpleWhat: string; keyHighlights: string[]; badge: string }> = {
  1: {
    simpleWhat: "Real-time OpenCV & MediaPipe 478-landmark vision system detecting highway eye closure (EAR), yawning (MAR) & fatigue.",
    keyHighlights: ["MediaPipe 478-landmark Face Mesh", "EAR/MAR scoring & Pygame alarms"],
    badge: "Computer Vision",
  },
  2: {
    simpleWhat: "Medical AI system analyzing fundus eye photographs to grade diabetic retinopathy (Scale 0–4) with PyTorch CNN.",
    keyHighlights: ["OpenCV blood vessel segmentation", "PyTorch CNN clinical grading"],
    badge: "Healthcare AI",
  },
  3: {
    simpleWhat: "Generative AI conversational assistant powered by Google Gemini 2.5 Flash LLM and a fast Streamlit interface.",
    keyHighlights: ["Gemini 2.5 Flash model API", "Streamlit low-latency chat UI"],
    badge: "Generative AI",
  },
  4: {
    simpleWhat: "Codex-style personal AI coding workspace & autonomous multi-agent workflow engine with online & offline LLM modes.",
    keyHighlights: ["Interactive IDE & AI agent panel", "Cloud, local & offline model modes"],
    badge: "Agentic AI",
  },
  5: {
    simpleWhat: "Real-time college & career intelligence platform calculating TNEA cutoffs, placement metrics & campus analytics.",
    keyHighlights: ["Automatic TNEA cutoff engine", "Express + SQLite intelligence"],
    badge: "Full-Stack AI",
  },
};

const filterTabs = [
  { id: "all", label: "Top 5 Best", filter: () => true },
  {
    id: "vision",
    label: "Vision & Medical AI",
    filter: (p: (typeof projects)[0]) => p.category.includes("Vision") || p.category.includes("Healthcare"),
  },
  {
    id: "genai",
    label: "Generative AI",
    filter: (p: (typeof projects)[0]) => p.category.includes("Generative AI"),
  },
  {
    id: "fullstack",
    label: "Full-Stack AI",
    filter: (p: (typeof projects)[0]) => p.category.includes("Full-Stack"),
  },
];

const AUTOPLAY_INTERVAL = 2800; // 2.8 seconds per slide

export default function Projects() {
  const [activeFilterId, setActiveFilterId] = useState("all");
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [liveRepoCount, setLiveRepoCount] = useState<number>(18);
  const [liveRepos, setLiveRepos] = useState<Record<string, LiveRepoMeta>>({});
  const [syncSource, setSyncSource] = useState<"n8n-webhook" | "github-api" | "cached">("cached");
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSynced, setLastSynced] = useState<string>("Syncing...");
  const [viewMode, setViewMode] = useState<"3d" | "grid">("3d");
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [mouseTilt, setMouseTilt] = useState<number>(0);

  // n8n integration modal state
  const [showN8nModal, setShowN8nModal] = useState(false);
  const [n8nWebhookInput, setN8nWebhookInput] = useState(() => getSavedN8nWebhookUrl());
  const [n8nCopied, setN8nCopied] = useState(false);

  const runSync = useCallback(async (overrideUrl?: string) => {
    setIsSyncing(true);
    const result = await syncPortfolioWithGitHubAndN8n(overrideUrl);
    setLiveRepoCount(result.repoCount);
    setLiveRepos(result.reposByName);
    setSyncSource(result.source);
    setLastSynced(result.syncedAt);
    setIsSyncing(false);
  }, []);

  useEffect(() => {
    runSync();
  }, [runSync]);

  const handleSaveN8nWebhook = async (e: React.FormEvent) => {
    e.preventDefault();
    saveN8nWebhookUrl(n8nWebhookInput);
    await runSync(n8nWebhookInput);
  };

  const handleCopyWorkflowJson = () => {
    navigator.clipboard.writeText(JSON.stringify(n8nWorkflowTemplate, null, 2));
    setN8nCopied(true);
    setTimeout(() => setN8nCopied(false), 2500);
  };

  const handleDownloadWorkflowJson = () => {
    const blob = new Blob([JSON.stringify(n8nWorkflowTemplate, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "github-portfolio-sync-n8n.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeTab = filterTabs.find((t) => t.id === activeFilterId) || filterTabs[0];
  const filteredProjects = projects.filter(activeTab.filter);

  // Keep currentIndex bounded
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeFilterId]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : filteredProjects.length - 1));
  }, [filteredProjects.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < filteredProjects.length - 1 ? prev + 1 : 0));
  }, [filteredProjects.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - touchStartX;
    setMouseTilt((diff / 400) * 15);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const endX = e.changedTouches[0].clientX;
    const diff = endX - touchStartX;
    if (diff > 40) {
      handlePrev();
    } else if (diff < -40) {
      handleNext();
    }
    setTouchStartX(null);
    setMouseTilt(0);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normalizedX = (e.clientX - rect.left) / rect.width - 0.5;
    setMouseTilt(normalizedX * 14);
  };

  const handleMouseLeave = () => {
    setMouseTilt(0);
  };

  // Autoplay timer - continuous automatic rotation (2.8 second intervals)
  useEffect(() => {
    if (viewMode !== "3d" || isPaused || filteredProjects.length <= 1) {
      return;
    }
    const timer = setInterval(() => {
      handleNext();
    }, AUTOPLAY_INTERVAL);

    return () => clearInterval(timer);
  }, [viewMode, isPaused, filteredProjects.length, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedProject || showN8nModal) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext, selectedProject, showN8nModal]);

  return (
    <section id="projects" className="relative py-24 bg-void overflow-hidden">
      {/* Background ambient electric cobalt lighting for glassmorphism refraction */}
      <div className="absolute top-1/4 left-1/4 w-[520px] h-[520px] bg-[#1B2A59]/25 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[520px] h-[520px] bg-[#3A548C]/15 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 text-left">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="text-xs font-unbounded text-first-light tracking-widest uppercase block">
                // 03 · CURATED PORTFOLIO
              </span>
              <span className="text-slate-600">|</span>

              {/* Live GitHub ↔ n8n Sync Trigger Badge */}
              <button
                onClick={() => setShowN8nModal(true)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-montserrat glass-pill border-[#1B2A59]/60 bg-[#1B2A59]/20 text-first-light hover:bg-[#1B2A59]/35 hover:text-white transition-all font-medium cursor-pointer"
                title="Configure GitHub ↔ n8n Webhook Sync"
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    syncSource === "n8n-webhook"
                      ? "bg-emerald-400 animate-ping"
                      : syncSource === "github-api"
                      ? "bg-[#7E9AD6] animate-pulse"
                      : "bg-amber-400"
                  }`}
                />
                <span>
                  {isSyncing
                    ? "Syncing GitHub ↔ n8n..."
                    : syncSource === "n8n-webhook"
                    ? `n8n ↔ GitHub Live (${lastSynced})`
                    : `GitHub ↔ n8n Bridge (${lastSynced})`}
                </span>
                <i className="ri-links-line text-xs" />
              </button>
            </div>
            
            <h2 className="font-unbounded text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.2]">
              Top 5 Selected <br />
              <span className="text-first-light">Projects</span>
            </h2>
          </div>
          
          <div className="flex flex-col items-start md:items-end gap-3">
            <p className="font-montserrat text-sm text-slate-400 max-w-md md:text-right">
              5 flagship AI &amp; full-stack builds curated from {liveRepoCount}+ GitHub repos · Connected with n8n automation.
            </p>

            {/* View Mode & n8n Config Switcher */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => setShowN8nModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-montserrat glass-pill text-first-light hover:text-white hover:border-[#1B2A59] hover:bg-[#1B2A59]/25 transition-all"
              >
                <i className="ri-flow-chart" />
                <span>n8n Sync</span>
              </button>

              <div className="flex items-center gap-1.5 glass-pill p-1 rounded-full">
                <button
                  onClick={() => setViewMode("3d")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                    viewMode === "3d"
                      ? "bg-[#1B2A59] text-white shadow-md shadow-[#1B2A59]/50"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <i className="ri-compass-3-line" />
                  <span>3D Carousel</span>
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                    viewMode === "grid"
                      ? "bg-[#1B2A59] text-white shadow-md shadow-[#1B2A59]/50"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <i className="ri-grid-fill" />
                  <span>Grid View</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-12">
          {filterTabs.map((tab) => {
            const count = projects.filter(tab.filter).length;
            const isSelected = activeFilterId === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilterId(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-montserrat font-medium transition-all duration-300 ${
                  isSelected
                    ? "bg-[#1B2A59] text-white shadow-lg shadow-[#1B2A59]/50 border border-[#7E9AD6]/60 scale-105"
                    : "glass-pill text-slate-300 hover:text-white hover:border-[#1B2A59]/60"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full ${
                    isSelected ? "bg-white/20 text-white" : "bg-white/10 text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ══════════════════════════════════════════════════
            MODE 1: AUTO-SLIDING 3D ATM CARD CAROUSEL
            ══════════════════════════════════════════════════ */}
        {viewMode === "3d" ? (
          <div
            className="relative py-6 select-none touch-pan-y cursor-grab active:cursor-grabbing"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Carousel Stage with 3D Perspective */}
            <div
              className="relative w-full h-[330px] sm:h-[360px] flex items-center justify-center overflow-visible"
              style={{ perspective: "1300px" }}
            >
              {filteredProjects.map((project, idx) => {
                const grasp = projectQuickGrasp[project.id] || {
                  simpleWhat: project.description,
                  keyHighlights: ["Verified Architecture", "Open Source Repository"],
                  badge: project.category,
                };
                const formattedIndex = String(project.id).padStart(4, "0");
                const liveMeta = project.repoName ? liveRepos[project.repoName] : undefined;

                // Calculate circular offset relative to currentIndex
                const offset = idx - currentIndex;
                const total = filteredProjects.length;

                let wrappedOffset = offset;
                if (wrappedOffset > total / 2) wrappedOffset -= total;
                if (wrappedOffset < -total / 2) wrappedOffset += total;

                const isCurrent = wrappedOffset === 0;
                const isVisible = Math.abs(wrappedOffset) <= 3;

                if (!isVisible) return null;

                const translateX = wrappedOffset * 265;
                const translateZ = -Math.abs(wrappedOffset) * 165;
                const rotateY = wrappedOffset * -28;
                const scale = Math.max(0.72, 1 - Math.abs(wrappedOffset) * 0.12);
                const opacity = Math.max(0.2, 1 - Math.abs(wrappedOffset) * 0.26);
                const zIndex = 50 - Math.abs(wrappedOffset) * 10;

                return (
                  <motion.div
                    key={project.id}
                    onClick={() => {
                      if (!isCurrent) {
                        setCurrentIndex(idx);
                      }
                    }}
                    animate={{
                      x: translateX,
                      z: translateZ,
                      rotateY: rotateY + mouseTilt,
                      scale: scale,
                      opacity: opacity,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 250,
                      damping: 26,
                    }}
                    style={{
                      position: "absolute",
                      width: "430px",
                      maxWidth: "90vw",
                      height: "272px",
                      zIndex: zIndex,
                      transformStyle: "preserve-3d",
                      cursor: isCurrent ? "default" : "pointer",
                    }}
                    className="flex flex-col justify-between"
                  >
                    {/* Luxury Metal ATM Card Surface */}
                    <div
                      className={`relative w-full h-full atm-card rounded-[1.5rem] p-6 overflow-hidden transition-all duration-300 flex flex-col justify-between ${
                        isCurrent
                          ? "atm-card-active ring-1 ring-[#EAE6DF]/25"
                          : "filter brightness-90 hover:brightness-100"
                      }`}
                    >
                      {/* Subtle Cobalt-Indigo Holographic Diagonal Glow */}
                      <div
                        className="absolute -right-16 -top-16 w-56 h-56 rounded-full pointer-events-none"
                        style={{
                          background: "radial-gradient(circle, rgba(58,84,140,0.42) 0%, rgba(27,42,89,0.18) 55%, transparent 75%)",
                          filter: "blur(32px)",
                        }}
                      />

                      {/* Magnetic Sheen Line */}
                      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#EAE6DF]/35 to-transparent pointer-events-none" />

                      {/* ATM Card Top Row: EMV Metallic Chip + NFC + Network Category */}
                      <div className="flex items-center justify-between relative z-10">
                        <div className="flex items-center gap-3">
                          {/* Embossed Metallic EMV Chip */}
                          <div
                            className="w-10 h-7 rounded-md border border-[#EAE6DF]/40 relative overflow-hidden flex items-center justify-center shadow-inner"
                            style={{
                              background: "linear-gradient(135deg, #EAE6DF 0%, #9E9B95 45%, #3A548C 100%)",
                            }}
                          >
                            <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[#050505]/40" />
                            <div className="absolute inset-y-0 left-1/3 w-[1px] bg-[#050505]/40" />
                            <div className="absolute inset-y-0 right-1/3 w-[1px] bg-[#050505]/40" />
                          </div>
                          {/* Contactless NFC Icon */}
                          <i className="ri-wifi-line rotate-90 text-base text-[#EAE6DF]/65" />
                          <span className="font-mono text-[11px] tracking-[0.22em] text-[#EAE6DF]/60 hidden sm:inline">
                            PRJ •••• {formattedIndex}
                          </span>
                        </div>

                        <span className="font-unbounded text-[10px] tracking-wider uppercase px-3 py-1 rounded-full bg-[#1B2A59]/80 text-[#FFFFFF] border border-[#3A548C]">
                          {grasp.badge}
                        </span>
                      </div>

                      {/* ATM Card Middle Row: Project Title & Brief Description */}
                      <div className="relative z-10 my-auto py-1">
                        <h2 className="font-unbounded text-base sm:text-lg font-bold text-[#FFFFFF] tracking-tight mb-1 line-clamp-1">
                          {project.title}
                        </h2>
                        <p className="font-montserrat text-[11px] sm:text-xs text-[#EAE6DF]/80 leading-relaxed line-clamp-2">
                          {grasp.simpleWhat}
                        </p>
                      </div>

                      {/* ATM Card Bottom Row: Cardholder/Stack + Code & Spec Buttons */}
                      <div className="relative z-10 pt-2.5 border-t border-[#EAE6DF]/12 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#EAE6DF]/50 block">
                            {liveMeta?.language ? `STACK · ${liveMeta.language.toUpperCase()}` : "HOLDER · PRAVEEN KUMAR E"}
                          </span>
                          <p className="font-mono text-[11px] text-[#EAE6DF] truncate mt-0.5">
                            {project.tech.slice(0, 3).join(" · ")}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={liveMeta?.html_url || project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-[#050505]/80 border border-[#EAE6DF]/20 text-[11px] font-montserrat text-[#EAE6DF] hover:border-[#3A548C] hover:bg-[#1B2A59]/70 hover:text-[#FFFFFF] transition-all"
                          >
                            <i className="ri-github-fill text-sm" />
                            <span>Code</span>
                          </a>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(project);
                            }}
                            title="View Full Specifications"
                            className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1B2A59] to-[#3A548C] border border-[#EAE6DF]/35 text-[#FFFFFF] flex items-center justify-center hover:scale-110 shadow-md shadow-[#1B2A59]/60 transition-all shrink-0"
                          >
                            <i className="ri-arrow-right-up-long-line text-sm" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Carousel Navigation Bar (Left / Right controls, auto-slide progress, and pause toggle) */}
            <div className="flex flex-col items-center gap-3 mt-8">
              <div className="flex items-center justify-center gap-6">
                <button
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="w-12 h-12 rounded-full glass-pill text-white hover:border-[#1B2A59] hover:bg-[#1B2A59]/35 flex items-center justify-center transition-all shadow-lg shadow-black/50 hover:scale-110"
                >
                  <i className="ri-arrow-left-s-line text-2xl" />
                </button>

                {/* Position indicator */}
                <div className="flex items-center gap-2">
                  <span className="font-unbounded text-sm font-bold text-white">
                    {String(currentIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="text-slate-600 font-montserrat">/</span>
                  <span className="font-montserrat text-xs text-slate-400">
                    {String(filteredProjects.length).padStart(2, "0")}
                  </span>
                </div>

                <button
                  onClick={handleNext}
                  aria-label="Next project"
                  className="w-12 h-12 rounded-full glass-pill text-white hover:border-[#1B2A59] hover:bg-[#1B2A59]/35 flex items-center justify-center transition-all shadow-lg shadow-black/50 hover:scale-110"
                >
                  <i className="ri-arrow-right-s-line text-2xl" />
                </button>
              </div>

              {/* Autoplay status bar & pause toggle */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPaused(!isPaused)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill hover:border-[#1B2A59] text-[11px] font-montserrat text-slate-300 hover:text-white transition-all"
                  title={isPaused ? "Resume autoplay" : "Pause autoplay"}
                >
                  <i className={isPaused ? "ri-play-fill text-first-light" : "ri-pause-fill text-first-light"} />
                  <span>{isPaused ? "Paused" : "Auto-rotating (2.8s)"}</span>
                </button>
                <span className="text-slate-600 text-xs">·</span>
                <span className="text-slate-500 font-montserrat text-[11px]">
                  Continuous · Touch &amp; Mouse Reactive
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* ══════════════════════════════════════════════════
              MODE 2: GLASSMORPHIC GRID VIEW (5 BEST PROJECTS)
              ══════════════════════════════════════════════════ */
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project) => {
              const grasp = projectQuickGrasp[project.id] || {
                simpleWhat: project.description,
                keyHighlights: ["Verified Architecture", "Open Source Repository"],
                badge: project.category,
              };
              const formattedIndex = String(project.id).padStart(2, "0");
              const liveMeta = project.repoName ? liveRepos[project.repoName] : undefined;

              return (
                <article
                  key={project.id}
                  className="glass-panel p-7 flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between relative z-10 mb-5">
                    <h1 className="font-unbounded text-4xl sm:text-5xl font-bold text-white/90 group-hover:text-first-light transition-colors">
                      {formattedIndex}
                    </h1>
                    <span className="font-montserrat text-xs px-3.5 py-1.5 rounded-full bg-[#1B2A59]/25 text-first-light border border-[#1B2A59]/50 font-medium">
                      {grasp.badge}
                    </span>
                  </div>

                  <div className="relative z-10 flex-1 flex flex-col justify-between mb-6">
                    <div>
                      <h2 className="font-unbounded text-lg sm:text-xl font-bold text-white mb-2 leading-snug group-hover:text-first-light transition-colors line-clamp-2">
                        {project.title}
                      </h2>
                      <p className="font-montserrat text-xs text-slate-300 leading-relaxed mb-4 line-clamp-2">
                        {grasp.simpleWhat}
                      </p>
                      <div className="flex items-center justify-between mb-1.5">
                        <p className="font-montserrat text-[11px] uppercase tracking-wider text-first-light font-semibold">
                          Techstack used
                        </p>
                        {liveMeta?.language && (
                          <span className="text-[10px] font-mono text-slate-400">
                            {liveMeta.language}
                          </span>
                        )}
                      </div>
                      <p className="font-montserrat text-xs text-slate-400 mb-4 line-clamp-1">
                        {project.tech.slice(0, 4).join(", ")}
                      </p>
                    </div>

                    <div className="space-y-1.5 p-3 rounded-2xl bg-[#050505]/65 backdrop-blur-md border border-white/[0.08]">
                      {grasp.keyHighlights.slice(0, 2).map((hl) => (
                        <div key={hl} className="flex items-center gap-2 text-[11px] font-montserrat text-slate-300">
                          <i className="ri-checkbox-circle-fill text-first-light text-xs shrink-0" />
                          <span className="truncate">{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                    <a
                      href={liveMeta?.html_url || project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl glass-pill text-xs font-montserrat font-medium text-slate-200 hover:border-[#1B2A59] hover:bg-[#1B2A59]/30 hover:text-white transition-all"
                    >
                      <i className="ri-github-fill text-base" />
                      <span>View Code</span>
                    </a>

                    <button
                      onClick={() => setSelectedProject(project)}
                      title="View Full Specifications"
                      className="w-11 h-11 rounded-full bg-[#050505]/80 border-2 border-[#1B2A59] text-white flex items-center justify-center hover:bg-[#1B2A59] hover:border-first-light hover:scale-110 shadow-lg shadow-[#1B2A59]/40 transition-all duration-300 shrink-0"
                    >
                      <i className="ri-arrow-right-up-long-line text-lg" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

      </div>

      {/* Expanded Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-panel rounded-[2.5rem] p-6 sm:p-8 shadow-2xl text-left !border-[#1B2A59]/70"
              style={{
                boxShadow: "0 0 65px rgba(27, 42, 89, 0.45)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full glass-pill hover:bg-[#1B2A59]/30 text-slate-300 hover:text-white flex items-center justify-center transition-all"
                aria-label="Close modal"
              >
                <i className="ri-close-line text-xl" />
              </button>

              <div className="mb-6 pr-10">
                <span className="font-montserrat text-xs uppercase tracking-wider block mb-2 font-semibold text-first-light">
                  {selectedProject.category}
                </span>
                <h3 className="font-unbounded text-2xl sm:text-3xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <p className="font-montserrat text-xs text-slate-400 mt-1">
                  {selectedProject.tagline}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="p-5 rounded-2xl bg-[#050505]/70 backdrop-blur-md border border-white/10">
                  <div className="flex items-center gap-2 mb-2 text-first-light">
                    <i className="ri-lightbulb-line text-lg" />
                    <span className="font-montserrat text-xs uppercase tracking-wider text-slate-200 font-semibold">
                      Problem Addressed
                    </span>
                  </div>
                  <p className="font-montserrat text-xs text-slate-300 leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#1B2A59]/20 backdrop-blur-md border border-[#1B2A59]/50">
                  <div className="flex items-center gap-2 mb-2 text-first-light">
                    <i className="ri-flashlight-line text-lg" />
                    <span className="font-montserrat text-xs uppercase tracking-wider text-white font-semibold">
                      Engineering Solution
                    </span>
                  </div>
                  <p className="font-montserrat text-xs text-slate-300 leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-montserrat text-xs uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2 font-semibold">
                  <i className="ri-stack-line text-first-light" /> Architectural Modules &amp; Features
                </h4>
                <div className="space-y-2">
                  {selectedProject.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5 font-montserrat text-xs text-slate-300">
                      <i className="ri-checkbox-circle-fill text-first-light text-sm shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-montserrat text-xs uppercase tracking-wider text-slate-400 mb-2 font-semibold">
                  Complete Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="font-montserrat text-xs px-3 py-1 rounded-full glass-pill border-[#1B2A59]/50 text-first-light"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-panda inline-flex items-center gap-2 text-xs"
                >
                  <i className="ri-github-fill text-base" />
                  <span>Open GitHub Repository</span>
                  <i className="ri-arrow-right-up-line" />
                </a>

                {selectedProject.githubAlt && (
                  <a
                    href={selectedProject.githubAlt}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-secondary-panda inline-flex items-center gap-2 text-xs"
                  >
                    <span>GitHub Profile</span>
                    <i className="ri-external-link-line" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GitHub ↔ n8n Automation Bridge Modal */}
      <AnimatePresence>
        {showN8nModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md"
            onClick={() => setShowN8nModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto glass-panel rounded-[2.5rem] p-6 sm:p-8 shadow-2xl text-left !border-[#1B2A59]/70"
              style={{
                boxShadow: "0 0 65px rgba(27, 42, 89, 0.45)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowN8nModal(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full glass-pill hover:bg-[#1B2A59]/30 text-slate-300 hover:text-white flex items-center justify-center transition-all"
                aria-label="Close n8n modal"
              >
                <i className="ri-close-line text-xl" />
              </button>

              <div className="mb-6 pr-10">
                <span className="font-montserrat text-xs uppercase tracking-wider block mb-2 font-semibold text-first-light">
                  Workflow Automation · GitHub ↔ n8n
                </span>
                <h3 className="font-unbounded text-2xl font-bold text-white">
                  Connect GitHub with <span className="text-first-light">n8n</span>
                </h3>
                <p className="font-montserrat text-xs text-slate-400 mt-1">
                  Sync your 5 flagship repositories automatically via an n8n Webhook &amp; GitHub Trigger workflow.
                </p>
              </div>

              {/* Pipeline Status */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="p-3.5 rounded-2xl bg-[#050505]/70 border border-white/10">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Active Source</span>
                  <span className="font-unbounded text-xs text-white flex items-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        syncSource === "n8n-webhook" ? "bg-emerald-400" : "bg-[#7E9AD6]"
                      }`}
                    />
                    {syncSource === "n8n-webhook"
                      ? "n8n Webhook Live"
                      : syncSource === "github-api"
                      ? "GitHub API Sync"
                      : "Local Portfolio Cache"}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#050505]/70 border border-white/10">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Repositories</span>
                  <span className="font-unbounded text-xs text-first-light">
                    {liveRepoCount} Public Repos (5 Selected)
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#050505]/70 border border-white/10">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Last Sync</span>
                  <span className="font-unbounded text-xs text-white">{lastSynced}</span>
                </div>
              </div>

              {/* n8n Webhook Input Form */}
              <form onSubmit={handleSaveN8nWebhook} className="space-y-3 mb-6">
                <label className="font-montserrat text-xs text-slate-300 block font-medium">
                  n8n Webhook Endpoint URL (GET)
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="url"
                    value={n8nWebhookInput}
                    onChange={(e) => setN8nWebhookInput(e.target.value)}
                    placeholder="https://your-instance.app.n8n.cloud/webhook/github-portfolio-sync"
                    className="flex-1 px-4 py-3 rounded-2xl bg-[#050505]/80 border border-white/15 text-white placeholder-slate-600 font-mono text-xs focus:outline-none focus:border-[#1B2A59]"
                  />
                  <button type="submit" className="button-panda !py-3 !px-5 !text-xs shrink-0">
                    <i className="ri-refresh-line" />
                    <span>{isSyncing ? "Syncing..." : "Save & Sync"}</span>
                  </button>
                </div>
                <p className="text-[11px] font-montserrat text-slate-400">
                  Leave empty to use direct GitHub REST API sync automatically, or import the n8n workflow below.
                </p>
              </form>

              {/* Exportable Workflow Actions */}
              <div className="p-5 rounded-2xl bg-[#1B2A59]/15 border border-[#1B2A59]/40">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-unbounded text-sm font-bold text-white mb-1">
                      Ready-to-Import n8n Workflow JSON
                    </h4>
                    <p className="font-montserrat text-xs text-slate-300">
                      Includes GitHub Trigger (push/star) → Fetch PraveenKumarE1 Repos → Filter Top 5 → Webhook Response.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyWorkflowJson}
                      className="button-secondary-panda !py-2 !px-3.5 !text-xs"
                    >
                      <i className={n8nCopied ? "ri-check-line text-emerald-400" : "ri-file-copy-line"} />
                      <span>{n8nCopied ? "Copied!" : "Copy JSON"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadWorkflowJson}
                      className="button-panda !py-2 !px-3.5 !text-xs"
                    >
                      <i className="ri-download-2-line" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
