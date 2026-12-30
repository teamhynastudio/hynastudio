import React, { useState, useEffect, useRef } from 'react';
import {
  Users,
  FileText,
  Lock,
  Layers,
  ChevronRight,
  Download,
  File
} from 'lucide-react';

// Section 1 Data: Smart Quote Builder & Automated Invoicing
const sectionOneData = [
  { 
    id: 'quote', 
    title: 'Smart Quote Builder', 
    desc: 'Construct detailed proposals with dynamic pricing, discounts, and real-time margin tracking.', 
    Icon: FileText,
    dashboard: {
      subtitle: 'Editing #RFP-2026-8992',
      gaugeValue: 42,
      gaugeLabel: 'Score',
      rows: [
        { title: 'Enterprise License', subtitle: 'Qty: 50 × $120.00' },
        { title: 'Implementation Services', subtitle: 'Qty: 1 × $5,000.00' },
        { title: 'Priority Support', subtitle: '24/7 SLA Included' }
      ]
    }
  },
  { 
    id: 'invoice', 
    title: 'Automated Invoicing', 
    desc: 'Convert winning quotes directly into professional invoices with zero manual data entry.', 
    Icon: Layers,
    dashboard: {
      subtitle: 'Auto-Dispatched',
      gaugeValue: 85,
      gaugeLabel: 'Score',
      rows: [
        { title: 'Payment Terms', subtitle: 'Net-30' },
        { title: 'Amount Due', subtitle: '$10,400.00' },
        { title: 'Status', subtitle: 'Awaiting Payment' }
      ]
    }
  }
];

// Section 2 Data: B2B Connection Hub & Secure Deal Rooms
const sectionTwoData = [
  { 
    id: 'connect', 
    title: 'B2B Connection Hub', 
    desc: 'Discover and verify trusted vendors and buyers with AI-driven match scoring.', 
    Icon: Users,
    dashboard: {
      subtitle: 'System Active',
      gaugeValue: 98,
      gaugeLabel: 'Score',
      rows: [
        { title: 'Apex Manufacturing', subtitle: 'Industrial Supplies' },
        { title: 'Nexus Supply Co.', subtitle: 'Raw Materials' },
        { title: 'Global Logistics', subtitle: 'Shipping Partners' }
      ]
    }
  },
  { 
    id: 'secure', 
    title: 'Secure Deal Rooms', 
    desc: 'Negotiate and collaborate in dedicated, encrypted environments for every deal.', 
    Icon: Lock,
    dashboard: {
      subtitle: 'Verified on Oct 4, 2026',
      gaugeValue: 100,
      gaugeLabel: 'Secure',
      rows: [
        { title: 'Master_Service_Agreement.pdf', subtitle: 'Signed via DocuSign' },
        { title: 'Pricing_Tier_B.xlsx', subtitle: 'Confidential' },
        { title: 'Compliance_Audit.pdf', subtitle: 'Approved' }
      ]
    }
  }
];

