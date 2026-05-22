"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Brain, Flame, Search, ShoppingBag, Star, Wrench } from "lucide-react";

export function OlistPreview() {
  const bars = [38, 62, 71, 48, 85, 92, 64, 76, 55, 89, 73, 42];

  return (
    <div className="relative h-full w-full overflow-hidden bg-surface">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid opacity-30"
        style={{ maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)" }}
      />

      <div className="relative flex h-full w-full flex-col p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            olist_ecommerce.ipynb
          </span>
          <span className="font-mono text-[10px] text-muted-foreground">100k+</span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            { label: "Pedidos", value: "100.432" },
            { label: "Satisfação", value: "4.09★" },
            { label: "Entregas", value: "96,4%" },
          ].map((m) => (
            <div key={m.label} className="rounded-lg border border-border bg-card px-3 py-2.5">
              <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                {m.label}
              </div>
              <div className="mt-0.5 font-display text-[15px] font-semibold text-foreground">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex-1 rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              pedidos por mês · 2017–2018
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">↗ 12,4%</span>
          </div>
          <div className="mt-4 flex h-[calc(100%-28px)] items-end gap-1.5">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0, opacity: 0 }}
                whileInView={{ height: `${h}%`, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.035, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex-1 rounded-t-sm bg-foreground/80"
              >
                {i === 5 && (
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-accent px-1.5 py-0.5 font-mono text-[8.5px] font-medium text-accent-foreground">
                    pico
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-foreground/80" />
            volume de pedidos
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            anomalia
          </span>
          <span className="ml-auto">9 tabelas · 8 análises</span>
        </div>
      </div>
    </div>
  );
}

export function SupplyChainPreview() {
  const series = [24, 34, 28, 45, 38, 52, 48, 62, 56, 72, 68, 80];

  return (
    <div className="relative h-full w-full overflow-hidden bg-surface">
      <div
        aria-hidden
        className="absolute inset-0 bg-dots opacity-40"
        style={{ maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)" }}
      />

      <div className="relative flex h-full w-full flex-col p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 items-center rounded-md border border-border bg-card px-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
              PowerBI
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">Supply Chain</span>
          </div>
          <span className="font-mono text-[10px] text-muted-foreground">180.519 reg.</span>
        </div>

        <div className="mt-5 grid flex-1 grid-cols-3 gap-3">
          <div className="col-span-1 flex flex-col justify-between rounded-xl border border-border bg-card p-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              Acurácia do modelo
            </span>
            <div>
              <div className="font-display text-[32px] font-semibold leading-none tracking-tight text-foreground">
                70,8%
              </div>
              <div className="mt-2 inline-flex items-center rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[9.5px] font-medium text-accent">
                Random Forest
              </div>
            </div>
            <div className="flex h-1 w-full overflow-hidden rounded-full bg-border">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "70.8%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="h-full bg-accent"
              />
            </div>
          </div>

          <div className="col-span-2 rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Volume mensal por mercado
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">5 mercados</span>
            </div>
            <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="mt-3 h-[calc(100%-22px)] w-full">
              <defs>
                <linearGradient id="lineFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[20, 40, 60, 80].map((y) => (
                <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="hsl(var(--border))" strokeDasharray="2 4" />
              ))}
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
                d={`M 0 ${100 - series[0]} ${series.map((v, i) => `L ${(i / (series.length - 1)) * 300} ${100 - v}`).join(" ")}`}
                fill="none"
                stroke="hsl(var(--accent))"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <motion.path
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.6 }}
                d={`M 0 ${100 - series[0]} ${series.map((v, i) => `L ${(i / (series.length - 1)) * 300} ${100 - v}`).join(" ")} L 300 100 L 0 100 Z`}
                fill="url(#lineFill)"
              />
              {series.map((v, i) => (
                <motion.circle
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: 0.8 + i * 0.04 }}
                  cx={(i / (series.length - 1)) * 300}
                  cy={100 - v}
                  r="1.6"
                  fill="hsl(var(--accent))"
                />
              ))}
            </svg>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2">
          {[
            { k: "ETL", v: "Python" },
            { k: "DB", v: "SQLite" },
            { k: "SQL", v: "CTEs" },
            { k: "ML", v: "scikit" },
          ].map((m) => (
            <div key={m.k} className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                {m.k}
              </span>
              <span className="font-mono text-[11px] font-medium text-foreground">{m.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HolyHotDogPreview() {
  const menu = [
    { name: "Holy Classic", price: "R$ 18,00", qty: 2 },
    { name: "Smash Cheese", price: "R$ 24,00", qty: 1, active: true },
    { name: "Bacon Supreme", price: "R$ 26,00", qty: 3 },
    { name: "Onion Crunch", price: "R$ 22,00", qty: 1 },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-surface">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid opacity-20"
        style={{ maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)" }}
      />

      <div className="relative flex h-full w-full flex-col p-5 sm:p-7">
        {/* App header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-card text-accent">
              <Flame className="h-3.5 w-3.5" />
            </span>
            <div className="leading-tight">
              <div className="font-display text-[11.5px] font-semibold text-foreground">
                Holy Hot Dog
              </div>
              <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                Gestão · v1.0
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 font-mono text-[9.5px] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Online
          </span>
        </div>

        {/* KPIs */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            { label: "Pedidos hoje", value: "42" },
            { label: "Ticket médio", value: "R$ 38" },
            { label: "Em preparo", value: "6" },
          ].map((m) => (
            <div key={m.label} className="rounded-lg border border-border bg-card px-3 py-2">
              <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                {m.label}
              </div>
              <div className="mt-0.5 font-display text-[15px] font-semibold text-foreground">
                {m.value}
              </div>
            </div>
          ))}
        </div>

        {/* Order panel */}
        <div className="mt-4 flex-1 rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-3.5 w-3.5 text-accent" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Pedido #0127 · Mesa 4
              </span>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground">R$ 126,00</span>
          </div>

          <ul className="mt-4 space-y-1.5">
            {menu.map((item, i) => (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: 0.1 + i * 0.08 }}
                className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                  item.active
                    ? "border-accent/40 bg-accent/10"
                    : "border-border bg-surface"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-md font-mono text-[10px] font-semibold ${
                      item.active
                        ? "bg-accent text-accent-foreground"
                        : "bg-card text-foreground"
                    }`}
                  >
                    {item.qty}
                  </span>
                  <span className="text-[12px] font-medium text-foreground">{item.name}</span>
                </div>
                <span className="font-mono text-[10.5px] text-muted-foreground">{item.price}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {["Pedidos", "Estoque", "Cardápio", "Relatórios"].map((m) => (
            <div
              key={m}
              className="flex items-center justify-center rounded-md border border-border bg-card py-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted-foreground"
            >
              {m}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ChurnMLPreview() {
  const features = [
    { name: "Electronic check", value: 0.34, w: 92 },
    { name: "Fiber optic", value: 0.28, w: 78 },
    { name: "Month-to-month", value: 0.21, w: 62 },
    { name: "Tenure (baixo)", value: 0.15, w: 46 },
    { name: "Total charges", value: 0.09, w: 30 },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-surface">
      <div
        aria-hidden
        className="absolute inset-0 bg-grid opacity-25"
        style={{ maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)" }}
      />

      <div className="relative flex h-full w-full flex-col p-5 sm:p-7">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 items-center gap-1.5 rounded-md border border-border bg-card px-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted-foreground">
              <Brain className="h-3 w-3 text-accent" />
              MLflow
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">churn_telco · run_47</span>
          </div>
          <span className="font-mono text-[10px] text-muted-foreground">7.043 clientes</span>
        </div>

        {/* Main grid: ROC + winner card */}
        <div className="mt-4 grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-3">
          {/* ROC chart */}
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Curva ROC · Gradient Boosting
              </span>
              <span className="font-mono text-[10px] text-foreground">AUC 0,819</span>
            </div>
            <svg viewBox="0 0 200 120" preserveAspectRatio="none" className="mt-2 h-[110px] w-full">
              <defs>
                <linearGradient id="rocFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid */}
              {[24, 48, 72, 96].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="200"
                  y1={y}
                  y2={y}
                  stroke="hsl(var(--border))"
                  strokeDasharray="2 4"
                />
              ))}
              {/* Diagonal baseline (random classifier) */}
              <line
                x1="0"
                y1="120"
                x2="200"
                y2="0"
                stroke="hsl(var(--border-strong))"
                strokeDasharray="3 3"
                strokeWidth="0.8"
              />
              {/* ROC curve — fill */}
              <motion.path
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
                d="M 0 120 C 40 110, 70 60, 110 30, L 200 8 L 200 120 Z"
                fill="url(#rocFill)"
              />
              {/* ROC curve — line */}
              <motion.path
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: "easeOut" }}
                d="M 0 120 C 40 110, 70 60, 110 30 L 200 8"
                fill="none"
                stroke="hsl(var(--accent))"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Operating point */}
              <motion.circle
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 1.7 }}
                cx="110"
                cy="30"
                r="3"
                fill="hsl(var(--accent))"
                stroke="hsl(var(--background))"
                strokeWidth="1.5"
              />
            </svg>
            <div className="-mt-1 flex items-center justify-between font-mono text-[9px] text-muted-foreground">
              <span>0,0</span>
              <span>FPR → 1,0</span>
            </div>
          </div>

          {/* Winner model card */}
          <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-4">
            <div>
              <span className="inline-flex items-center rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-accent">
                Winner
              </span>
              <div className="mt-2 font-display text-[13px] font-semibold leading-tight text-foreground">
                Gradient Boosting
              </div>
              <div className="mt-0.5 font-mono text-[9.5px] text-muted-foreground">
                GridSearchCV · 270 combos
              </div>
            </div>
            <div className="space-y-1.5">
              <div>
                <div className="flex items-center justify-between font-mono text-[9px] text-muted-foreground">
                  <span>Acurácia</span>
                  <span className="text-foreground">77,7%</span>
                </div>
                <div className="mt-1 h-1 overflow-hidden rounded-full bg-border">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "77.7%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: 0.2 }}
                    className="h-full bg-accent"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between font-mono text-[9px] text-muted-foreground">
                  <span>AUC-ROC</span>
                  <span className="text-foreground">0,819</span>
                </div>
                <div className="mt-1 h-1 overflow-hidden rounded-full bg-border">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "81.9%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: 0.35 }}
                    className="h-full bg-foreground"
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between font-mono text-[9px] text-muted-foreground">
                  <span>Recall</span>
                  <span className="text-foreground">89,0%</span>
                </div>
                <div className="mt-1 h-1 overflow-hidden rounded-full bg-border">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "89%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: 0.5 }}
                    className="h-full bg-foreground/70"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SHAP feature importance */}
        <div className="mt-3 flex-1 rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              SHAP · top features
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">explicabilidade</span>
          </div>
          <ul className="mt-3 space-y-1.5">
            {features.map((f, i) => (
              <li key={f.name} className="flex items-center gap-2">
                <span className="w-[88px] truncate text-[10.5px] text-foreground">
                  {f.name}
                </span>
                <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-surface">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${f.w}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: "easeOut" }}
                    className={`h-full ${i === 0 ? "bg-accent" : "bg-foreground/70"}`}
                  />
                </div>
                <span className="w-[34px] text-right font-mono text-[9.5px] text-muted-foreground">
                  {f.value.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function BicoPreview() {
  const services = [
    { name: "Elétrica residencial", price: "R$ 120", rating: 4.9, featured: true },
    { name: "Montagem de móveis", price: "R$ 80", rating: 4.8 },
    { name: "Encanamento", price: "R$ 150", rating: 4.7 },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-surface">
      <div
        aria-hidden
        className="absolute inset-0 bg-dots opacity-30"
        style={{ maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 75%)" }}
      />

      <div className="relative flex h-full w-full p-5 sm:p-7">
        <div className="grid w-full grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] gap-3">
          {/* Web panel */}
          <div className="flex flex-col rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wrench className="h-3.5 w-3.5 text-accent" />
                <span className="font-display text-[12px] font-semibold text-foreground">
                  Bico
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                  / web
                </span>
              </div>
              <div className="relative flex h-6 w-28 items-center rounded-md border border-border bg-surface pl-2">
                <Search className="h-3 w-3 text-muted-foreground" />
                <span className="ml-1.5 font-mono text-[9.5px] text-muted-foreground">
                  serviços
                </span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1">
              {["Todos", "Elétrica", "Hidráulica", "Montagem", "Limpeza"].map((f, i) => (
                <span
                  key={f}
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[9.5px] ${
                    i === 0
                      ? "border-accent/40 bg-accent/10 text-accent"
                      : "border-border bg-surface text-muted-foreground"
                  }`}
                >
                  {f}
                </span>
              ))}
            </div>

            <ul className="mt-3 flex-1 space-y-1.5">
              {services.map((svc, i) => (
                <motion.li
                  key={svc.name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.2 + i * 0.1 }}
                  className={`flex items-center justify-between rounded-lg border px-2.5 py-2 ${
                    svc.featured
                      ? "border-accent/40 bg-accent/10"
                      : "border-border bg-surface"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-border bg-card text-accent">
                      <Wrench className="h-3 w-3" />
                    </span>
                    <div className="leading-tight">
                      <div className="text-[11px] font-medium text-foreground">{svc.name}</div>
                      <div className="mt-0.5 inline-flex items-center gap-0.5 font-mono text-[9px] text-muted-foreground">
                        <Star className="h-2.5 w-2.5 fill-accent text-accent" />
                        {svc.rating}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-foreground">{svc.price}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Mobile panel */}
          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative h-[88%] w-[85%] overflow-hidden rounded-[22px] border border-border bg-card p-3 shadow-subtle"
            >
              <div className="mx-auto h-1 w-10 rounded-full bg-border-strong" />
              <div className="mt-3 flex items-center justify-between">
                <span className="font-display text-[11px] font-semibold text-foreground">
                  Meu Bico
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                  RN
                </span>
              </div>

              <div className="mt-3 rounded-lg border border-accent/30 bg-accent/10 p-2.5">
                <div className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-accent">
                  Próximo agendamento
                </div>
                <div className="mt-1 text-[11px] font-medium text-foreground">
                  Elétrica · 14h
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="inline-flex items-center gap-1 font-mono text-[9px] text-muted-foreground">
                    <Star className="h-2.5 w-2.5 fill-accent text-accent" />
                    4,9
                  </div>
                  <span className="font-mono text-[9px] text-foreground">R$ 120</span>
                </div>
              </div>

              <div className="mt-3 space-y-1.5">
                {[1, 2, 3].map((r) => (
                  <div
                    key={r}
                    className="h-5 rounded-md border border-border bg-surface"
                  />
                ))}
              </div>

              <div className="mt-3 grid grid-cols-4 gap-1">
                {["H", "B", "A", "P"].map((c) => (
                  <div
                    key={c}
                    className="flex h-6 items-center justify-center rounded-md border border-border bg-surface font-mono text-[9px] text-muted-foreground"
                  >
                    {c}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
