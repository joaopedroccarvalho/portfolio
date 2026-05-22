"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  Code2,
  Database,
  GitBranch,
  LineChart,
  Sparkles,
  Zap,
} from "lucide-react";

type Item = { label: string; icon?: React.ComponentType<{ className?: string }> };

const rowA: Item[] = [
  { label: "Python", icon: Code2 },
  { label: "SQL", icon: Database },
  { label: "Pandas" },
  { label: "Power BI", icon: LineChart },
  { label: "scikit-learn", icon: Brain },
  { label: "PyTorch", icon: Brain },
  { label: "Plotly", icon: BarChart3 },
  { label: "NumPy" },
  { label: "MLflow", icon: Sparkles },
  { label: "SHAP" },
  { label: "Streamlit" },
  { label: "Deep Learning", icon: Sparkles },
  { label: "DAX" },
  { label: "Jupyter" },
  { label: "SQLite", icon: Database },
  { label: "ETL" },
];

const rowB: Item[] = [
  { label: "React", icon: Code2 },
  { label: "TypeScript" },
  { label: ".NET" },
  { label: "C#" },
  { label: "Next.js", icon: Zap },
  { label: "Node.js" },
  { label: "REST API" },
  { label: "Git", icon: GitBranch },
  { label: "MongoDB", icon: Database },
  { label: "React Native" },
  { label: "Tailwind CSS" },
  { label: "ASP.NET" },
];

function Row({ items, reverse = false }: { items: Item[]; reverse?: boolean }) {
  const track = [...items, ...items];
  return (
    <div className="group flex overflow-hidden motion-reduce:overflow-visible">
      <div
        className={`flex min-w-max items-center gap-3 py-2 group-hover:[animation-play-state:paused] motion-reduce:animate-none ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {track.map((item, i) => {
          const Icon = item.icon;
          return (
            <span
              key={`${item.label}-${i}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-4 py-2 font-display text-[14px] font-medium text-foreground transition-colors hover:border-border-strong"
            >
              {Icon && (
                <span className="text-accent">
                  <Icon className="h-3.5 w-3.5" />
                </span>
              )}
              {item.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function TechMarquee() {
  return (
    <section
      aria-label="Tecnologias em destaque"
      className="relative border-y border-border bg-surface/40 py-10 md:py-12"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-[linear-gradient(to_right,hsl(var(--background)),transparent)] md:w-32"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-[linear-gradient(to_left,hsl(var(--background)),transparent)] md:w-32"
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col gap-3"
      >
        <Row items={rowA} />
        <Row items={rowB} reverse />
      </motion.div>
    </section>
  );
}
