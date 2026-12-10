import { profissional, temWhatsapp } from "../data/profissional";

/** Monta o link wa.me com o texto codificado. Retorna null se o número não estiver configurado. */
export function linkWhatsapp(texto = ""): string | null {
  if (!temWhatsapp) return null;
  const numero = profissional.whatsapp.replace(/\D/g, "");
  const q = texto ? `?text=${encodeURIComponent(texto)}` : "";
  return `https://wa.me/${numero}${q}`;
}
