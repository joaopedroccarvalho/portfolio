"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight } from "lucide-react";

type Certification = {
  slug: string;
  title: string;
  institution: string;
  year: string;
  badge: string;
  image: string;
};

const certifications: Certification[] = [
  {
    slug: "b7web-fullstack",
    title: "Pacote Fullstack — Desenvolvimento Web",
    institution: "B7Web",
    year: "2025",
    badge: "B7",
    image: "/certs/b7web-fullstack.png",
  },
  {
    slug: "dsa-powerbi",
    title: "Power BI para BI e Data Science",
    institution: "Data Science Academy",
    year: "2024",
    badge: "DSA",
    image: "/certs/dsa-powerbi.png",
  },
  {
    slug: "ibm-data-analyst",
    title: "IBM Data Analyst Professional Certificate",
    institution: "IBM · Coursera",
    year: "2025",
    badge: "IBM",
    image: "/certs/ibm-data-analyst.png",
  },
  {
    slug: "dsa-python",
    title: "Fundamentos de Python — Do Básico a Aplicações de IA",
    institution: "Data Science Academy",
    year: "2025",
    badge: "DSA",
    image: "/certs/dsa-python.png",
  },
];

function CertCard({ cert }: { cert: Certification }) {
  const [errored, setErrored] = React.useState(false);

  return (
    <article className="group flex h-full w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-border-strong sm:w-[320px]">
      {/* Image slot */}
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-surface">
        {/* Decorative placeholder — stays behind the image; visible if the file is missing */}
        <div
          aria-hidden
          className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-surface"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            {cert.badge}
          </span>
          <span className="mt-2 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-accent">
            <Award className="h-4 w-4" />
          </span>
          <span className="mt-3 max-w-[80%] text-center text-[11px] text-muted-foreground">
            Certificado
          </span>
        </div>

        {/* Image — always visible on top; only hidden if the request actually fails */}
        {!errored && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={cert.image}
            alt={`Certificado ${cert.title}`}
            decoding="async"
            loading="lazy"
            onError={() => setErrored(true)}
            className="absolute inset-0 z-10 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            <Award className="h-3 w-3 text-accent" />
            {cert.badge}
          </span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
            {cert.year}
          </span>
        </div>
        <h3 className="min-h-[3.75rem] font-display text-[15px] font-semibold leading-snug tracking-tight text-foreground text-balance line-clamp-3">
          {cert.title}
        </h3>
        <p className="mt-auto text-[12.5px] text-muted-foreground">
          {cert.institution}
        </p>
      </div>
    </article>
  );
}

function ArrowButton({
  direction,
  onClick,
  disabled,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  disabled?: boolean;
}) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Certificação anterior" : "Próxima certificação"}
      className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-subtle-md backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-border-strong hover:bg-background disabled:pointer-events-none disabled:opacity-40"
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}

export function Certifications() {
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const [paused, setPaused] = React.useState(false);

  // Duplicate list to enable seamless infinite scroll
  const track = React.useMemo(() => [...certifications, ...certifications], []);

  // Continuous auto-scroll loop via rAF
  React.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    let last = performance.now();
    const speed = 32; // px/s — slow and cinematic

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (!paused && el) {
        el.scrollLeft += (speed * dt) / 1000;
        // When we've scrolled past the first copy, jump back seamlessly
        const half = el.scrollWidth / 2;
        if (el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  const step = () => {
    const el = scrollerRef.current;
    if (!el) return 0;
    const card = el.querySelector<HTMLElement>("article");
    if (!card) return 320;
    const gap = 32; // gap-8
    return card.offsetWidth + gap;
  };

  const scrollBy = (dir: "prev" | "next") => {
    const el = scrollerRef.current;
    if (!el) return;
    const s = step();
    // Pause auto-scroll briefly to avoid fighting the user's intent
    setPaused(true);
    window.setTimeout(() => setPaused(false), 1800);

    const target = el.scrollLeft + (dir === "next" ? s : -s);
    const half = el.scrollWidth / 2;
    // Wrap around seamlessly when going past either edge
    if (target < 0) {
      el.scrollLeft += half;
    } else if (target >= half) {
      el.scrollLeft -= half;
    }
    el.scrollBy({ left: dir === "next" ? s : -s, behavior: "smooth" });
  };

  return (
    <section id="certificacoes" className="section border-t border-border">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-4"
        >
          <span className="eyebrow">Certificações</span>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="section-title max-w-2xl text-balance">
              Formação contínua, validada por instituições de referência.
            </h2>
            <p className="max-w-md text-[15px] text-muted-foreground text-pretty">
              Investimento constante em estudo formal — da fundação em Excel à
              especialização em dados pela IBM.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Carousel — full bleed, auto-scrolling + manual arrows */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative mt-14"
        aria-label="Carrossel de certificações"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {/* Edge fades */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-20 bg-[linear-gradient(to_right,hsl(var(--background)),transparent)] sm:w-28"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-20 bg-[linear-gradient(to_left,hsl(var(--background)),transparent)] sm:w-28"
        />

        {/* Arrow buttons */}
        <div className="pointer-events-none absolute inset-y-0 left-3 z-30 flex items-center sm:left-6">
          <ArrowButton direction="prev" onClick={() => scrollBy("prev")} />
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-3 z-30 flex items-center sm:right-6">
          <ArrowButton direction="next" onClick={() => scrollBy("next")} />
        </div>

        {/* Scroller */}
        <div
          ref={scrollerRef}
          className="no-scrollbar flex gap-8 overflow-x-auto scroll-smooth px-4 py-3 sm:px-8"
          style={{ scrollbarWidth: "none" }}
        >
          {track.map((cert, i) => (
            <CertCard key={`${cert.slug}-${i}`} cert={cert} />
          ))}
        </div>
      </motion.div>

      {/* Hint */}
      <div className="container-tight mt-6 flex items-center justify-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">
        <span className="inline-block h-px w-6 bg-border" />
        use as setas ou passe o mouse para pausar
        <span className="inline-block h-px w-6 bg-border" />
      </div>
    </section>
  );
}
