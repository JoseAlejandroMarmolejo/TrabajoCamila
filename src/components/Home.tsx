/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, Users, GraduationCap, Award, BookOpen, School, Calendar, ArrowRight, BookCheck, ShieldAlert } from "lucide-react";
import { ACADEMIC_INFO } from "../data";

interface HomeProps {
  onExplore: () => void;
}

export default function Home({ onExplore }: HomeProps) {
  return (
    <div className="space-y-12 animate-fade-in pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a3a5c] via-[#102a45] to-[#0c1f33] text-white p-8 md:p-16 shadow-2xl border border-blue-900/40">
        {/* Decorative Grid Backdrop */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        {/* Subtle radial light glow */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#2196F3]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold tracking-wider uppercase font-mono">
            <BookCheck className="h-3.5 w-3.5" /> Portafolio Académico Digital
          </div>
          
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            {ACADEMIC_INFO.subtitulo}
          </h1>

          <p className="text-blue-100/90 text-sm md:text-base leading-relaxed font-sans max-w-3xl">
            {ACADEMIC_INFO.descripcion}
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={onExplore}
              className="px-6 py-3 bg-[#2196F3] hover:bg-blue-600 text-white font-medium rounded-xl shadow-lg hover:shadow-blue-500/20 transition-all duration-300 flex items-center gap-2 group cursor-pointer"
            >
              Comenzar Exploración
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <div className="inline-flex items-center gap-2 text-xs text-blue-200 bg-white/5 px-4 py-2 rounded-xl border border-white/5 backdrop-blur-sm">
              <Calendar className="h-4 w-4 text-[#2196F3]" />
              <span className="font-mono">Año: {ACADEMIC_INFO.anio}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid: Institutional Data & Academic Context */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Hand: Student Authors Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-md border border-slate-100 p-6 md:p-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="p-2.5 bg-blue-50 rounded-xl">
              <Users className="h-6 w-6 text-[#1a3a5c]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Autores del Portafolio</h2>
              <p className="text-xs text-slate-400">Maestrantes en TIC para la Educación</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ACADEMIC_INFO.autores.map((autor, idx) => (
              <div 
                key={idx} 
                className="p-5 rounded-xl bg-slate-50 border border-slate-100/80 hover:border-blue-100 hover:bg-blue-50/10 transition-all duration-300 flex items-start gap-4 shadow-sm"
              >
                <div className="p-2 bg-blue-100/60 rounded-full text-blue-700 flex-shrink-0">
                  <User className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-slate-800">{autor.nombre}</h4>
                  <p className="text-[11px] text-slate-400 uppercase font-mono tracking-wider font-semibold">{autor.rol}</p>
                  <p className="text-xs text-slate-500 font-sans">Comprometido con la innovación pedagógica.</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Context Snippet */}
          <div className="p-4 rounded-xl bg-blue-50/30 border border-blue-100/50 flex gap-3.5 items-start mt-6">
            <BookOpen className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-blue-900">Enfoque de Investigación</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Este trabajo profundiza en la estructuración de rúbricas internacionales estandarizadas adaptadas para mitigar las brechas del diseño curricular tradicional en entornos mediados por tecnología.
              </p>
            </div>
          </div>
        </div>

        {/* Right Hand: Institutional & Tutoring Metadata */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 md:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="p-2.5 bg-blue-50 rounded-xl">
                <School className="h-6 w-6 text-[#1a3a5c]" />
              </div>
              <div>
                <h3 className="text-md font-bold text-slate-800">Institucional</h3>
                <p className="text-xs text-slate-400">Garantía académica</p>
              </div>
            </div>

            {/* University */}
            <div className="space-y-1.5 p-3 rounded-lg hover:bg-slate-50 transition-colors">
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-semibold block">Universidad</span>
              <span className="text-sm font-bold text-[#1a3a5c] block">{ACADEMIC_INFO.universidad}</span>
            </div>

            {/* Course */}
            <div className="space-y-1.5 p-3 rounded-lg hover:bg-slate-50 transition-colors">
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-semibold block">Módulo Académico</span>
              <span className="text-sm font-bold text-slate-700 block">{ACADEMIC_INFO.curso}</span>
            </div>

            {/* Program */}
            <div className="space-y-1.5 p-3 rounded-lg hover:bg-slate-50 transition-colors">
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-semibold block">Programa Académico</span>
              <span className="text-sm text-slate-600 font-medium block flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-blue-500" />
                {ACADEMIC_INFO.maestria}
              </span>
            </div>
          </div>

          {/* Professor / Tutor Metadata */}
          <div className="pt-4 border-t border-slate-100 mt-auto">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100/80 flex items-center gap-3">
              <div className="p-2 bg-emerald-100 text-emerald-800 rounded-full flex-shrink-0">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-mono tracking-wider text-emerald-600 font-bold block">Profesor Consultor</span>
                <span className="text-sm font-bold text-slate-800 block">{ACADEMIC_INFO.profesor.nombre}</span>
                <span className="text-[11px] text-slate-400 block">{ACADEMIC_INFO.profesor.rol}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
