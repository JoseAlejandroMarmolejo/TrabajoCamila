/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { BookMarked, Bookmark, Globe, LayoutList, Award, ExternalLink } from "lucide-react";
import { REFERENCES } from "../data";

export default function References() {
  const [filterCategory, setFilterCategory] = useState<"todas" | "libro" | "articulo" | "sitio_web" | "profesor">("todas");

  const categories = [
    { id: "todas", label: "Todas las Referencias", icon: <LayoutList className="h-4 w-4" /> },
    { id: "libro", label: "Libros y Manuales", icon: <Bookmark className="h-4 w-4" /> },
    { id: "articulo", label: "Artículos Científicos", icon: <BookMarked className="h-4 w-4" /> },
    { id: "sitio_web", label: "Sitios Web Oficiales", icon: <Globe className="h-4 w-4" /> },
    { id: "profesor", label: "Recursos del Tutor", icon: <Award className="h-4 w-4" /> }
  ];

  const filteredReferences = REFERENCES.filter((ref) => {
    if (filterCategory === "todas") return true;
    return ref.categoria === filterCategory;
  });

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Page Title */}
      <div className="text-left max-w-3xl space-y-2">
        <h2 className="text-2xl font-extrabold text-slate-800">
          Referencias Bibliográficas
        </h2>
        <p className="text-sm text-slate-500">
          Compilación de fuentes académicas indexadas y materiales institucionales utilizados para la investigación en formato APA 7ma edición.
        </p>
      </div>

      {/* Category selector pills */}
      <div className="flex flex-wrap gap-2 pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilterCategory(cat.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filterCategory === cat.id
                ? "bg-[#1a3a5c] text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Reference List */}
      <div className="grid grid-cols-1 gap-4 max-w-4xl">
        {filteredReferences.map((ref, idx) => {
          const categoryLabels = {
            libro: "Libro / Manual Técnico",
            articulo: "Artículo Académico Indexado",
            sitio_web: "Sitio Web de Repositorio RED",
            profesor: "Recurso Universitario de Cátedra"
          };

          const categoryColors = {
            libro: "bg-amber-100 text-amber-800 border-amber-200",
            articulo: "bg-teal-100 text-teal-800 border-teal-200",
            sitio_web: "bg-blue-100 text-blue-800 border-blue-200",
            profesor: "bg-purple-100 text-purple-800 border-purple-200"
          };

          return (
            <div
              key={ref.id}
              className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm flex flex-col justify-between hover:border-[#2196F3]/30 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase font-mono tracking-wider border ${categoryColors[ref.categoria]}`}>
                    {categoryLabels[ref.categoria]}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded">
                    APA 7
                  </span>
                </div>

                <div className="text-xs md:text-sm text-slate-700 leading-relaxed pl-4 border-l-2 border-slate-200">
                  {ref.autores} ({ref.anio}). <em className="text-slate-900 font-medium">{ref.titulo}</em>. {ref.fuente}.
                </div>
              </div>

              {ref.url && (
                <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-mono tracking-tight shrink-0 overflow-hidden text-ellipsis max-w-[200px] sm:max-w-xs">
                    {ref.url}
                  </span>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                    className="inline-flex items-center gap-1.5 text-xs text-blue-600 font-semibold hover:text-[#1a3a5c] transition-colors cursor-pointer shrink-0"
                  >
                    Acceder al Recurso
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
