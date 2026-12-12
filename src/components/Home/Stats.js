import React, { useEffect, useState } from "react";
import { useInView } from "../Reveal";

const STATS = [
  { value: 2.5, decimals: 1, suffix: "+", label: "Years building production backends" },
  { value: 1610, suffix: "", label: "Codeforces max rating (Expert)" },
  { value: 40, suffix: "%", label: "Less manual QC effort via multi-agent AI" },
  { value: 85, suffix: "%", label: "Test coverage driven on eBRx" },
];

function CountUp({ value, decimals = 0, suffix, start }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!start) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value);
      return undefined;
    }
    const duration = 1400;
    const begin = performance.now();
    let frame;
    const tick = (now) => {
      const t = Math.min((now - begin) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCurrent(value * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  return (
    <span className="stat-value">
      {current.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function Stats() {
  const [ref, visible] = useInView({ threshold: 0.3 });

  return (
    <div ref={ref} className="stats-grid">
      {STATS.map((stat, i) => (
        <div
          key={stat.label}
          className={`stat-tile reveal ${visible ? "reveal-visible" : ""}`}
          style={{ transitionDelay: `${i * 90}ms` }}
        >
          <CountUp {...stat} start={visible} />
          <span className="stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

export default Stats;
