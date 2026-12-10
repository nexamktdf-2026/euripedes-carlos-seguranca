import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShieldCheck } from "lucide-react";
import { navegacao } from "../data/navegacao";
import { profissional } from "../data/profissional";
import Botao from "./Botao";

export default function Header() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const f = () => setRolou(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => setAberto(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [aberto]);

  const link = ({ isActive }: { isActive: boolean }) =>
    `relative rounded px-2 py-2 text-[14px] font-medium transition-colors ${isActive ? "text-amarelo" : "text-white/85 hover:text-white"}`;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${rolou || aberto ? "bg-navy/90 shadow-lg backdrop-blur-md" : "bg-transparent"}`}>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-amarelo focus:px-4 focus:py-2 focus:text-navy">
        Pular para o conteúdo
      </a>
      <div className={`container-x flex items-center justify-between transition-all duration-300 ${rolou ? "h-16" : "h-20"}`}>
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${profissional.nome} — página inicial`}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-amarelo text-navy"><ShieldCheck className="h-5 w-5" strokeWidth={2.4} aria-hidden /></span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-white">{profissional.nome}</span>
            <span className="block text-[11px] text-white/65">Segurança do Trabalho</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 xl:flex">
          {navegacao.map((i) => (
            <NavLink key={i.to} to={i.to} end={i.to === "/"} className={link}>{i.rotulo}</NavLink>
          ))}
        </nav>

        <div className="hidden xl:block"><Botao to="/contato#formulario" className="!min-h-[44px] !py-2">Solicitar Orçamento</Botao></div>

        <button type="button" className="grid h-12 w-12 place-items-center rounded-lg text-white xl:hidden" aria-expanded={aberto} aria-controls="menu-mobile" aria-label={aberto ? "Fechar menu" : "Abrir menu"} onClick={() => setAberto((v) => !v)}>
          {aberto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {aberto && (
          <motion.nav id="menu-mobile" aria-label="Menu móvel" className="border-t border-white/10 bg-navy xl:hidden"
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }} style={{ overflow: "hidden" }}>
            <ul className="container-x flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto py-4">
              {navegacao.map((i) => (
                <li key={i.to}>
                  <NavLink to={i.to} end={i.to === "/"} className={({ isActive }) => `block rounded-lg px-3 py-3.5 text-lg font-medium ${isActive ? "bg-white/10 text-amarelo" : "text-white"}`}>{i.rotulo}</NavLink>
                </li>
              ))}
              <li className="pt-3"><Botao to="/contato#formulario" className="w-full">Solicitar Orçamento</Botao></li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
