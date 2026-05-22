"use client";

import { motion } from "framer-motion";

type Experience = {
  role: string;
  company: string;
  companyDetail?: string;
  period: string;
  current?: boolean;
  bullets: string[];
};

const experiences: Experience[] = [
  {
    role: "Document Review Analyst",
    company: "Certta.ai",
    companyDetail: "Prevenção a Fraudes",
    period: "Jul 2024 – Atual",
    current: true,
    bullets: [
      "Análise e verificação documental assistida por Inteligência Artificial, combinando inspeção técnica com modelos automatizados.",
      "Identificação de padrões de fraude e produção de relatórios analíticos com insights operacionais para o time de risco.",
      "Construção de fluxos de investigação que reduzem tempo de triagem e aumentam a precisão das decisões.",
    ],
  },
  {
    role: "Operador de Suporte Técnico",
    company: "IBI Telecom",
    period: "Jun 2024 – Nov 2024",
    bullets: [
      "Diagnóstico remoto de redes, conectividade e equipamentos de cliente, com foco em resolução na primeira interação.",
      "Documentação de chamados e identificação de falhas recorrentes para escalonamento a times de engenharia.",
    ],
  },
  {
    role: "Mobilizador Social",
    company: "Synergia Consultoria",
    period: "Mai 2022 – Nov 2023",
    bullets: [
      "Elaboração de relatórios técnicos e consolidação de dados em planilhas avançadas no Excel.",
      "Cruzamento de informações de campo para produção de indicadores usados em decisões de projeto.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experiencia" className="section border-t border-border">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-4"
        >
          <span className="eyebrow">Experiência</span>
          <h2 className="section-title max-w-3xl text-balance">
            Trajetória prática — da operação de campo à análise assistida por IA.
          </h2>
        </motion.div>

        <div className="relative mt-16">
          {/* Vertical line */}
          <div
            aria-hidden
            className="absolute left-[11px] top-2 bottom-2 w-px bg-border md:left-[15px]"
          />

          <ol className="space-y-10 md:space-y-12">
            {experiences.map((exp, i) => (
              <motion.li
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                className="relative pl-10 md:pl-16"
              >
                {/* Dot */}
                <div className="absolute left-0 top-1.5 flex h-[23px] w-[23px] items-center justify-center md:left-0 md:h-[31px] md:w-[31px]">
                  <span
                    className={`relative inline-flex h-3 w-3 items-center justify-center rounded-full ${
                      exp.current ? "bg-accent" : "bg-foreground"
                    }`}
                  >
                    {exp.current && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    )}
                  </span>
                </div>

                <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-border-strong md:p-7">
                  <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                    <div>
                      <h3 className="font-display text-[19px] font-semibold leading-tight tracking-tight text-foreground md:text-[20px]">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-[14.5px] text-muted-foreground">
                        <span className="font-medium text-foreground">{exp.company}</span>
                        {exp.companyDetail && (
                          <>
                            <span className="mx-1.5">·</span>
                            {exp.companyDetail}
                          </>
                        )}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-[11.5px] uppercase tracking-[0.16em] text-muted-foreground">
                      {exp.current && (
                        <span className="inline-flex h-1.5 w-1.5 animate-pulse-dot rounded-full bg-emerald-500" />
                      )}
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-[14.5px] leading-relaxed text-muted-foreground text-pretty">
                    {exp.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-2 inline-block h-px w-3 shrink-0 bg-border-strong"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
