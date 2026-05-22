import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const siteConfig = {
  name: "João Pedro Campos Carvalho dos Santos",
  shortName: "João Pedro",
  title: "Analista de Dados & Desenvolvedor Full Stack",
  location: "Itabira, MG — Brasil",
  email: "joaopeedro1012@gmail.com",
  linkedin: "https://www.linkedin.com/in/joaopedroccarvalho/",
  github: "https://github.com/joaopedroccarvalho",
  portfolio: "https://jpedrodev.vercel.app/",
};
