import type { Category } from "../types";

export const categories: Category[] = [
  { id: "1", name: "Todas", slug: "todas" },
  { id: "2", name: "Ropa", slug: "ropa", image: "/products/llaveroHome.webp" },
  { id: "3", name: "Tecnología", slug: "tecnologia", image: "/products/portaMovil.webp" },
  { id: "4", name: "Hogar", slug: "hogar", image: "/products/estante.webp" },
  { id: "5", name: "Deporte", slug: "deporte", image: "/products/cortineroHoja.webp" },
  { id: "6", name: "Accesorios", slug: "accesorios", image: "/products/llaveroBuho.webp" },
  { id: "7", name: "Calzado", slug: "calzado", image: "/products/repisa.webp" },
];

export const defaultCategory = categories[0];
