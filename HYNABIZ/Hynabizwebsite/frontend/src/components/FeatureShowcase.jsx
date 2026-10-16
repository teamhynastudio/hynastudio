import React, { useState, useEffect, useRef } from 'react';
import {
  Users,
  FileText,
  Lock,
  Layers,
  ChevronRight
} from 'lucide-react';

// Section 1 Data: Discovery & Quoting
const sectionOneData = [
  {
    id: 'connect',
    title: 'B2B Connection Hub',
    desc: 'Discover and verify trusted vendors and buyers with AI-driven match scoring.',
    Icon: Users,
    headerSubtitle: 'System Active',
    previewButtonText: 'Preview',
    gaugeValue: 98,
    gaugeLabel: 'SCORE',
    rows: [
      { title: 'Apex Manufacturing', subtitle: 'Industrial Supplies' },
      { title: 'Nexus Supply Co.', subtitle: 'Raw Materials' },
      { title: 'Global Logistics', subtitle: 'Shipping Partners' }
    ]
  },
  {
    id: 'quote',
    title: 'Smart Quote Builder',
    desc: 'Construct detailed proposals with dynamic pricing, discounts, and real-time margin tracking.',
    Icon: FileText,
    headerSubtitle: 'Editing #RFP-2026-8992',
    previewButtonText: 'Preview',
    gaugeValue: 42,
    gaugeLabel: 'SCORE',
    rows: [
      { title: 'Enterprise License', subtitle: 'Qty: 50 × $120.00' },
      { title: 'Implementation Services', subtitle: 'Qty: 1 × $5,000.00' },
      { title: 'Priority Support', subtitle: '24/7 SLA Included' }
    ]
  }
];

// Section 2 Data: Closing & Settlement (As shown in screenshot)
const sectionTwoData = [
  {
    id: 'secure',
    title: 'Secure Deal Rooms',
    desc: 'Negotiate and collaborate in dedicated, encrypted environments for every deal.',
    Icon: Lock,
    headerSubtitle: 'End-to-End Encrypted',
    previewButtonText: 'Preview',
    gaugeValue: 100,
    gaugeLabel: 'SECURE',
    rows: [
      { title: 'Master Service Agreement', subtitle: 'Signed via DocuSign' },
      { title: 'Terms & Conditions', subtitle: 'Agreed & Sealed' },
      { title: 'Compliance Audit', subtitle: 'Approved & Verified' }
    ]
  },
  {
    id: 'invoice',
    title: 'Automated Invoicing',
    desc: 'Convert winning quotes directly into professional invoices with zero manual data entry.',
    Icon: Layers,
    headerSubtitle: 'Auto-Dispatched',
    previewButtonText: 'Preview',
    gaugeValue: 85,
    gaugeLabel: 'SCORE',
    rows: [
      { title: 'Payment Terms', subtitle: 'Net-30' },
      { title: 'Amount Due', subtitle: '$10,400.00' },
      { title: 'Status', subtitle: 'Awaiting Payment' }
    ]
  }
];

