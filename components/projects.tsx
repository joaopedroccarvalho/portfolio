"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import {
  BicoPreview,
  ChurnMLPreview,
  HolyHotDogPreview,
  OlistPreview,
  SupplyChainPreview,
} from "@/components/project-preview";
import { Badge } from "@/components/ui/badge";

type Project = {
  id: string;
  category: string;
  title: string;
  description: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  links: { github: string; live?: string };
  preview: React.ComponentType;
  year: string;
};

const projects: Project[] = [
  {
    id: "olist",
    category: "Análise de Dados",
    title: "Análise de E-Commerce Brasileiro · Olist",
    description:
      "Análise exploratória completa de um e-commerce brasileiro com mais de 100 mil pedidos. Limpeza e unificação de 9 tabelas relacionais, criação de visualizações interativas e identificação de que o tempo de entrega é o principal fator de satisfação do cliente.",
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Plotly",
      "Matplotlib",
      "Seaborn",
      "SQL",
      "SQLite",
      "Git",
    ],
    metrics: [
      { value: "100k+", label: "Pedidos analisados" },
      { value: "9", label: "Tabelas unificadas" },
      { value: "8", label: "Análises exploratórias" },
      { value: "115k", label: "Registros finais" },
    ],
    links: {
      github: "https://github.com/joaopedroccarvalho/projeto-ecommerce-olist",
    },
    preview: OlistPreview,
    year: "2025",
  },
  {
    id: "supply-chain",
    category: "Supply Chain + ML",
    title: "Supply Chain Analytics & Machine Learning",
    description:
      "Pipeline completo de dados de uma operação logística global: ETL automatizado, banco de dados SQLite, SQL avançado com CTEs e Window Functions, modelo de Machine Learning para previsão de atrasos em entregas (70,8% de acurácia) e dashboard interativo em Power BI.",
    stack: [
      "Python",
      "Pandas",
      "scikit-learn",
      "SQL",
      "SQLite",
      "Power BI",
      "Plotly",
      "Git",
    ],
    metrics: [
      { value: "180k", label: "Registros processados" },
      { value: "70,8%", label: "Acurácia do modelo ML" },
      { value: "5", label: "Mercados globais" },
      { value: "Power BI", label: "Dashboard interativo" },
    ],
    links: {
      github: "https://github.com/joaopedroccarvalho/projeto-supply-chain",
    },
    preview: SupplyChainPreview,
    year: "2025",
  },
  {
    id: "churn-mlops",
    category: "Machine Learning + MLOps",
    title: "Previsão de Churn · ML, Deep Learning e MLOps",
    description:
      "Pipeline completo de Machine Learning para prever cancelamento de clientes em telecom (Telco Churn · 7.043 clientes, 26,5% de churn). Análise estatística com testes t e qui-quadrado, balanceamento com SMOTE, comparação de 4 modelos (Logistic, Random Forest, Gradient Boosting e rede neural em PyTorch), otimização com GridSearchCV (270 combinações), explicabilidade com SHAP, tracking de experimentos com MLflow e deploy em Streamlit Cloud. Insight de negócio: contrato mensal cancela 15× mais que contrato de 2 anos (42,7% vs 2,8%).",
    stack: [
      "Python",
      "Pandas",
      "scikit-learn",
      "imbalanced-learn",
      "PyTorch",
      "MLflow",
      "SHAP",
      "Streamlit",
      "Jupyter",
      "Git",
    ],
    metrics: [
      { value: "77,7%", label: "Acurácia (GBoost)" },
      { value: "0,819", label: "AUC-ROC" },
      { value: "270", label: "Combinações testadas" },
      { value: "Streamlit", label: "App em produção" },
    ],
    links: {
      github: "https://github.com/joaopedroccarvalho/projeto-churn-mlops",
    },
    preview: ChurnMLPreview,
    year: "2025",
  },
  {
    id: "holy-hot-dog",
    category: "Desenvolvimento Full Stack",
    title: "Holy Hot Dog · Sistema de Gestão para Hot Dogaria",
    description:
      "Sistema de gestão completo desenvolvido para um cliente real durante o projeto de extensão da PUC Minas. A aplicação gerencia pedidos, controla estoque, exibe cardápio digital e gera relatórios de vendas — substituindo processos manuais por uma solução digital integrada. Desenvolvido em equipe de 5 pessoas seguindo metodologia ágil.",
    stack: ["React", "C#", "ASP.NET", "SQL Server", "Git", "GitHub"],
    metrics: [
      { value: "Cliente real", label: "Projeto de extensão" },
      { value: "4", label: "Módulos integrados" },
      { value: "5", label: "Pessoas · ágil" },
      { value: "PUC Minas", label: "Extensão acadêmica" },
    ],
    links: {
      github:
        "https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2025-2-e5-proj-empext-t4-g3-holy-hot-dog",
    },
    preview: HolyHotDogPreview,
    year: "2025",
  },
  {
    id: "bico",
    category: "Desenvolvimento Full Stack",
    title: "Bico · Marketplace de Serviços",
    description:
      "Plataforma distribuída que conecta clientes a prestadores de serviços diversos. Cadastro de profissionais com portfólio, busca e filtro, agendamento, avaliações e pagamento integrado. Backend em .NET Core MVC com APIs REST em C#, MongoDB como banco não relacional, app mobile multiplataforma em React Native e frontend web em JavaScript, HTML e CSS. Projeto acadêmico da PUC Minas em equipe de 5 pessoas.",
    stack: [
      "C#",
      ".NET Core MVC",
      "MongoDB",
      "React Native",
      "JavaScript",
      "HTML",
      "CSS",
      "REST API",
      "Git",
    ],
    metrics: [
      { value: "Web + Mobile", label: "Multiplataforma" },
      { value: "6", label: "Módulos funcionais" },
      { value: "5", label: "Pessoas na equipe" },
      { value: "Distribuída", label: "Arquitetura" },
    ],
    links: {
      github:
        "https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2025-1-e4-proj-dad-t2-projeto-bico",
    },
    preview: BicoPreview,
    year: "2025",
  },
];

