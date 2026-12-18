import { Component, type ReactNode } from "react";

/**
 * Aísla piezas que no son esenciales (botones flotantes, medición, avisos): si una falla en un
 * navegador limitado (por ejemplo el interno de WhatsApp), se oculta solo esa pieza y la página sigue.
 * No modifica la pieza que envuelve.
 */
export class SafeBoundary extends Component<{ name: string; children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override componentDidCatch(error: unknown) { try { console.error(`[EDUCALEX] ${this.props.name} se desactivó en este navegador`, error); } catch { /* */ } }
  override render() { return this.state.failed ? (this.props.fallback ?? null) : this.props.children; }
}
