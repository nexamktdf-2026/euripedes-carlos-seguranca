import { Link } from "react-router-dom";
import type { ReactNode } from "react";

type Variante = "laranja" | "azul" | "contorno" | "claro";
interface Props {
  to?: string;
  href?: string;
  onClick?: () => void;
  variante?: Variante;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
  external?: boolean;
}

const estilos: Record<Variante, string> = {
  laranja: "bg-laranja text-navy hover:bg-[#ff8a3d] shadow-[0_8px_24px_-8px_rgba(244,119,33,.7)]",
  azul: "bg-azul text-white hover:bg-[#1b86e8]",
  contorno: "border border-white/40 text-white hover:bg-white/10",
  claro: "border border-navy/20 text-navy hover:bg-navy hover:text-white",
};

export default function Botao({ to, href, onClick, variante = "laranja", children, className = "", type = "button", external }: Props) {
  const cls = `inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-[15px] font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 ${estilos[variante]} ${className}`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
  return <button type={type} onClick={onClick} className={cls}>{children}</button>;
}
