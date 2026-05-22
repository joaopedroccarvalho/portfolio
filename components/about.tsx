"use client";

import Image from "next/image";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import * as React from "react";

const stats: { value: string; suffix?: string; numeric?: number; label: string }[] = [
  { value: "2", suffix: "+", numeric: 2, label: "Anos de experiência" },
  { value: "4", numeric: 4, label: "Certificações" },
  { value: "5", numeric: 5, label: "Projetos de portfólio" },
  { value: "10", suffix: "+", numeric: 10, label: "Tecnologias dominadas" },
];

function AnimatedNumber({ value }: { value: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 55, damping: 16, mass: 1 });
  const rounded = useTransform(spring, (latest) => Math.round(latest).toString());
  const [text, setText] = React.useState("0");

  React.useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);

  React.useEffect(() => {
    const unsub = rounded.on("change", (v) => setText(v));
    return () => unsub();
  }, [rounded]);

  return <span ref={ref}>{text}</span>;
}

export function About() {
  return (
    <section id="sobre" className="section border-t border-border">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col gap-4"
        >
          <span className="eyebrow">Sobre mim</span>
          <h2 className="section-title max-w-3xl text-balance">
            Engenharia de software + pensamento analítico, na mesma cabeça.
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:gap-16 lg:items-start">
          {/* Profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[320px] lg:mx-0"
          >
            <div className="relative aspect-square">
              {/* Rotating ring */}
              <motion.div
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 28, ease: "linear", repeat: Infinity }}
                className="absolute inset-0 rounded-full border border-dashed border-border-strong"
              />
              {/* Static inner ring */}
              <div
                aria-hidden
                className="absolute inset-[14px] rounded-full border border-border"
              />
              {/* Photo */}
              <div className="absolute inset-[22px] overflow-hidden rounded-full border border-border-strong bg-surface shadow-subtle-md">
                <Image
                  src="/perfil.png"
                  alt="Foto de João Pedro Campos Carvalho"
                  fill
                  sizes="(max-width: 1024px) 320px, 288px"
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating badge: status */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 shadow-subtle"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-emerald-500" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground">
                  Disponível
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="space-y-5 text-[16.5px] leading-relaxed text-muted-foreground md:text-[17px] text-pretty"
          >
            <p>
              Me chamo{" "}
              <span className="text-foreground">João Pedro Campos Carvalho</span>.
              Sou graduado em Análise e Desenvolvimento de Sistemas pela{" "}
              <span className="text-foreground">PUC Minas</span> e comecei minha
              trajetória escrevendo código para a web — HTML, CSS, JavaScript e,
              depois, React e .NET.
            </p>
            <p>
              Em paralelo, descobri que o que mais me movia não era só construir
              interfaces, mas responder perguntas com dados. De lá pra cá,
              mergulhei em <span className="text-foreground">Python</span>,{" "}
              <span className="text-foreground">SQL</span>,{" "}
              <span className="text-foreground">Power BI</span> e{" "}
              <span className="text-foreground">Machine Learning</span>, e passei
              a combinar as duas frentes: a disciplina de quem projeta sistemas
              com a curiosidade de quem investiga números.
            </p>
            <p>
              Sou certificado em{" "}
              <span className="text-foreground">Data Analytics pela IBM</span> e
              em Fundamentos de Python e Power BI pela Data Science Academy.
              Hoje atuo com prevenção a fraudes documentais e toco projetos
              pessoais e acadêmicos — de análise de dados end-to-end a sistemas
              full stack para clientes reais.
            </p>
          </motion.div>
        </div>

        {/* Stats row, full-width under the two-column grid */}
        <div className="mt-14 grid grid-cols-2 gap-3 lg:mt-16 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              whileHover={{ y: -3 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-colors hover:border-border-strong sm:p-6"
            >
              <span className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-[2.75rem]">
                {typeof stat.numeric === "number" ? (
                  <AnimatedNumber value={stat.numeric} />
                ) : (
                  stat.value
                )}
                {stat.suffix && <span className="text-accent">{stat.suffix}</span>}
              </span>
              <span className="mt-6 block text-[13px] uppercase tracking-[0.14em] text-muted-foreground">
                {stat.label}
              </span>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
