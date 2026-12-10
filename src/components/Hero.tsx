import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { banners } from "../data/banners";
import ImageSlot from "./ImageSlot";
import Botao from "./Botao";

const INTERVALO = 7000;

export default function Hero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [pausado, setPausado] = useState(false); // pausa manual
  const [hover, setHover] = useState(false);
  const [aba, setAba] = useState(true);

  const ir = useCallback((n: number) => setI((n + banners.length) % banners.length), []);
  const rodando = !reduce && !pausado && !hover && aba;

  useEffect(() => {
    const f = () => setAba(!document.hidden);
    document.addEventListener("visibilitychange", f);
    return () => document.removeEventListener("visibilitychange", f);
  }, []);

  useEffect(() => {
    if (!rodando) return;
    const t = window.setTimeout(() => ir(i + 1), INTERVALO);
    return () => window.clearTimeout(t);
  }, [i, rodando, ir]);

  const b = banners[i];

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Destaques"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "ArrowRight") ir(i + 1); if (e.key === "ArrowLeft") ir(i - 1); }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHover(false); }}
      className="relative isolate min-h-[100svh] overflow-hidden bg-navy text-white"
    >
      {/* fundos empilhados com cross-fade */}
      {banners.map((s, idx) => (
        <div key={s.id} aria-hidden={idx !== i} className={`absolute inset-0 -z-20 transition-opacity duration-[900ms] ${idx === i ? "opacity-100" : "opacity-0"}`}>
          <ImageSlot chave={s.imagem} alt={s.alt} tipo={s.tipo} eager={idx === 0} />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/80 via-transparent to-navy/40" />

      <div className="container-x flex min-h-[100svh] flex-col justify-center pb-28 pt-32">
        <div className="max-w-3xl" aria-live={rodando ? "off" : "polite"} aria-atomic="true">
          <AnimatePresence mode="wait">
            <motion.div key={b.id}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
              <div className="hazard mb-6 h-2 w-24 rounded-full" aria-hidden />
              <h1 className="text-[2.1rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{b.titulo}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">{b.texto}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                {b.botoes.map((bt) => (
                  <Botao key={bt.rotulo} to={bt.to} variante={bt.primario ? "laranja" : "contorno"}>{bt.rotulo}</Botao>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* controles */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-navy/60 backdrop-blur-sm">
        <div className="container-x flex items-center gap-3 py-4 pr-24 min-[1500px]:pr-8 sm:gap-4">
          <div className="flex flex-1 gap-2" role="tablist" aria-label="Escolher destaque">
            {banners.map((s, idx) => (
              <button key={s.id} role="tab" aria-selected={idx === i} aria-label={`Destaque ${idx + 1} de ${banners.length}`} onClick={() => setI(idx)}
                className="group relative h-8 flex-1 max-w-[120px]">
                <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 overflow-hidden rounded-full bg-white/25">
                  {idx === i && (
                    <span key={`${i}-${rodando}`} className="hazard block h-full origin-left"
                      style={rodando ? { animation: `barra ${INTERVALO}ms linear forwards` } : { width: "100%" }} />
                  )}
                </span>
              </button>
            ))}
          </div>
          {!reduce && (
            <button type="button" onClick={() => setPausado((p) => !p)} aria-label={pausado ? "Retomar troca automática" : "Pausar troca automática"}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 hover:bg-white/10">
              {pausado ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          )}
          <button type="button" onClick={() => ir(i - 1)} aria-label="Destaque anterior" className="grid h-11 w-11 place-items-center rounded-full border border-white/30 hover:bg-white/10"><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" onClick={() => ir(i + 1)} aria-label="Próximo destaque" className="grid h-11 w-11 place-items-center rounded-full border border-white/30 hover:bg-white/10"><ChevronRight className="h-5 w-5" /></button>
        </div>
      </div>
      <style>{`@keyframes barra { from { width: 0% } to { width: 100% } }`}</style>
    </section>
  );
}