export function Projects() {
  return (
    <section id="projetos" className="section border-t border-border">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-4"
        >
          <span className="eyebrow">Projetos</span>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="section-title max-w-2xl text-balance">
              Cada projeto é uma história completa — do problema ao insight.
            </h2>
            <p className="max-w-md text-[15px] text-muted-foreground text-pretty">
              Dois estudos end-to-end que atravessam coleta, limpeza, análise,
              modelagem e entrega — publicados integralmente no GitHub.
            </p>
          </div>
        </motion.div>

        <div className="mt-16 flex flex-col gap-8 md:gap-12">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-border-strong"
            >
              <div className="grid gap-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
                {/* Preview */}
                <div className="relative aspect-[16/10] border-b border-border lg:aspect-auto lg:border-b-0 lg:border-r">
                  <project.preview />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-6 p-7 sm:p-9 lg:p-10">
                  <div className="flex items-center justify-between">
                    <Badge variant="accent">{project.category}</Badge>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      0{i + 1} / {project.year}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-[1.75rem] font-semibold leading-tight tracking-tight text-foreground text-balance md:text-[1.95rem]">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-muted-foreground text-pretty">
                      {project.description}
                    </p>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex min-w-0 flex-col rounded-xl border border-border bg-surface px-4 py-3.5"
                      >
                        <div className="font-display text-[16px] font-semibold leading-tight tracking-tight text-foreground">
                          {m.value}
                        </div>
                        <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-full border border-border bg-surface px-2.5 py-1 text-[12.5px] font-medium text-foreground transition-all hover:scale-[1.03] hover:border-border-strong"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex h-10 items-center gap-2 rounded-xl bg-foreground px-4 text-[13.5px] font-medium text-background transition-all hover:bg-foreground/90 active:translate-y-px"
                    >
                      <Github className="h-4 w-4" />
                      Ver no GitHub
                    </a>
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-transparent px-4 text-[13.5px] font-medium text-foreground transition-all hover:border-border-strong hover:bg-surface"
                      >
                        Ver dashboard
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