// Reusable Independent Section Component
const FeatureSection = ({
  sectionId,
  title,
  subtitle,
  items,
  defaultActiveId
}) => {
  const [activeId, setActiveId] = useState(defaultActiveId);
  const [gaugeProgress, setGaugeProgress] = useState(0);
  const [countUpValue, setCountUpValue] = useState(0);
  const tabRefs = useRef({});

  const activeData = items.find((item) => item.id === activeId) || items[0];
  const ActiveIcon = activeData.Icon;

  // Replay ring gauge fill and count-up each time a card becomes active
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setGaugeProgress(activeData.dashboard.gaugeValue);
      setCountUpValue(activeData.dashboard.gaugeValue);
      return;
    }

    setGaugeProgress(0);
    setCountUpValue(0);

    const targetVal = activeData.dashboard.gaugeValue;
    const duration = 1200;
    const startTime = performance.now();
    let animId;

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      setCountUpValue(Math.floor(ease * targetVal));
      setGaugeProgress(ease * targetVal);

      if (progress < 1) {
        animId = requestAnimationFrame(step);
      } else {
        setCountUpValue(targetVal);
        setGaugeProgress(targetVal);
      }
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [activeId, activeData.dashboard.gaugeValue]);

  // Accessible keyboard navigation within tablist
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

  return (
    <div className="max-w-7xl mx-auto w-full" id={sectionId}>
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          {title}
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto px-4">
          {subtitle}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
        {/* Left Column: Feature Tabs */}
        <div
          role="tablist"
          aria-orientation="vertical"
          className="w-full lg:w-[40%] flex flex-col gap-3 relative group"
        >
          {items.map((tab, idx) => {
            const isActive = activeId === tab.id;
            const TabIcon = tab.Icon;

            return (
              <button
                key={tab.id}
                ref={(el) => (tabRefs.current[tab.id] = el)}
                role="tab"
                id={`tab-${sectionId}-${tab.id}`}
                aria-controls={`panel-${sectionId}-${tab.id}`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                data-panel={tab.id}
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`w-full text-left p-6 rounded-2xl relative transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 group-hover:opacity-80 hover:!opacity-100 ${
                  isActive
                    ? 'border-l-[3px] border-cyan-400 bg-gradient-to-r from-cyan-500/10 via-cyan-500/[0.04] to-transparent shadow-lg'
                    : 'bg-transparent hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center gap-4 mb-2">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      isActive
                        ? 'bg-cyan-950/70 text-cyan-400 border border-cyan-500/30 shadow-[0_0_12px_rgba(34,211,238,0.2)]'
                        : 'bg-slate-900/50 text-slate-400 border border-white/5'
                    }`}
                  >
                    <TabIcon size={20} />
                  </div>
                  <h3
                    className={`text-xl font-semibold transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-slate-300'
                    }`}
                  >
                    {tab.title}
                  </h3>
                </div>

                {/* Description - expands on active, collapses on inactive */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                    isActive ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0 mt-0 pointer-events-none'
                  }`}
                >
                  <p className="text-slate-400 ml-14 text-sm md:text-base leading-relaxed">
                    {tab.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Visual Mockup Panel */}
        <div className="w-full lg:w-[60%] relative" aria-live="polite">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-emerald-500/10 blur-3xl rounded-full" />
          <div className="spacious-wrapper">
            <div
              key={activeData.id}
              role="tabpanel"
              id={`panel-${sectionId}-${activeData.id}`}
              aria-labelledby={`tab-${sectionId}-${activeData.id}`}
              tabIndex={0}
              data-panel={activeData.id}
              className="spacious-card relative overflow-hidden min-h-[400px] outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 feature-panel-anim"
            >
              {/* Mockup Header */}
              <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center relative bg-emerald-900/30 text-emerald-400 border border-emerald-500/20">
                    <ActiveIcon size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{activeData.title}</h4>
                    <p className="text-xs text-cyan-100">{activeData.dashboard.subtitle}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="bg-black/40 text-cyan-100 px-4 py-2 rounded-lg text-sm font-medium border border-cyan-500/10 hover:bg-black/60 transition-colors cursor-pointer"
                >
                  Preview
                </button>
              </div>

              {/* Mockup Body: 2 Columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Gauge Tile */}
                <div className="md:col-span-1 flex flex-col items-center justify-center bg-black/40 rounded-xl p-6 border border-slate-700/30 relative overflow-hidden">
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg
                      className="w-full h-full transform -rotate-90"
                      viewBox="0 0 100 100"
                      aria-hidden="true"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        className="text-slate-800"
                        strokeWidth="8"
                        stroke="currentColor"
                        fill="transparent"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        className="text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.35)]"
                        strokeWidth="8"
                        stroke="currentColor"
                        fill="transparent"
                        strokeDasharray={251.2}
                        strokeDashoffset={251.2 - (251.2 * gaugeProgress) / 100}
                        strokeLinecap="round"
                        style={{
                          transition: 'stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold text-white tracking-tight">
                        {countUpValue}%
                      </span>
                      <span className="text-[10px] text-cyan-100 uppercase tracking-wider mt-1 font-semibold">
                        {activeData.dashboard.gaugeLabel || (activeData.id === 'secure' ? 'Secure' : 'Score')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Dashboard Rows */}
                <div className="md:col-span-2 flex flex-col gap-3">
                  {activeData.dashboard.rows.map((row, i) => (
                    <div
                      key={`${activeData.id}-${i}`}
                      className="group bg-slate-900/60 rounded-xl p-4 border border-slate-700/30 flex justify-between items-center hover:bg-black/40 cursor-pointer transition-colors feature-row-stagger"
                      style={{
                        animationDelay: `${i * 90}ms`
                      }}
                    >
                      <div className="flex items-center gap-3 min-w-0 pr-2">
                        {activeData.id === 'secure' && i === 0 && (
                          <File size={16} className="text-cyan-100 shrink-0" />
                        )}
                        {activeData.id === 'secure' && i > 0 && (
                          <Lock size={16} className="text-cyan-100 shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="font-medium text-white truncate">{row.title}</p>
                          <p className="text-xs text-cyan-100 mt-1 truncate">{row.subtitle}</p>
                        </div>
                      </div>

                      {activeData.id === 'connect' ? (
                        <button
                          type="button"
                          className="border border-slate-700 hover:border-cyan-500/50 hover:text-cyan-400 text-slate-300 px-3 py-1.5 rounded-lg text-[10px] uppercase font-bold tracking-wide transition-colors shrink-0"
                        >
                          Connect
                        </button>
                      ) : activeData.id === 'secure' ? (
                        <Download
                          size={16}
                          className="text-slate-500 hover:text-cyan-400 cursor-pointer shrink-0"
                        />
                      ) : (
                        <ChevronRight
                          size={16}
                          className="text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all duration-200 shrink-0"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Export Rendering Both Sections
const FeatureShowcase = () => {
  return (
    <section className="py-20 px-6 relative space-y-28 font-sans">
      {/* CSS Animations for Panel Transition & Staggered Rows */}
      <style dangerouslySetInnerHTML={{ __html: `
        .feature-panel-anim {
          animation: panelSlideUp 400ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes panelSlideUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .feature-row-stagger {
          animation: slideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .feature-panel-anim,
          .feature-row-stagger {
            animation: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
        }
      ` }} />

      {/* Section 1 (Trimmed Original): Smart Quote Builder & Automated Invoicing */}
      <FeatureSection
        sectionId="section-1"
        title="The right tools for expert B2B commerce"
        subtitle="Everything you need to quote accurately, close deals faster, and automate your revenue pipeline."
        items={sectionOneData}
        defaultActiveId="quote"
      />

      {/* Subtle Luminous Divider Line Between Sections */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      </div>

      {/* Section 2 (New Section Directly Below): B2B Connection Hub & Secure Deal Rooms */}
      <FeatureSection
        sectionId="section-2"
        title="Verified Connections & Secure Deal Rooms"
        subtitle="Discover trusted business partners with AI matching and collaborate inside dedicated, encrypted environments."
        items={sectionTwoData}
        defaultActiveId="connect"
      />
    </section>
  );
};

export default FeatureShowcase;
