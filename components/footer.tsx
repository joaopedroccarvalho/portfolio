"use client";

import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/lib/utils";

const socials = [
  { href: siteConfig.github, icon: Github, label: "GitHub" },
  { href: siteConfig.linkedin, icon: Linkedin, label: "LinkedIn" },
  { href: `mailto:${siteConfig.email}`, icon: Mail, label: "Email" },
];

const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#projetos", label: "Projetos" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#certificacoes", label: "Certificações" },
  { href: "#contato", label: "Contato" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="container-tight py-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Link
              href="#top"
              className="inline-flex items-center gap-2 font-display text-[15px] font-semibold tracking-tight"
            >
              <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-surface text-[12px] font-semibold text-foreground">
                JP
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              João Pedro
            </Link>
            <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
              Analista de Dados & Desenvolvedor Full Stack. Baseado em Itabira,
              MG — disponível pra trabalhar de onde for preciso.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer noopener" : undefined}
                aria-label={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/60 text-muted-foreground transition-all hover:border-border-strong hover:bg-surface hover:text-foreground"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 font-mono text-[11.5px] uppercase tracking-[0.16em] text-muted-foreground md:flex-row md:items-center">
          <span>© {year} João Pedro Campos Carvalho</span>
          <span>Feito com Next.js · Tailwind · Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
