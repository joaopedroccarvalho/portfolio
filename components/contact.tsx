"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/lib/utils";

type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

const links: ContactLink[] = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/joaopedroccarvalho",
    href: siteConfig.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/joaopedroccarvalho",
    href: siteConfig.github,
    icon: Github,
  },
];

export function Contact() {
  return (
    <section id="contato" className="section border-t border-border">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6"
        >
          <span className="eyebrow">Contato</span>
          <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02] tracking-tight text-foreground text-balance">
            Vamos conversar?
          </h2>
          <p className="max-w-2xl text-[17px] leading-relaxed text-muted-foreground text-pretty">
            Estou aberto a oportunidades em{" "}
            <span className="text-foreground">Análise de Dados</span> e{" "}
            <span className="text-foreground">Desenvolvimento</span>. Se você
            está construindo algo interessante com dados ou código, eu quero
            ouvir.
          </p>
        </motion.div>

        <div className="mt-14 overflow-hidden rounded-3xl border border-border">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer noopener" : undefined}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`group relative flex items-center justify-between gap-6 bg-card px-6 py-6 transition-colors hover:bg-surface sm:px-8 sm:py-8 ${
                i < links.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="flex min-w-0 items-center gap-5 sm:gap-7">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-foreground transition-colors group-hover:border-border-strong sm:h-12 sm:w-12">
                  <link.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">
                    {link.label}
                  </span>
                  <span className="mt-1 truncate font-display text-[1.1rem] font-medium text-foreground sm:text-[1.3rem]">
                    {link.value}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground sm:h-6 sm:w-6" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
