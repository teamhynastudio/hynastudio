import React, { useState, useEffect, useRef } from 'react';
import { Lock, ArrowUpRight } from 'lucide-react';

const FeatureShowcase = () => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [countA, setCountA] = useState(0);
  const [countH, setCountH] = useState(0);
  const [ringProgress, setRingProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  // Paragraph text for Tile C split into words for word-by-word fade animation
  const quoteBuilderText =
    'Smart Quote Builder turns line items, terms, and pricing into a polished quote you can send to a buyer in minutes.';
  const quoteWords = quoteBuilderText.split(' ');

  useEffect(() => {
    // Check user preference for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      setCountA(128);
      setCountH(10400);
      setRingProgress(85);
      setActiveStep(4);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();

          // 1. Count-up animations for Tile A (128) & H ($10,400.00) over 1.2s ease-out
          const startTime = performance.now();
          const duration = 1200;

          const animateCounts = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const easeOut = 1 - Math.pow(1 - progress, 3);

            setCountA(Math.floor(easeOut * 128));
            setCountH(Math.floor(easeOut * 10400));

            if (progress < 1) {
              requestAnimationFrame(animateCounts);
            } else {
              setCountA(128);
              setCountH(10400);
            }
          };
          requestAnimationFrame(animateCounts);

          // 2. Ring stroke animation for Tile G (0% to 85% over 1.6s)
          const ringStartTime = performance.now();
          const ringDuration = 1600;

          const animateRing = (now) => {
            const elapsed = now - ringStartTime;
            const progress = Math.min(elapsed / ringDuration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setRingProgress(Math.floor(easeOut * 85));

            if (progress < 1) {
              requestAnimationFrame(animateRing);
            } else {
              setRingProgress(85);
            }
          };
          requestAnimationFrame(animateRing);

          // 3. Sequential pipeline circle fills for Tile D (~0.6s apart)
          const t1 = setTimeout(() => setActiveStep(1), 500);
          const t2 = setTimeout(() => setActiveStep(2), 1100);
          const t3 = setTimeout(() => setActiveStep(3), 1700);
          const t4 = setTimeout(() => setActiveStep(4), 2300);

          return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
            clearTimeout(t4);
          };
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Format currency for Tile H ($10,400.00)
  const formattedAmount = `$${countH.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  // SVG Ring Calculations for Tile G (radius = 38)
  const circleRadius = 38;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeOffset = circumference - (circumference * ringProgress) / 100;

  return (
    <section className="bento-section w-full py-16 px-4 md:px-8 bg-black flex justify-center items-center font-bento">
      <div
        ref={containerRef}
        className="bento-container w-full max-w-[1280px] mx-auto"
      >
        {/* 1px Outer Frame (#8c8c8c) with ~2.4% padding */}
        <div className="bento-frame">
          {/* CSS Grid with 4 columns (1fr 2fr 2fr 1fr), 3 equal rows, ~0.8% gap, aspect ratio ~1.92:1 */}
          <div className="bento-grid">
            {/* TILE A: Row 1, Col 1 */}
            <div
              className={`bento-tile tile-a ${isVisible ? 'tile-visible' : ''}`}
              style={{ '--tile-index': 0 }}
            >
              <div className="tile-content center-content">
                <span className="tile-a-number">{countA}</span>
                <span className="tile-a-caption">Partners on network</span>
              </div>
            </div>

            {/* TILE B: Row 1, Col 2 */}
            <div
              className={`bento-tile tile-b ${isVisible ? 'tile-visible' : ''}`}
              style={{ '--tile-index': 1 }}
            >
              <div className="tile-content tile-b-content">
                <h3 className="tile-b-heading">
                  B2B Connection
                  <br />
                  Hub
                </h3>
                <div className="tile-b-partners">
                  <span>Northwind Supply</span>
                  <span className="partner-dot">•</span>
                  <span>Apex Logistics</span>
                  <span className="partner-dot">•</span>
                  <span>Brightline Foods</span>
                </div>
              </div>
            </div>

            {/* TILE C: Row 1, Col 3 */}
            <div
              className={`bento-tile tile-c ${isVisible ? 'tile-visible' : ''}`}
              style={{ '--tile-index': 2 }}
            >
              <div className="tile-content tile-c-content">
                <p className="tile-c-paragraph">
                  {quoteWords.map((word, idx) => (
                    <span
                      key={idx}
                      className="c-word"
                      style={{
                        animationDelay: isVisible ? `${300 + idx * 35}ms` : '0ms',
                        opacity: isVisible ? undefined : 0,
                      }}
                    >
                      {word}{' '}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            {/* TILE D: Rows 1-2, Col 4 (Tall) */}
            <div
              className={`bento-tile tile-d ${isVisible ? 'tile-visible' : ''}`}
              style={{ '--tile-index': 3 }}
            >
              <div className="tile-content tile-d-content">
                <div className="tile-header-label">Workflow pipeline</div>
                <div className="pipeline-steps">
                  {/* Step 1 */}
                  <div className="pipeline-step">
                    <div className="step-info">
                      <span className="step-title">Connected</span>
                      <span className="step-sub">Northwind Supply</span>
                      <span className="step-meta">Match 92% • Verified</span>
                    </div>
                    <div className={`step-check-circle ${activeStep >= 1 ? 'checked' : ''}`}>
                      <svg
                        className="check-svg"
                        viewBox="0 0 24 24"
                        aria-label="Connected step complete"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="pipeline-step">
                    <div className="step-info">
                      <span className="step-title">Quoted</span>
                      <span className="step-sub">Q-2041 • $10,400</span>
                      <span className="step-meta">Sent to buyer</span>
                    </div>
                    <div className={`step-check-circle ${activeStep >= 2 ? 'checked' : ''}`}>
                      <svg
                        className="check-svg"
                        viewBox="0 0 24 24"
                        aria-label="Quoted step complete"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="pipeline-step">
                    <div className="step-info">
                      <span className="step-title">Signed</span>
                      <span className="step-sub">Deal room</span>
                      <span className="step-meta">NDA and terms approved</span>
                    </div>
                    <div className={`step-check-circle ${activeStep >= 3 ? 'checked' : ''}`}>
                      <svg
                        className="check-svg"
                        viewBox="0 0 24 24"
                        aria-label="Signed step complete"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>

                  {/* Step 4 */}
                  <div className="pipeline-step">
                    <div className="step-info">
                      <span className="step-title">Invoiced</span>
                      <span className="step-sub">INV-2041 • Net-30</span>
                      <span className="step-meta">Awaiting payment</span>
                    </div>
                    <div
                      className={`step-check-circle last-step ${
                        activeStep >= 4 ? 'checked pulse-ring' : ''
                      }`}
                    >
                      <svg
                        className="check-svg"
                        viewBox="0 0 24 24"
                        aria-label="Invoiced step complete"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* TILE E: Row 2, Col 1 */}
            <div
              className={`bento-tile tile-e ${isVisible ? 'tile-visible' : ''}`}
              style={{ '--tile-index': 4 }}
            >
              <div className="tile-content tile-split-content">
                <span className="tile-title-top">Payment terms</span>
                <span className="tile-center-bold">Net-30</span>
                <span className="tile-spacer" aria-hidden="true" />
              </div>
            </div>

            {/* TILE F: Rows 2-3, Col 2 (Big) */}
            <div
              className={`bento-tile tile-f ${isVisible ? 'tile-visible' : ''}`}
              style={{ '--tile-index': 5 }}
            >
              <div className="tile-content tile-f-content">
                <span className="tile-title-top">Secure Deal Rooms</span>

                {/* Center Lock with Two Staggered Ripple Rings on Loop */}
                <div className="lock-ripple-container">
                  <div className="ripple-ring ring-1" aria-hidden="true" />
                  <div className="ripple-ring ring-2" aria-hidden="true" />
                  <div className="lock-icon-wrapper">
                    <Lock className="lock-svg" aria-label="Secure Deal Room Lock" />
                  </div>
                </div>

                {/* 3 Pill Chips at Bottom */}
                <div className="pill-chips-row">
                  <div
                    className={`pill-chip ${isVisible ? 'chip-visible' : ''}`}
                    style={{ '--chip-delay': '300ms' }}
                  >
                    <span className="chip-dot" />
                    <span>NDA signed</span>
                  </div>
                  <div
                    className={`pill-chip ${isVisible ? 'chip-visible' : ''}`}
                    style={{ '--chip-delay': '550ms' }}
                  >
                    <span className="chip-dot" />
                    <span>Terms agreed</span>
                  </div>
                  <div
                    className={`pill-chip ${isVisible ? 'chip-visible' : ''}`}
                    style={{ '--chip-delay': '800ms' }}
                  >
                    <span className="chip-dot" />
                    <span>Quote approved</span>
                  </div>
                </div>
              </div>
            </div>

            {/* TILE G: Row 2, Col 3 */}
            <div
              className={`bento-tile tile-g ${isVisible ? 'tile-visible' : ''}`}
              style={{ '--tile-index': 6 }}
            >
              <div className="tile-content tile-split-content">
                <span className="tile-title-top">Invoice score</span>
                <div className="gauge-wrapper">
                  <svg
                    className="gauge-svg"
                    viewBox="0 0 100 100"
                    aria-label="Invoice Score 85 percent"
                  >
                    <circle
                      className="gauge-track"
                      cx="50"
                      cy="50"
                      r={circleRadius}
                    />
                    <circle
                      className="gauge-indicator"
                      cx="50"
                      cy="50"
                      r={circleRadius}
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeOffset}
                    />
                  </svg>
                  <div className="gauge-text">{ringProgress}%</div>
                </div>
                <span className="tile-spacer" aria-hidden="true" />
              </div>
            </div>

            {/* TILE H: Row 3, Col 1 */}
            <div
              className={`bento-tile tile-h ${isVisible ? 'tile-visible' : ''}`}
              style={{ '--tile-index': 7 }}
            >
              <div className="tile-content tile-split-content">
                <span className="tile-title-top">Amount due</span>
                <span className="tile-center-bold currency-text">{formattedAmount}</span>
                <span className="tile-spacer" aria-hidden="true" />
              </div>
            </div>

            {/* TILE I: Row 3, Col 3 */}
            <div
              className={`bento-tile tile-i ${isVisible ? 'tile-visible' : ''}`}
              style={{ '--tile-index': 8 }}
            >
              <div className="tile-content tile-i-content">
                <span className="tile-title-top">Zero manual data entry</span>
                <h4 className="tile-i-main">Automated Invoicing</h4>
                <div className="tile-i-status">
                  <span className="status-dot-pulse" aria-hidden="true" />
                  <span className="status-text">Awaiting payment</span>
                </div>
              </div>
            </div>

            {/* TILE J: Row 3, Col 4 */}
            <div
              className={`bento-tile tile-j ${isVisible ? 'tile-visible' : ''}`}
              style={{ '--tile-index': 9 }}
            >
              <div className="tile-content center-content">
                <button
                  type="button"
                  className="preview-workflow-btn"
                  aria-label="Preview the workflow"
                >
                  <ArrowUpRight className="arrow-icon" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Small Footer Row */}
          <footer className="bento-footer">
            <span className="footer-left">Quote to cash</span>
            <span className="footer-right">4 modules</span>
          </footer>
        </div>
      </div>

      {/* Scoped CSS with container units (cqw), typography clamp, and theme tokens */}
      <style dangerouslySetInnerHTML={{ __html: `
        /* Theme Tokens */
        :root {
          --bento-bg: #000000;
          --bento-frame: #8c8c8c;
          --bento-tile: #1d1d1d;
          --bento-tile-hover: #262626;
          --bento-text: #ffffff;
          --bento-muted: #9a9a9a;
          --bento-hairline: #3a3a3a;
          --bento-accent-green: #34d399;
        }

        /* Light Mode Theme Variant */
        .light,
        [data-theme='light'],
        body.light {
          --bento-bg: #ffffff;
          --bento-frame: #b5b5b5;
          --bento-tile: #efefef;
          --bento-tile-hover: #e2e2e2;
          --bento-text: #111827;
          --bento-muted: #6b7280;
          --bento-hairline: #d1d5db;
          --bento-accent-green: #10b981;
        }

        .font-bento {
          font-family: "Helvetica Neue", Helvetica, Arial, system-ui, -apple-system, sans-serif;
          color: var(--bento-text);
        }

        .bento-section {
          background-color: var(--bento-bg);
          transition: background-color 0.3s ease;
        }

        /* Inline Size Container Query Root */
        .bento-container {
          container-type: inline-size;
          container-name: bento;
        }

        /* 1px Outer Frame with ~2.4% Padding */
        .bento-frame {
          border: 1px solid var(--bento-frame);
          padding: 2.4cqw;
          display: flex;
          flex-direction: column;
          gap: 1.6cqw;
          width: 100%;
          box-sizing: border-box;
          background: transparent;
        }

        /* Desktop Grid: 4 cols (1fr 2fr 2fr 1fr), 3 equal rows, ~0.8% gap, aspect ratio ~1.92:1 */
        .bento-grid {
          display: grid;
          grid-template-columns: 1fr 2fr 2fr 1fr;
          grid-template-rows: repeat(3, 1fr);
          gap: 0.8cqw;
          aspect-ratio: 1.92 / 1;
          width: 100%;
        }

        /* Tiles: Corner radius ~1% of frame width, no borders/shadows/gradients */
        .bento-tile {
          background-color: var(--bento-tile);
          border-radius: max(6px, 1cqw);
          border: none;
          box-shadow: none;
          transition: background-color 0.25s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
          overflow: hidden;
          position: relative;
          opacity: 0;
          transform: translateY(16px);
        }

        .bento-tile:hover {
          background-color: var(--bento-tile-hover);
        }

        /* Staggered Scroll-Triggered Entrance (~80ms apart) */
        .bento-tile.tile-visible {
          opacity: 1;
          transform: translateY(0);
          transition-delay: calc(var(--tile-index, 0) * 80ms);
        }

        /* Grid Area Mapping */
        .tile-a { grid-column: 1 / 2; grid-row: 1 / 2; }
        .tile-b { grid-column: 2 / 3; grid-row: 1 / 2; }
        .tile-c { grid-column: 3 / 4; grid-row: 1 / 2; }
        .tile-d { grid-column: 4 / 5; grid-row: 1 / 3; }
        .tile-e { grid-column: 1 / 2; grid-row: 2 / 3; }
        .tile-f { grid-column: 2 / 3; grid-row: 2 / 4; }
        .tile-g { grid-column: 3 / 4; grid-row: 2 / 3; }
        .tile-h { grid-column: 1 / 2; grid-row: 3 / 4; }
        .tile-i { grid-column: 3 / 4; grid-row: 3 / 4; }
        .tile-j { grid-column: 4 / 5; grid-row: 3 / 4; }

        /* Tile Internal Layout */
        .tile-content {
          width: 100%;
          height: 100%;
          padding: 1.4cqw;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .center-content {
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .tile-split-content {
          justify-content: space-between;
          align-items: center;
          text-align: center;
        }

        .tile-title-top {
          font-size: clamp(11px, 0.95cqw, 14px);
          font-weight: 400;
          color: var(--bento-muted);
          line-height: 1.2;
        }

        .tile-center-bold {
          font-size: clamp(20px, 2.4cqw, 34px);
          font-weight: 700;
          color: var(--bento-text);
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        .tile-spacer {
          height: clamp(11px, 0.95cqw, 14px);
          visibility: hidden;
        }

        /* Tile A Content */
        .tile-a-number {
          font-size: clamp(28px, 3.4cqw, 48px);
          font-weight: 700;
          color: var(--bento-text);
          line-height: 1;
          letter-spacing: -0.03em;
        }
        .tile-a-caption {
          font-size: clamp(11px, 0.95cqw, 14px);
          color: var(--bento-muted);
          margin-top: 0.6cqw;
          font-weight: 400;
          line-height: 1.2;
        }

        /* Tile B Content */
        .tile-b-content {
          justify-content: space-between;
          align-items: flex-start;
          text-align: left;
        }
        .tile-b-heading {
          font-size: clamp(20px, 2.5cqw, 36px);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.02em;
          color: var(--bento-text);
          margin: 0;
        }
        .tile-b-partners {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.4cqw;
          font-size: clamp(11px, 0.9cqw, 13px);
          color: var(--bento-muted);
          font-weight: 400;
        }
        .partner-dot {
          color: var(--bento-hairline);
        }

        /* Tile C Content (Word-by-word fade) */
        .tile-c-content {
          justify-content: center;
          align-items: flex-start;
          text-align: left;
        }
        .tile-c-paragraph {
          font-size: clamp(13px, 1.4cqw, 20px);
          line-height: 1.45;
          font-weight: 400;
          color: var(--bento-text);
          margin: 0;
          letter-spacing: -0.01em;
        }
        .c-word {
          display: inline-block;
          opacity: 0;
          animation: wordFade 0.45s ease forwards;
        }
        @keyframes wordFade {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Tile D (Tall Pipeline) */
        .tile-d-content {
          justify-content: space-between;
        }
        .tile-header-label {
          font-size: clamp(11px, 0.85cqw, 12px);
          color: var(--bento-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 500;
          margin-bottom: 0.5cqw;
        }
        .pipeline-steps {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
          gap: 0.8cqw;
        }
        .pipeline-step {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 0.6cqw;
          border-bottom: 1px solid var(--bento-hairline);
        }
        .pipeline-step:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .step-info {
          display: flex;
          flex-direction: column;
          text-align: left;
          gap: 2px;
        }
        .step-title {
          font-size: clamp(11px, 0.95cqw, 14px);
          font-weight: 600;
          color: var(--bento-text);
          line-height: 1.2;
        }
        .step-sub {
          font-size: clamp(11px, 0.85cqw, 12px);
          color: var(--bento-text);
          opacity: 0.85;
          line-height: 1.2;
        }
        .step-meta {
          font-size: clamp(11px, 0.8cqw, 12px);
          color: var(--bento-muted);
          line-height: 1.2;
        }
        .step-check-circle {
          width: clamp(20px, 1.8cqw, 28px);
          height: clamp(20px, 1.8cqw, 28px);
          border-radius: 50%;
          background: transparent;
          border: 1.5px solid var(--bento-hairline);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
        }
        .step-check-circle.checked {
          background-color: #ffffff;
          border-color: #ffffff;
        }
        .check-svg {
          width: 60%;
          height: 60%;
          fill: none;
          stroke: #000000;
          stroke-width: 3;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 24;
          stroke-dashoffset: 24;
          transition: stroke-dashoffset 0.35s ease 0.1s;
        }
        .step-check-circle.checked .check-svg {
          stroke-dashoffset: 0;
        }
        .step-check-circle.last-step.pulse-ring::after {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid var(--bento-accent-green);
          animation: greenPulse 2s cubic-bezier(0.24, 0, 0.38, 1) infinite;
        }
        @keyframes greenPulse {
          0% { transform: scale(0.9); opacity: 0.9; }
          70% { transform: scale(1.4); opacity: 0; }
          100% { transform: scale(1.4); opacity: 0; }
        }

        /* Tile F (Big with Lock & Ripple Rings) */
        .tile-f-content {
          justify-content: space-between;
          align-items: center;
          text-align: center;
        }
        .lock-ripple-container {
          position: relative;
          width: clamp(70px, 7.5cqw, 120px);
          height: clamp(70px, 7.5cqw, 120px);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: auto;
        }
        .lock-icon-wrapper {
          position: relative;
          z-index: 2;
          width: clamp(38px, 4.2cqw, 64px);
          height: clamp(38px, 4.2cqw, 64px);
          border-radius: 50%;
          background-color: var(--bento-hairline);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--bento-text);
        }
        .lock-svg {
          width: 50%;
          height: 50%;
          stroke-width: 2.2;
        }
        .ripple-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1px solid var(--bento-accent-green);
          pointer-events: none;
          opacity: 0;
          animation: rippleExpand 3s cubic-bezier(0.1, 0.4, 0.2, 1) infinite;
        }
        .ring-2 {
          animation-delay: 1.5s;
        }
        @keyframes rippleExpand {
          0% {
            transform: scale(0.5);
            opacity: 0.8;
          }
          60% {
            opacity: 0.35;
          }
          100% {
            transform: scale(2.1);
            opacity: 0;
          }
        }
        .pill-chips-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.6cqw;
          width: 100%;
        }
        .pill-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.4cqw;
          padding: 0.35cqw 0.75cqw;
          background-color: rgba(255, 255, 255, 0.05);
          border-radius: 9999px;
          font-size: clamp(11px, 0.85cqw, 12px);
          color: var(--bento-text);
          font-weight: 500;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }
        .pill-chip.chip-visible {
          opacity: 1;
          transform: translateY(0);
          transition-delay: var(--chip-delay, 0ms);
        }
        .chip-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--bento-accent-green);
          flex-shrink: 0;
        }

        /* Tile G (Thin Ring Gauge) */
        .gauge-wrapper {
          position: relative;
          width: clamp(70px, 7.5cqw, 110px);
          height: clamp(70px, 7.5cqw, 110px);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .gauge-svg {
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }
        .gauge-track {
          fill: none;
          stroke: var(--bento-hairline);
          stroke-width: 4;
        }
        .gauge-indicator {
          fill: none;
          stroke: var(--bento-accent-green);
          stroke-width: 4;
          stroke-linecap: round;
          transition: stroke-dashoffset 1.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .gauge-text {
          position: absolute;
          font-size: clamp(18px, 2.2cqw, 30px);
          font-weight: 700;
          color: var(--bento-text);
          letter-spacing: -0.02em;
        }

        /* Tile H (Currency count-up) */
        .currency-text {
          font-variant-numeric: tabular-nums;
        }

        /* Tile I (Automated Invoicing) */
        .tile-i-content {
          justify-content: space-between;
          align-items: center;
          text-align: center;
        }
        .tile-i-main {
          font-size: clamp(16px, 1.85cqw, 26px);
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--bento-text);
          margin: 0;
        }
        .tile-i-status {
          display: inline-flex;
          align-items: center;
          gap: 0.5cqw;
          font-size: clamp(11px, 0.9cqw, 13px);
          color: var(--bento-muted);
        }
        .status-dot-pulse {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: var(--bento-accent-green);
          animation: dotBlink 1.8s ease-in-out infinite;
        }
        @keyframes dotBlink {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }

        /* Tile J (Interactive Preview Button) */
        .preview-workflow-btn {
          width: clamp(48px, 4.8cqw, 72px);
          height: clamp(48px, 4.8cqw, 72px);
          border-radius: 50%;
          border: 1.5px solid var(--bento-text);
          background: transparent;
          color: var(--bento-text);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          outline: none;
        }
        .preview-workflow-btn:focus-visible {
          box-shadow: 0 0 0 3px var(--bento-accent-green);
        }
        .preview-workflow-btn:hover {
          background-color: #ffffff;
          border-color: #ffffff;
          color: #000000;
        }
        .preview-workflow-btn .arrow-icon {
          width: 48%;
          height: 48%;
          transition: transform 0.3s ease;
        }
        .preview-workflow-btn:hover .arrow-icon {
          transform: rotate(-45deg);
        }

        /* Bento Frame Footer */
        .bento-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: clamp(11px, 0.85cqw, 13px);
          color: var(--bento-muted);
          font-weight: 400;
          letter-spacing: 0.02em;
          padding-top: 0.4cqw;
        }

        /* RESPONSIVE SPECIFICATION: Under 760px */
        @container bento (max-width: 760px) {
          .bento-grid {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: auto;
            aspect-ratio: auto;
            gap: 1.5cqw;
          }

          /* Spans: B, C, D, F, G and I span 2 columns; D and F also span 2 rows */
          .tile-a { grid-column: 1 / 2; grid-row: auto; min-height: 120px; }
          .tile-e { grid-column: 2 / 3; grid-row: auto; min-height: 120px; }
          .tile-b { grid-column: 1 / 3; grid-row: auto; min-height: 140px; }
          .tile-c { grid-column: 1 / 3; grid-row: auto; min-height: 130px; }
          .tile-d { grid-column: 1 / 3; grid-row: span 2; min-height: 280px; }
          .tile-f { grid-column: 1 / 3; grid-row: span 2; min-height: 260px; }
          .tile-g { grid-column: 1 / 3; grid-row: auto; min-height: 150px; }
          .tile-h { grid-column: 1 / 2; grid-row: auto; min-height: 120px; }
          .tile-j { grid-column: 2 / 3; grid-row: auto; min-height: 120px; }
          .tile-i { grid-column: 1 / 3; grid-row: auto; min-height: 140px; }

          .tile-content {
            padding: 4cqw;
          }
          .bento-frame {
            padding: 4cqw;
            gap: 3cqw;
          }
        }

        /* Fallback for Media Query < 760px */
        @media (max-width: 760px) {
          .bento-grid {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: auto;
            aspect-ratio: auto;
            gap: 10px;
          }
          .tile-a { grid-column: 1 / 2; min-height: 120px; }
          .tile-e { grid-column: 2 / 3; min-height: 120px; }
          .tile-b { grid-column: 1 / 3; min-height: 140px; }
          .tile-c { grid-column: 1 / 3; min-height: 130px; }
          .tile-d { grid-column: 1 / 3; grid-row: span 2; min-height: 280px; }
          .tile-f { grid-column: 1 / 3; grid-row: span 2; min-height: 260px; }
          .tile-g { grid-column: 1 / 3; min-height: 150px; }
          .tile-h { grid-column: 1 / 2; min-height: 120px; }
          .tile-j { grid-column: 2 / 3; min-height: 120px; }
          .tile-i { grid-column: 1 / 3; min-height: 140px; }

          .tile-content {
            padding: 16px;
          }
          .bento-frame {
            padding: 16px;
            gap: 12px;
          }
        }

        /* Prefers-reduced-motion: Instant Final State */
        @media (prefers-reduced-motion: reduce) {
          .bento-tile {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
          .c-word {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }
          .ripple-ring {
            animation: none !important;
            display: none !important;
          }
          .step-check-circle.last-step.pulse-ring::after {
            animation: none !important;
            display: none !important;
          }
          .status-dot-pulse {
            animation: none !important;
          }
          .pill-chip {
            opacity: 1 !important;
            transform: none !important;
            transition: none !important;
          }
          .gauge-indicator {
            transition: none !important;
          }
          .check-svg {
            stroke-dashoffset: 0 !important;
            transition: none !important;
          }
        }
      ` }} />
    </section>
  );
};

export default FeatureShowcase;
