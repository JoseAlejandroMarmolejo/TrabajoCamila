/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ArrowUp, Award, School, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ACADEMIC_INFO } from "./data";
import Navbar, { UdesLogo } from "./components/Navbar";
import Home from "./components/Home";
import EvaluationModels from "./components/EvaluationModels";
import Redesign from "./components/Redesign";
import LoriApplication from "./components/LoriApplication";
import References from "./components/References";

export default function App() {
  const [activePage, setActivePage] = useState<string>("inicio");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll for the back to top bubble
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderActivePage = () => {
    switch (activePage) {
      case "inicio":
        return <Home onExplore={() => {
          setActivePage("modelos");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }} />;
      case "modelos":
        return <EvaluationModels />;
      case "rediseno":
        return <Redesign />;
      case "aplicacion":
        return <LoriApplication />;
      case "referencias":
        return <References />;
      default:
        return <Home onExplore={() => setActivePage("modelos")} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f5f5f5] text-slate-800 font-sans antialiased selection:bg-blue-500 selection:text-white">
      
      {/* Top Fixed Header Navigation */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Main Body Stage Container */}
      <main className="flex-grow pt-24 px-4 sm:pt-28 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Academic Footer */}
      <footer className="bg-[#1a3a5c] text-blue-100 py-12 px-4 border-t border-blue-950 mt-16 relative overflow-hidden">
        {/* Foot Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 text-xs text-blue-200">
          
          {/* Institution Context Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-white rounded flex items-center justify-center h-7 w-7 flex-shrink-0 shadow-sm">
                <UdesLogo className="h-5.5 w-auto object-contain" />
              </div>
              <span className="font-extrabold text-sm text-white tracking-wide uppercase font-mono">
                UDES Virtual
              </span>
            </div>
            <p className="leading-relaxed hover:text-white transition-colors">
              Portafolio de Especialidad educativa para el Módulo de <strong>{ACADEMIC_INFO.curso}</strong> de la {ACADEMIC_INFO.maestria}.
            </p>
            <div className="font-mono text-[10px] text-blue-300">
              Universidad de Santander &copy; {ACADEMIC_INFO.anio}
            </div>
          </div>

          {/* Student Team Column */}
          <div className="space-y-3">
            <span className="font-extrabold uppercase text-white tracking-widest text-[10px] block border-b border-blue-900 pb-1 w-max">
              Autores / Estudiantes
            </span>
            <ul className="space-y-1.5 font-sans">
              {ACADEMIC_INFO.autores.map((auth, id) => (
                <li key={id} className="hover:text-white transition-colors">
                  • {auth.nombre}
                </li>
              ))}
            </ul>
          </div>

          {/* Tutoring Lead Column */}
          <div className="space-y-3">
            <span className="font-extrabold uppercase text-white tracking-widest text-[10px] block border-b border-blue-900 pb-1 w-max">
              Dirección de Proyecto
            </span>
            <div className="flex items-center gap-2.5 hover:text-white transition-colors">
              <Award className="h-4.5 w-4.5 text-emerald-400" />
              <div>
                <span className="font-bold text-white block text-xs">{ACADEMIC_INFO.profesor.nombre}</span>
                <span className="text-[10px] text-blue-300 block">{ACADEMIC_INFO.profesor.rol}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Sub bottom branding disclaimer */}
        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-blue-900/40 text-center text-[10px] text-blue-300/60 font-mono">
          Desarrollado con fines académicos estrictos de investigación y difusión pedagógica • Santiago de Cali / Pasto, Colombia
        </div>
      </footer>

      {/* Interactive Back to Top Bubble Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scrollTopBtn"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={handleScrollToTop}
            className="fixed bottom-6 right-6 z-50 p-3.5 bg-[#2196F3] hover:bg-blue-600 text-white rounded-full shadow-2xl transition-all duration-300 hover:shadow-blue-500/30 cursor-pointer"
            title="Volver Arriba"
            aria-label="Volver arriba"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