// Reusable Independent Feature Section
const FeatureSection = ({
  sectionId,
  title,
  subtitle,
  items,
  defaultActiveId
}) => {
  const [activeId, setActiveId] = useState(defaultActiveId);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [ringProgress, setRingProgress] = useState(0);
  const tabRefs = useRef({});

  const activeCard = items.find((item) => item.id === activeId) || items[0];
  const ActiveIcon = activeCard.Icon;

  // Animate Gauge & Count-up when active card changes
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setAnimatedScore(activeCard.gaugeValue);
      setRingProgress(activeCard.gaugeValue);
      return;
    }

    setRingProgress(0);
    setAnimatedScore(0);

    const startTime = performance.now();
    const duration = 1200; // 1.2s smooth fill

    let frameId;
    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.floor(ease * activeCard.gaugeValue);

      setAnimatedScore(currentVal);
      setRingProgress(ease * activeCard.gaugeValue);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setAnimatedScore(activeCard.gaugeValue);
        setRingProgress(activeCard.gaugeValue);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [activeId, activeCard.gaugeValue]);

  // Keyboard navigation for tablist
  const handleKeyDown = (e, index) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (index + 1) % items.length;
      const nextId = items[nextIndex].id;
      setActiveId(nextId);
      tabRefs.current[nextId]?.focus();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (index - 1 + items.length) % items.length;
      const prevId = items[prevIndex].id;
      setActiveId(prevId);
      tabRefs.current[prevId]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      const firstId = items[0].id;
      setActiveId(firstId);
      tabRefs.current[firstId]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      const lastId = items[items.length - 1].id;
      setActiveId(lastId);
      tabRefs.current[lastId]?.focus();
    }
  };

  // SVG Ring calculations (radius = 42, circumference = 2 * PI * 42 ≈ 263.89)
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * ringProgress) / 100;

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-3 md:mb-4 tracking-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-slate-400 max-w-2xl mx-auto px-4">
          {subtitle}
        </p>
      </div>

      {/* Split Grid: Left Sidebar & Right Preview */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
        {/* Left List of Cards */}
        <div
          role="tablist"
          aria-orientation="vertical"
          className="w-full lg:w-[42%] flex flex-col gap-3"
        >
          {items.map((card, idx) => {
            const isActive = activeId === card.id;
            const CardIcon = card.Icon;

            return (
              <button
                key={card.id}
                ref={(el) => (tabRefs.current[card.id] = el)}
                role="tab"
                id={`tab-${sectionId}-${card.id}`}
                aria-controls={`panel-${sectionId}-${card.id}`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(card.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`group relative w-full text-left p-5 rounded-2xl transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/10 via-cyan-500/[0.04] to-transparent'
                    : 'bg-transparent hover:bg-slate-900/40'
                }`}
              >
                {/* 3px Cyan Vertical Bar on Far Left Edge for Active Card */}
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-cyan-400 rounded-l transition-all duration-300" />
                )}

                <div className="flex items-center gap-4">
                  {/* Icon Tile */}
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      isActive
                        ? 'bg-cyan-950/70 text-cyan-400 border border-cyan-500/25 shadow-[0_0_12px_rgba(34,211,238,0.15)]'
                        : 'bg-slate-900/70 text-slate-400 border border-white/5 group-hover:text-slate-300'
                    }`}
                  >
                    <CardIcon size={20} />
                  </div>

                  {/* Title */}
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`text-lg md:text-xl font-semibold transition-colors duration-300 truncate ${
                        isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                      }`}
                    >
                      {card.title}
                    </h3>
                  </div>
                </div>

                {/* Smooth Expanding Description */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isActive
                      ? 'grid-rows-[1fr] opacity-100 mt-2.5'
                      : 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm md:text-[15px] text-slate-400 leading-relaxed ml-15 pr-2">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Preview Card */}
        <div className="w-full lg:w-[58%]">
          <div
            key={activeCard.id}
            role="tabpanel"
            id={`panel-${sectionId}-${activeCard.id}`}
            aria-labelledby={`tab-${sectionId}-${activeCard.id}`}
            tabIndex={0}
            className="feature-preview-shell outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {/* Mockup Header Row */}
            <div className="flex justify-between items-center pb-5 mb-6 border-b border-white/10">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/70 text-cyan-400 border border-cyan-500/20 flex items-center justify-center shrink-0">
                  <ActiveIcon size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-base md:text-lg leading-tight">
                    {activeCard.title}
                  </h4>
                  <p className="text-xs text-cyan-200/80 mt-0.5 font-normal">
                    {activeCard.headerSubtitle}
                  </p>
                </div>
              </div>

              {/* Preview Button */}
              <button
                type="button"
                className="bg-black/50 hover:bg-black/80 text-white px-4 py-1.5 rounded-lg text-xs md:text-sm font-medium border border-white/10 transition-colors cursor-pointer"
              >
                {activeCard.previewButtonText}
              </button>
            </div>

            {/* Mockup Body: Two Columns */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              {/* Left Column: Progress Ring Gauge Tile */}
              <div className="md:col-span-5 bg-black/40 rounded-2xl p-6 border border-white/5 flex flex-col items-center justify-center relative min-h-[170px]">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg
                    className="w-full h-full transform -rotate-90"
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                  >
                    {/* Background Track */}
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      className="text-slate-800"
                      strokeWidth="8"
                      stroke="currentColor"
                      fill="transparent"
                    />
                    {/* Animated Green Gauge */}
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      className="text-[#34d399]"
                      strokeWidth="8"
                      stroke="currentColor"
                      fill="transparent"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      style={{
                        filter: 'drop-shadow(0 0 8px rgba(52, 211, 153, 0.45))',
                        transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
                      }}
                    />
                  </svg>

                  {/* Centered Number and Label */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                      {animatedScore}%
                    </span>
                    <span className="text-[10px] font-semibold text-cyan-200/70 tracking-widest uppercase mt-0.5">
                      {activeCard.gaugeLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: 3 Stacked Rows */}
              <div className="md:col-span-7 flex flex-col justify-between gap-3">
                {activeCard.rows.map((row, idx) => (
                  <div
                    key={`${activeCard.id}-${idx}`}
                    className="group bg-slate-900/60 hover:bg-slate-900/90 rounded-xl p-4 border border-white/5 flex justify-between items-center transition-all duration-200 cursor-pointer feature-row-fade"
                    style={{ animationDelay: `${idx * 80}ms` }}
                  >
                    <div className="min-w-0 pr-3">
                      <p className="text-sm font-semibold text-white group-hover:text-cyan-200 transition-colors">
                        {row.title}
                      </p>
                      <p className="text-xs text-cyan-200/75 mt-0.5 truncate">
                        {row.subtitle}
                      </p>
                    </div>

                    <ChevronRight
                      size={18}
                      className="text-slate-500 shrink-0 group-hover:text-cyan-300 group-hover:translate-x-1 transition-all duration-200"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Export Rendering Both Distinct Sections
const FeatureShowcase = () => {
  return (
    <section className="py-20 px-6 relative space-y-28 overflow-hidden font-sans">
      {/* Shared Scoped Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        /* Large Rounded Card Shell */
        .feature-preview-shell {
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.35);
          background: linear-gradient(135deg, #090d16 0%, #151d3b 45%, #0b0f1a 100%);
          box-shadow: 0 20px 45px -10px rgba(0, 0, 0, 0.8), 0 0 30px rgba(34, 211, 238, 0.08);
          padding: 1.75rem;
          width: 100%;
          animation: previewSlideUp 400ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes previewSlideUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .feature-row-fade {
          animation: rowStaggerIn 350ms cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @keyframes rowStaggerIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Prefers-reduced-motion: instantly show final state */
        @media (prefers-reduced-motion: reduce) {
          .feature-preview-shell {
            animation: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
          .feature-row-fade {
            animation: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
        }
      ` }} />

      {/* 1. Original Section: B2B Connection Hub & Smart Quote Builder */}
      <FeatureSection
        sectionId="sourcing"
        title="The right tools for expert B2B commerce"
        subtitle="Everything you need to source partners, quote accurately, and close deals faster."
        items={sectionOneData}
        defaultActiveId="connect"
      />

      {/* Subtle Luminous Divider Line Between Sections */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />
      </div>

      {/* 2. New Separate Section: Secure Deal Rooms & Automated Invoicing (Matches Screenshot) */}
      <FeatureSection
        sectionId="closing"
        title="Secure Deal Execution & Automated Invoicing"
        subtitle="Collaborate inside encrypted deal rooms and convert accepted proposals into automated invoices instantly."
        items={sectionTwoData}
        defaultActiveId="invoice"
      />
    </section>
  );
};

export default FeatureShowcase;
