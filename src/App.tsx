import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";

const Sobre = lazy(() => import("./pages/Sobre"));
const Servicos = lazy(() => import("./pages/Servicos"));
const Cursos = lazy(() => import("./pages/Cursos"));
const Normas = lazy(() => import("./pages/Normas"));
const NormaDetalhe = lazy(() => import("./pages/NormaDetalhe"));
const Empresas = lazy(() => import("./pages/Empresas"));
const Contato = lazy(() => import("./pages/Contato"));
const Privacidade = lazy(() => import("./pages/Legal").then((m) => ({ default: m.Privacidade })));
const AvisoLegal = lazy(() => import("./pages/Legal").then((m) => ({ default: m.AvisoLegal })));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center bg-navy"><span className="hazard h-1.5 w-40 animate-pulse rounded-full" role="status" aria-label="Carregando" /></div>}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="sobre" element={<Sobre />} />
          <Route path="servicos" element={<Servicos />} />
          <Route path="cursos" element={<Cursos />} />
          <Route path="normas-regulamentadoras" element={<Normas />} />
          <Route path="normas-regulamentadoras/:id" element={<NormaDetalhe />} />
          <Route path="empresas" element={<Empresas />} />
          <Route path="contato" element={<Contato />} />
          <Route path="politica-de-privacidade" element={<Privacidade />} />
          <Route path="aviso-legal" element={<AvisoLegal />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
