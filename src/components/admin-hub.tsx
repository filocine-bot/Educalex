import { Link } from "@tanstack/react-router";
import { BarChart3, BookOpen, ClipboardCheck, FileCheck2, GraduationCap, LayoutList, Megaphone, ScrollText, Users } from "lucide-react";
import { pages } from "@/lib/educalex-sitemap";

// Menú de la portada de administración. Esta página ya está protegida: solo la ve una cuenta con rol de administradora.
const TOOLS = [
  { to: "/admin/preguntas", icon: ClipboardCheck, hint: "Perfiles, componentes, preguntas y respuestas" },
  { to: "/admin/marketing", icon: Megaphone, hint: "Visitas, registros, compras y campañas" },
  { to: "/admin/usuarios", icon: Users, hint: "Personas registradas y roles" },
  { to: "/admin/estadisticas", icon: BarChart3, hint: "Uso de la plataforma" },
  { to: "/admin/simulacros", icon: LayoutList, hint: "Simulacros por concurso" },
  { to: "/admin/contenidos", icon: ScrollText, hint: "Biblioteca, cursos y textos" },
  { to: "/admin/cursos", icon: GraduationCap, hint: "Catálogo de cursos" },
  { to: "/admin/biblioteca", icon: BookOpen, hint: "Documentos de la biblioteca" },
  { to: "/admin/certificados", icon: FileCheck2, hint: "Emisión y consulta" },
] as const;

export function AdminHub() {
  return <nav className="admin-hub" aria-label="Herramientas de administración">
    {TOOLS.map(t => <Link key={t.to} to={t.to} className="admin-hub-item"><t.icon aria-hidden="true" /><strong>{pages[t.to]?.title ?? t.to}</strong><small>{t.hint}</small></Link>)}
  </nav>;
}
