"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Database,
  LineChart,
  Brain,
  Code2,
  Wrench,
} from "lucide-react";

type Category = {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  skills: string[];
  accent: string;
};

const categories: Category[] = [
  {
    title: "Análise de Dados",
    icon: BarChart3,
    accent: "Data",
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Jupyter",
      "EDA",
      "ETL",
      "Estatística Descritiva",
    ],
  },
  {
    title: "BI & Visualização",
    icon: LineChart,
    accent: "BI",
    skills: [
      "Power BI",
      "DAX",
      "IBM Cognos",
      "Excel Avançado",
      "Tabelas Dinâmicas",
      "Power Query",
    ],
  },
  {
    title: "Banco de Dados",
    icon: Database,
    accent: "DB",
    skills: [
      "SQL",
      "SQLite",
      "PostgreSQL",
      "Window Functions",
      "CTEs",
      "Modelagem",
    ],
  },
  {
    title: "Machine Learning & MLOps",
    icon: Brain,
    accent: "ML",
    skills: [
      "scikit-learn",
      "PyTorch",
      "Deep Learning",
      "Gradient Boosting",
      "Random Forest",
      "Logistic Regression",
      "SMOTE",
      "GridSearchCV",
      "SHAP",
      "MLflow",
      "Streamlit",
      "Feature Engineering",
    ],
  },
  {
    title: "Desenvolvimento",
    icon: Code2,
    accent: "Dev",
    skills: [
      "C#",
      ".NET",
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Ferramentas",
    icon: Wrench,
    accent: "Tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Google Workspace",
    ],
  },
];

export function Skills() {
  return (
    <section id="habilidades" className="section border-t border-border">
      <div className="container-tight">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-4"
        >
          <span className="eyebrow">Stack técnica</span>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="section-title max-w-2xl text-balance">
              Ferramentas que uso, do dado bruto ao produto final.
            </h2>
            <p className="max-w-md text-[15px] text-muted-foreground text-pretty">
              Seis camadas, da ingestão à entrega. Cada uma com ferramentas que
              eu uso em projetos reais — não só em cursos.
            </p>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
              whileHover={{ y: -3 }}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-border-strong"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-accent transition-colors group-hover:border-accent/40 group-hover:bg-accent/10">
                  <category.icon className="h-[18px] w-[18px]" />
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground">
                  {category.accent} · 0{i + 1}
                </span>
              </div>

              <h3 className="mt-5 font-display text-[17px] font-semibold text-foreground">
                {category.title}
              </h3>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <li key={skill}>
                    <span className="inline-flex items-center rounded-full border border-border bg-surface px-2.5 py-1 text-[12.5px] font-medium text-foreground transition-all hover:scale-[1.03] hover:border-border-strong">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
