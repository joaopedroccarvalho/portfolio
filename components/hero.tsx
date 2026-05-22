"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Download, Database, Code2, BarChart3, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

const headline = [
  { text: "Transformo", accent: false },
  { text: "dados", accent: true },
  { text: "em decisões", accent: false },
  { text: "e", accent: false },
  { text: "código", accent: true },
  { text: "em soluções.", accent: false },
];

const headlineContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const headlineWord = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const visualTiles = [
  { icon: BarChart3, title: "Insights", body: "Análise exploratória e narrativa de dados" },
  { icon: Database, title: "SQL & ETL", body: "Pipelines, CTEs e Window Functions" },
  { icon: Cpu, title: "Machine Learning", body: "Classificação e previsão com scikit-learn" },
  { icon: Code2, title: "Full Stack", body: "React, .NET e TypeScript" },
];

function SpotlightGrid() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const springX = useSpring(x, { stiffness: 180, damping: 22 });
  const springY = useSpring(y, { stiffness: 180, damping: 22 });

  const background = useTransform(
    [springX, springY],
    ([lx, ly]) =>
      `radial-gradient(260px circle at ${lx}px ${ly}px, hsl(var(--accent) / 0.22), transparent 65%)`
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };
  const handleLeave = () => {
    x.set(-300);
    y.set(-300);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
      className="relative lg:justify-self-end"
    >
      <div
        aria-hidden
        className="absolute -inset-4 -z-10 rounded-[2rem] border border-border bg-surface/40"
      />

      {/* Spotlight overlay */}
      <motion.div
        aria-hidden
        style={{ background }}
        className="pointer-events-none absolute -inset-4 -z-[5] rounded-[2rem] opacity-80 transition-opacity"
      />

      <div className="relative grid grid-cols-2 gap-3 p-1">
        {visualTiles.map((tile, i) => (
          <motion.div
            key={tile.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 + i * 0.08, ease: "easeOut" }}
            whileHover={{ y: -5 }}
            className={`group relative flex h-40 flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-subtle transition-colors hover:border-border-strong sm:h-48 ${
              i === 1 ? "animate-float-gentle" : ""
            } ${i === 2 ? "animate-float-gentle [animation-delay:-2s]" : ""}`}
          >
            {/* Subtle per-tile hover sheen */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 -top-[1px] h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, hsl(var(--accent)) 50%, transparent 100%)",
              }}
            />

            <div className="flex items-center justify-between">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-accent transition-colors group-hover:border-accent/50 group-hover:bg-accent/10">
                <tile.icon className="h-4 w-4" />
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
                0{i + 1}
              </span>
            </div>
            <div>
              <p className="font-display text-[15px] font-semibold text-foreground">
                {tile.title}
              </p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                {tile.body}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      {/* Decorative background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-dots mask-fade-edges opacity-70"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 9, ease: "easeInOut", repeat: Infinity }}
        className="pointer-events-none absolute -left-24 top-24 h-64 w-64 rounded-full bg-accent/5 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 11, ease: "easeInOut", repeat: Infinity, delay: 1.5 }}
        className="pointer-events-none absolute -right-16 top-60 h-72 w-72 rounded-full bg-accent/5 blur-3xl"
      />

      <div className="container-tight relative">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
          {/* Left column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 px-3 py-1.5 text-[12.5px] font-medium text-muted-foreground backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-emerald-500" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Disponível para novas oportunidades
            </motion.div>

            <motion.h1
              variants={headlineContainer}
              initial="hidden"
              animate="show"
              className="mt-8 font-display text-display-xl font-semibold tracking-tight text-foreground text-balance"
            >
              {headline.map((word, i) => (
                <motion.span
                  key={`${word.text}-${i}`}
                  variants={headlineWord}
                  className="inline-block pr-3"
                >
                  {word.accent ? (
                    <span className="relative inline-block">
                      <span className="relative z-10 text-foreground">{word.text}</span>
                      <motion.span
                        aria-hidden
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.7, delay: 1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-x-0 bottom-1.5 -z-0 h-[10px] origin-left bg-accent/25 md:bottom-2 md:h-3"
                      />
                    </span>
                  ) : (
                    word.text
                  )}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
              className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted-foreground md:text-[18px]"
            >
              Analista de Dados & Desenvolvedor Full Stack. Crio pipelines,
              dashboards e aplicações com{" "}
              <span className="font-mono text-[0.92em] text-foreground">Python</span>,{" "}
              <span className="font-mono text-[0.92em] text-foreground">SQL</span>,{" "}
              <span className="font-mono text-[0.92em] text-foreground">Power BI</span>,{" "}
              <span className="font-mono text-[0.92em] text-foreground">React</span> e{" "}
              <span className="font-mono text-[0.92em] text-foreground">.NET</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.85, ease: "easeOut" }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Button asChild size="lg" variant="primary" className="group">
                <Link href="#projetos">
                  Ver projetos
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="group">
                <a href="/JoaoPedro-CV.pdf" download="JoaoPedro-CV.pdf">
                  <Download className="transition-transform duration-300 group-hover:translate-y-0.5" />
                  Download CV
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] text-muted-foreground"
            >
              <span className="font-mono uppercase tracking-[0.18em]">
                PUC Minas · ADS
              </span>
            </motion.div>
          </div>

          {/* Right column: visual grid with spotlight */}
          <SpotlightGrid />
        </div>
      </div>
    </section>
  );
}
