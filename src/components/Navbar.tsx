/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Menu, X, GraduationCap, Award } from "lucide-react";
import { ACADEMIC_INFO } from "../data";

export function UdesLogo({ className = "h-8 w-auto" }: { className?: string }) {
  const sources = [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Escudo_de_la_Universidad_de_Santander.svg/512px-Escudo_de_la_Universidad_de_Santander.svg.png",
    "https://upload.wikimedia.org/wikipedia/commons/2/25/Escudo_de_la_Universidad_de_Santander.svg"
  ];
  const [srcIndex, setSrcIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex items-center justify-center bg-blue-600 text-white rounded-md font-extrabold text-[10px] shadow-sm select-none px-1 py-1 w-8 h-8 text-center leading-none">
        UDES
      </div>
    );
  }

  return (
    <img
      src={sources[srcIndex]}
      alt="Logo Universidad de Santander"
      className={className}
      referrerPolicy="no-referrer"
      onError={() => {
        if (srcIndex + 1 < sources.length) {
          setSrcIndex(srcIndex + 1);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

export default function Navbar({ activePage, setActivePage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "inicio", label: "Inicio" },
    { id: "modelos", label: "Modelos y RED" },
    { id: "rediseno", label: "Rediseño Propuesto" },
    { id: "aplicacion", label: "Aplicación LORI" },
    { id: "referencias", label: "Referencias" }
  ];

  const handleNavClick = (id: string) => {
    setActivePage(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a3a5c] text-white shadow-lg border-b border-blue-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick("inicio")}>
            <div className="p-1 bg-white rounded-lg shadow-sm border border-slate-100/10 flex items-center justify-center h-10 w-10 flex-shrink-0">
              <UdesLogo className="h-8 w-auto object-contain" />
            </div>
            <div>
              <span className="font-bold text-sm tracking-tight block sm:text-base">Módulo RED</span>
              <span className="text-[10px] text-blue-200 block -mt-1 font-mono uppercase tracking-widest font-semibold">UDES Posgrados</span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex space-x-1 lg:space-x-3">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-2 rounded-lg text-xs lg:text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "text-white bg-blue-600/40 shadow-inner"
                      : "text-blue-100 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-[#2196F3] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-blue-100 hover:text-white hover:bg-blue-800 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-[#16314f] border-t border-blue-900 px-2 pt-2 pb-4 space-y-1 shadow-2xl animate-fade-in">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "text-white bg-blue-600/60 border-l-4 border-[#2196F3]"
                    : "text-blue-100 hover:bg-white/10"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 px-4 border-t border-blue-900/60 mt-2">
            <span className="text-[10px] text-blue-300 block">Maestría en TIC para la Educación</span>
            <span className="text-[9px] text-blue-400 font-mono">Año Académico: {ACADEMIC_INFO.anio}</span>
          </div>
        </div>
      )}
    </nav>
  );
}
