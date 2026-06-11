/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import {
  FileText,
  Layers,
  CheckCircle2,
  XCircle,
  Video,
  ExternalLink,
  BookOpen,
  ArrowRight,
  Sparkles,
  Info,
  Image
} from "lucide-react";
import { EVALUATION_MODELS, REDS_DATA } from "../data";

export default function EvaluationModels() {
  const [activeTab, setActiveTab] = useState<"modelos" | "recursos">("modelos");
  const [screenshots, setScreenshots] = useState<Record<string, string | null>>({
    readworks: null,
    educaplay: null,
  });
  const [showImgModal, setShowImgModal] = useState<string | null>(null);
  const [customUrl, setCustomUrl] = useState("");

  // Interactive LORI States
  const [loriReadWorks, setLoriReadWorks] = useState([
    { criterio: "Calidad de los Contenidos", desc: "Veracidad, precisión e imparcialidad en la presentación de ideas.", score: "5", notas: "La curación de textos de ReadWorks es extraordinaria. Es realizada por filólogos, científicos e historiadores expertos." },
    { criterio: "Adecuación con Objetivos", desc: "Alineación didáctica explícita con niveles de grado y competencias.", score: "5", notas: "Cada pasaje cuenta con guías docentes que describen cuál estándar curricular (Common Core) está diseñado el texto." },
    { criterio: "Feedback y Adaptabilidad", desc: "Respuestas directas al comportamiento y avance del estudiante.", score: "3", notas: "Feedback limitado a formato correcto/incorrecto acumulativo; sin explicaciones instantáneas." },
    { criterio: "Motivación", desc: "Capacidad de retener la atención estudiantil con elementos motivacionales.", score: "2", notas: "Diseño minimalista y plano muy tradicional, sin incentivos lúdicos ni insignias." },
    { criterio: "Diseño de Presentación", desc: "Jerarquía visual limpia, legibilidad óptima y estética general.", score: "4", notas: "Diseño sumamente limpio de anuncios. Posee excelentes botones para aumentar tipografía." },
    { criterio: "Usabilidad en Navegación", desc: "Estabilidad de enlaces, paneles secuenciales rápidos y lógicos.", score: "5", notas: "Altísima velocidad de carga y estabilidad informática impecable." },
    { criterio: "Accesibilidad", desc: "Pautas de inclusión para discapacidades cognitivas o sensoriales.", score: "3", notas: "Excelente lector fónico incorporado, pero carece de paletas contrastadas claras." },
    { criterio: "Reusabilidad", desc: "Estructura modular reutilizable en múltiples situaciones pedagógicas.", score: "4", notas: "Transversal; un mismo pasaje de ciencias es aplicable a debates o lenguaje." },
    { criterio: "Cumplimiento de Estándares", desc: "Aceptación de especificaciones de metadatos o interoperabilidad LTI.", score: "4", notas: "Sincroniza directamente con Classroom y Teams, pero no exporta SCORM gratuito." }
  ]);

  const [loriEducaPlay, setLoriEducaPlay] = useState([
    { criterio: "Calidad de los Contenidos", desc: "Veracidad, precisión e imparcialidad en la presentación de ideas.", score: "4", notas: "Contenidos correctos de autores variados. A veces amerita un filtro pedagógico por el docente." },
    { criterio: "Adecuación con Objetivos", desc: "Alineación didáctica explícita con niveles de grado y competencias.", score: "3", notas: "Los objetivos didácticos dependen fuertemente del creador del juego." },
    { criterio: "Feedback y Adaptabilidad", desc: "Respuestas directas al comportamiento y avance del estudiante.", score: "4", notas: "Feedback inmediato con sonidos e insignias visuales dinámicas del juego." },
    { criterio: "Motivación", desc: "Capacidad de retener la atención estudiantil con elementos motivacionales.", score: "5", notas: "Excelente enfoque lúdico y competitivo con tablas de líderes públicas." },
    { criterio: "Diseño de Presentación", desc: "Jerarquía visual limpia, legibilidad óptima y estética general.", score: "3", notas: "La versión gratuita introduce publicidad invasiva molesta para los discentes." },
    { criterio: "Usabilidad en Navegación", desc: "Estabilidad de enlaces, paneles secuenciales rápidos y lógicos.", score: "4", notas: "Muy ágil, de respuesta inmediata en dispositivos táctiles del estudiante." },
    { criterio: "Accesibilidad", desc: "Pautas de inclusión para discapacidades cognitivas o sensoriales.", score: "4", notas: "Facilidades de audio y dictados multimedia, con retos accesibles." },
    { criterio: "Reusabilidad", desc: "Estructura modular reutilizable en múltiples situaciones pedagógicas.", score: "5", notas: "Excelente opción de empotrar en cualquier sitio y reutilizar las actividades creadas." },
    { criterio: "Cumplimiento de Estándares", desc: "Aceptación de especificaciones de metadatos o interoperabilidad LTI.", score: "4", notas: "Vínculo integrado LTI de Moodle, pero la exportación SCORM está restringida a premium." }
  ]);

  // Interactive CODA States
  const [codaReadWorks, setCodaReadWorks] = useState([
    { criterio: "Objetivos y coherencia didáctica", desc: "Definición clara de objetivos y adecuación curricular.", score: "5", notas: "Unidades bien definidas con propósitos específicos alineados a destrezas de lectura." },
    { criterio: "Calidad de los contenidos", desc: "Veracidad, precisión y nivel académico ajustado.", score: "5", notas: "Garantía de curaduría profesional del material expuesto." },
    { criterio: "Capacidad de generar aprendizaje", desc: "Estímulo de la reflexión crítica y autoaprendizaje.", score: "5", notas: "Los textos obligan a desarrollar hábitos intelectuales profundos de compresión." },
    { criterio: "Interactividad y adaptabilidad", desc: "Feedback adaptativo según elecciones del usuario.", score: "3", notas: "Esquemas planos sencillos que no ramifican activamente las lecturas." },
    { criterio: "Motivación", desc: "Capacidad de motivar e involucrar la curiosidad autónoma.", score: "2", notas: "Estructura aburrida visualmente y sin elementos interactivos." },
    { criterio: "Formato y diseño", desc: "Estética y organización de material interactivo.", score: "4", notas: "Agradable por su higiene visual pero en exceso modesto." },
    { criterio: "Usabilidad", desc: "Fácil de operar y de interfaz interactiva amigable.", score: "5", notas: "Totalmente evidente de operar para cualquier niño." },
    { criterio: "Accesibilidad", desc: "Atención a la inclusión social y sensorial.", score: "3", notas: "Opción de audios naturales, pero con limitantes de paletas o de teclado." },
    { criterio: "Reusabilidad", desc: "Multipropósito en distintos niveles o temas.", score: "4", notas: "Fácilmente asignable a una clase diferente o temas libres." },
    { criterio: "Interoperabilidad", desc: "Soporte de despliegue en distintas plataformas.", score: "4", notas: "Se conecta eficientemente con las LMS escolares de mayor uso." }
  ]);

  const [codaEducaPlay, setCodaEducaPlay] = useState([
    { criterio: "Objetivos y coherencia didáctica", desc: "Definición clara de objetivos y adecuación curricular.", score: "4", notas: "Asesorado por un medidor de calidad que ayuda al profesor a estructurarlos." },
    { criterio: "Calidad de los contenidos", desc: "Veracidad, precisión y nivel académico ajustado.", score: "4", notas: "Aceptable, aunque algunos recursos de la librería pública tienen errores menores." },
    { criterio: "Capacidad de generar aprendizaje", desc: "Estímulo de la reflexión crítica y autoaprendizaje.", score: "4", notas: "Facilita la autoevaluación interactiva, repetición y fijación de ideas." },
    { criterio: "Interactividad y adaptabilidad", desc: "Feedback adaptativo según elecciones del usuario.", score: "5", notas: "Altísima interactividad con tiempo límite y intentos regulados." },
    { criterio: "Motivación", desc: "Capacidad de motivar e involucrar la curiosidad autónoma.", score: "5", notas: "Muy entusiasta; sistema competitivo que divierte de forma directa." },
    { criterio: "Formato y diseño", desc: "Estética y organización de material interactivo.", score: "3", notas: "Los anuncios gráficos en la versión libre dañan la experiencia visual." },
    { criterio: "Usabilidad", desc: "Fácil de operar y de interfaz interactiva amigable.", score: "4", notas: "Sencillo de jugar e intuitivo por su dinámica visual." },
    { criterio: "Accesibilidad", desc: "Atención a la inclusión social y sensorial.", score: "4", notas: "Facilidades auditivas variadas y juego directo sin registros obligatorios." },
    { criterio: "Reusabilidad", desc: "Multipropósito en distintos niveles o temas.", score: "5", notas: "Altísima versatilidad, un mismo juego se comparte con link, pin o iframe." },
    { criterio: "Interoperabilidad", desc: "Soporte de despliegue en distintas plataformas.", score: "4", notas: "Conexión LTI directa en campus virtuales institucionales." }
  ]);

  // Interactive REEVES States
  const [reevesReadWorks, setReevesReadWorks] = useState([
    { dimension: "Epistemología", izq: "Objetivism", der: "Constructivism", score: "2", notas: "ReadWorks asume que el conocimiento se procesa de forma objetiva en el pasaje literario." },
    { dimension: "Filosofía pedagógica", izq: "Conductista", der: "Cognitiva/Humanista", score: "4", notas: "Centrada en el desarrollo cognitivo humano profundo de competencias lectoescritoras." },
    { dimension: "Psicología del aprendizaje", izq: "Independiente", der: "Cognitivo-Procesal", score: "4", notas: "Analiza exhaustivamente las estrategias y fases mentales de comprensión." },
    { dimension: "Orientación de objetivos", izq: "Límitados", der: "Abiertos (Curriculares)", score: "2", notas: "Apunta al cumplimiento exacto de competencias Common Core K-12." },
    { dimension: "Rol del profesor", izq: "Instructor", der: "Facilitador / Tutor", score: "3", notas: "El docente es el guía de la clase y asignador de lecturas curadas." },
    { dimension: "Motivación", izq: "Extrínseca", der: "Intrínseca", score: "4", notas: "Fomento de motivación intrínseca mediante la lectura de temas científicos interesantes." },
    { dimension: "Estructura pedagógica", izq: "Rígida (Lineal)", der: "Flexible", score: "2", notas: "Secuencia didáctica de pasajes asignados con preguntas fijas." },
    { dimension: "Control del aprendiz", izq: "Bajo (Predefinido)", der: "Alto (Autónomo)", score: "2", notas: "El alumno debe avanzar secuencialmente a través del texto asignado." },
    { dimension: "Actividad del usuario", izq: "Pasivo-Receptivo", der: "Activo-Creador", score: "3", notas: "Lector reflexivo con ejercicios interactivos cerrados." },
    { dimension: "Aprendizaje cooperativo", izq: "Individual", der: "Colaborativo", score: "1", notas: "Orientación primordialmente individual y autónoma del discente." }
  ]);

  const [reevesEducaPlay, setReevesEducaPlay] = useState([
    { dimension: "Epistemología", izq: "Objetivism", der: "Constructivism", score: "3", notas: "Carga constructivista lúdica pero con fuerte fijación factual." },
    { dimension: "Filosofía pedagógica", izq: "Conductista", der: "Cognitiva/Humanista", score: "3", notas: "Refuerzo por puntajes rápidos con estimulación a la destreza mental." },
    { dimension: "Psicología del aprendizaje", izq: "Independiente", der: "Cognitivo-Procesal", score: "3", notas: "Fuerte interacción inmediata de acierto/error sobre el estímulo." },
    { dimension: "Orientación de objetivos", izq: "Límitados", der: "Abiertos (Curriculares)", score: "4", notas: "Permite una gama flexible de juegos creados libremente." },
    { dimension: "Rol del profesor", izq: "Instructor", der: "Facilitador / Tutor", score: "4", notas: "Profesor ejerce como autor instruccional de sus propios juegos." },
    { dimension: "Motivación", izq: "Extrínseca", der: "Intrínseca", score: "5", notas: "Elevado enganche por competencia lúdica de tabla de clasificaciones." },
    { dimension: "Estructura pedagógica", izq: "Rígida (Lineal)", der: "Flexible", score: "4", notas: "Formatos de juego variados con dinámicas de tiempo y puntuación." },
    { dimension: "Control del aprendiz", izq: "Bajo (Predefinido)", der: "Alto (Autónomo)", score: "4", notas: "El aprendiz decide en qué juegos participar e interactuar de forma autónoma." },
    { dimension: "Actividad del usuario", izq: "Pasivo-Receptivo", der: "Activo-Creador", score: "5", notas: "Nivel de dinamismo total, el estudiante pulsa, asocia y escribe velozmente." },
    { dimension: "Aprendizaje cooperativo", izq: "Individual", der: "Colaborativo", score: "3", notas: "Facilidades de retos asincrónicos utilizando el pin escolar." }
  ]);

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Subnavigation Tabs */}
      <div className="flex border-b border-slate-200 bg-slate-50 p-1.5 rounded-xl gap-2 w-max max-w-full">
        <button
          onClick={() => setActiveTab("modelos")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
            activeTab === "modelos"
              ? "bg-[#1a3a5c] text-white shadow-sm"
              : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
          }`}
        >
          <Layers className="h-4 w-4" />
          TAB 2.1 - Seleccionando Modelos
        </button>
        <button
          onClick={() => setActiveTab("recursos")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
            activeTab === "recursos"
              ? "bg-[#1a3a5c] text-white shadow-sm"
              : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
          }`}
        >
          <BookOpen className="h-4 w-4" />
          TAB 2.2 - Recursos Educativos Digitales
        </button>
      </div>

      {activeTab === "modelos" ? (
        // ------------------------------------
        // TAB 2.1 - SELECCIONANDO MODELOS
        // ------------------------------------
        <div className="space-y-12 animate-fade-in">
          <div className="text-left max-w-3xl space-y-2">
            <h2 className="text-2xl font-extrabold text-slate-800">
              Modelos de Evaluación Analizados
            </h2>
            <p className="text-sm text-slate-500">
              Análisis comparativo y descriptivo sobre los modelos de evaluación de calidad de Recursos Educativos Digitales, abarcando marcos didácticos, técnicos e híbridos como LORI, CODA, Reeves, FURPS, McCall y la Norma UNE 71362.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {EVALUATION_MODELS.map((model) => {
              const isCoda = model.id === "coda";
              const isLori = model.id === "lori";

              return (
                <div
                  key={model.id}
                  className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 flex flex-col justify-between hover:shadow-lg transition-all duration-300 relative overflow-hidden"
                >
                  {/* Visual Category Pill Indicator */}
                  <div className="absolute top-0 right-0 h-1.5 w-full bg-[#1a3a5c]" />

                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-blue-500 block">
                        Modelo de Calidad / Evaluación
                      </span>
                      <h3 className="text-lg font-bold text-slate-800 mt-1">
                        {model.nombre}
                      </h3>
                      <p className="text-xs text-slate-500 mt-2 leading-relaxed font-sans min-h-[50px]">
                        {model.descripcion}
                      </p>
                    </div>

                    {/* Criteria Visualization */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-widest font-mono flex items-center gap-1.5 border-b border-slate-100 pb-2">
                        <FileText className="h-3.5 w-3.5 text-[#2196F3]" />
                        Criterios / Estructura
                      </h4>

                      {isCoda && (
                        <div className="overflow-x-auto">
                          <table className="w-full text-[10px] font-sans text-left border-collapse border border-slate-100">
                            <thead>
                              <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100">
                                <th className="p-1 px-2">Criterio</th>
                                <th className="p-1 px-2">Foco Evaluado</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr className="border-b border-slate-50 hover:bg-slate-50/50">
                                <td className="p-1 px-2 font-medium text-slate-705">Calidad de contenido</td>
                                <td className="p-1 px-2 text-slate-500">Curaduría y veracidad.</td>
                              </tr>
                              <tr className="border-b border-slate-50 hover:bg-slate-50/50">
                                <td className="p-1 px-2 font-medium text-slate-705">Usabilidad</td>
                                <td className="p-1 px-2 text-slate-500">Diseño intuitivo.</td>
                              </tr>
                              <tr className="border-b border-slate-50 hover:bg-slate-50/50">
                                <td className="p-1 px-2 font-medium text-slate-705">Accesibilidad</td>
                                <td className="p-1 px-2 text-slate-500">Inclusión de alumnos.</td>
                              </tr>
                              <tr className="border-b border-slate-50 hover:bg-slate-50/50">
                                <td className="p-1 px-2 font-medium text-slate-705">Reusabilidad</td>
                                <td className="p-1 px-2 text-slate-500">Formatos modulares.</td>
                              </tr>
                              <tr className="hover:bg-slate-50/50">
                                <td className="p-1 px-2 font-medium text-slate-705">Interactividad</td>
                                <td className="p-1 px-2 text-slate-400">Feedback adaptativo.</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      )}

                      {isLori && (
                        <div className="flex flex-wrap gap-1">
                          {model.criterios.map((crit, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[9px] font-medium border border-slate-200/50"
                              title={crit.descripcion}
                            >
                              {idx + 1}. {crit.nombre.split(" ").slice(1).join(" ")}
                            </span>
                          ))}
                        </div>
                      )}

                      {!isCoda && !isLori && (
                        <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1 scrollbar-thin">
                          {model.criterios.map((crit, idx) => (
                            <div key={idx} className="p-1.5 bg-blue-50/20 border border-blue-100/30 rounded-lg">
                              <span className="font-bold text-[10px] text-slate-800 block">{crit.nombre}</span>
                              <span className="text-[10px] text-slate-500 block leading-tight mt-0.5">{crit.descripcion}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Pros and Cons */}
                    <div className="grid grid-cols-1 gap-4 pt-4 border-t border-slate-105 min-h-[160px]">
                      {/* Pros */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-extrabold uppercase text-emerald-600 tracking-wider font-mono flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                          Ventajas
                        </span>
                        <ul className="space-y-1">
                          {model.pros.map((pro, idx) => (
                            <li key={idx} className="text-[11px] text-slate-600 leading-normal font-sans pl-1.5 relative before:content-[''] before:absolute before:left-0 before:top-2 before:h-1 before:w-1 before:bg-emerald-500 before:rounded-full">
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Contras */}
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-extrabold uppercase text-rose-600 tracking-wider font-mono flex items-center gap-1">
                          <XCircle className="h-3.5 w-3.5 text-rose-500" />
                          Limitaciones
                        </span>
                        <ul className="space-y-1">
                          {model.contras.map((contra, idx) => (
                            <li key={idx} className="text-[11px] text-slate-600 leading-normal font-sans pl-1.5 relative before:content-[''] before:absolute before:left-0 before:top-2 before:h-1 before:w-1 before:bg-rose-500 before:rounded-full">
                              {contra}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

           {/* Evaluation of Digital Educational Resources with Selected Models */}
          <div className="bg-white rounded-3xl shadow-md border border-slate-100 p-6 md:p-8 space-y-12">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-800">
                Evaluación de los Recursos Educativos Digitales con los Modelos Seleccionados
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Diagnóstico interactivo y valorativo de ReadWorks y EducaPlay bajo los tres marcos de calidad.
              </p>
            </div>

            {/* ========================================================
                BLOQUE 1 - EVALUACIÓN CON MODELO LORI
               ======================================================== */}
            <div className="space-y-8">
              <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#2196F3]" />
                  Aplicación del Modelo LORI
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  El instrumento LORI (Learning Object Review Instrument) es un marco estructural de alta madurez académica que facilita la evaluación cuantitativa de recursos didácticos digitales. Valora 9 dimensiones críticas que abarcan desde el rigor curricular y didáctico hasta la accesibilidad y el apego a estándares de metadatos interoperables, puntuando cada ítem de 1 (peor) a 5 (mejor) con rúbricas cuantitativas fijas o la opción N/A si el criterio no es aplicable.
                </p>
              </div>

              {/* TABLA LORI - READWORKS */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#1a3a5c] font-mono">
                    TABLA LORI - Recurso 1: ReadWorks
                  </span>
                  <span className="text-[10px] text-slate-400 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-md font-mono">
                    Promedio: {(loriReadWorks.reduce((acc, row) => acc + (row.score === "N/A" ? 0 : parseInt(row.score)), 0) / loriReadWorks.filter(row => row.score !== "N/A").length || 0).toFixed(2)} / 5.0
                  </span>
                </div>

                <div className="overflow-x-auto select-none rounded-xl border border-slate-100">
                  <table className="w-full text-left font-sans text-xs border-collapse min-w-[750px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100 font-mono text-[10px]">
                        <th className="p-2.5 border-r border-slate-100 w-[15%]">Criterio</th>
                        <th className="p-2.5 border-r border-slate-100 w-[20%]">Descripción</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">1</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">2</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">3</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">4</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">5</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">N/A</th>
                        <th className="p-2.5 w-[35%]">Notas</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {loriReadWorks.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/30">
                          <td className="p-2.5 border-r border-slate-100 font-bold text-slate-800 text-[11px] leading-snug">
                            {idx + 1}. {row.criterio}
                          </td>
                          <td className="p-2.5 border-r border-slate-100 text-slate-500 text-[10px] leading-snug">
                            {row.desc}
                          </td>
                          {[1, 2, 3, 4, 5].map((val) => (
                            <td key={val} className="p-2.5 border-r border-slate-100 text-center">
                              <input
                                type="radio"
                                name={`lori-rw-${idx}`}
                                checked={row.score === String(val)}
                                onChange={() => {
                                  const updated = [...loriReadWorks];
                                  updated[idx].score = String(val);
                                  setLoriReadWorks(updated);
                                }}
                                className="cursor-pointer h-3.5 w-3.5 text-blue-600 focus:ring-blue-500 border-slate-300"
                              />
                            </td>
                          ))}
                          <td className="p-2.5 border-r border-slate-100 text-center">
                            <input
                              type="radio"
                              name={`lori-rw-${idx}`}
                              checked={row.score === "N/A"}
                              onChange={() => {
                                const updated = [...loriReadWorks];
                                updated[idx].score = "N/A";
                                setLoriReadWorks(updated);
                              }}
                              className="cursor-pointer h-3.5 w-3.5 text-slate-400 focus:ring-slate-400 border-slate-300"
                            />
                          </td>
                          <td className="p-2">
                            <textarea
                              value={row.notas}
                              onChange={(e) => {
                                const updated = [...loriReadWorks];
                                updated[idx].notas = e.target.value;
                                setLoriReadWorks(updated);
                              }}
                              placeholder="Escribir notas de calidad..."
                              className="w-full text-[10px] p-1.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700 min-h-[45px] leading-normal"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* TABLA LORI - EDUCAPLAY */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#1a3a5c] font-mono">
                    TABLA LORI - Recurso 2: EducaPlay
                  </span>
                  <span className="text-[10px] text-slate-400 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-md font-mono">
                    Promedio: {(loriEducaPlay.reduce((acc, row) => acc + (row.score === "N/A" ? 0 : parseInt(row.score)), 0) / loriEducaPlay.filter(row => row.score !== "N/A").length || 0).toFixed(2)} / 5.0
                  </span>
                </div>

                <div className="overflow-x-auto select-none rounded-xl border border-slate-100">
                  <table className="w-full text-left font-sans text-xs border-collapse min-w-[750px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100 font-mono text-[10px]">
                        <th className="p-2.5 border-r border-slate-100 w-[15%]">Criterio</th>
                        <th className="p-2.5 border-r border-slate-100 w-[20%]">Descripción</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">1</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">2</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">3</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">4</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">5</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">N/A</th>
                        <th className="p-2.5 w-[35%]">Notas</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {loriEducaPlay.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/30">
                          <td className="p-2.5 border-r border-slate-100 font-bold text-slate-800 text-[11px] leading-snug">
                            {idx + 1}. {row.criterio}
                          </td>
                          <td className="p-2.5 border-r border-slate-100 text-slate-500 text-[10px] leading-snug">
                            {row.desc}
                          </td>
                          {[1, 2, 3, 4, 5].map((val) => (
                            <td key={val} className="p-2.5 border-r border-slate-100 text-center">
                              <input
                                type="radio"
                                name={`lori-ep-${idx}`}
                                checked={row.score === String(val)}
                                onChange={() => {
                                  const updated = [...loriEducaPlay];
                                  updated[idx].score = String(val);
                                  setLoriEducaPlay(updated);
                                }}
                                className="cursor-pointer h-3.5 w-3.5 text-blue-600 focus:ring-blue-500 border-slate-300"
                              />
                            </td>
                          ))}
                          <td className="p-2.5 border-r border-slate-105 text-center">
                            <input
                              type="radio"
                              name={`lori-ep-${idx}`}
                              checked={row.score === "N/A"}
                              onChange={() => {
                                const updated = [...loriEducaPlay];
                                updated[idx].score = "N/A";
                                setLoriEducaPlay(updated);
                              }}
                              className="cursor-pointer h-3.5 w-3.5 text-slate-400 focus:ring-slate-400 border-slate-300"
                            />
                          </td>
                          <td className="p-2">
                            <textarea
                              value={row.notas}
                              onChange={(e) => {
                                const updated = [...loriEducaPlay];
                                updated[idx].notas = e.target.value;
                                setLoriEducaPlay(updated);
                              }}
                              placeholder="Escribir notas de calidad..."
                              className="w-full text-[10px] p-1.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700 min-h-[45px] leading-normal"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ========================================================
                BLOQUE 2 - EVALUACIÓN CON MODELO CODA
               ======================================================== */}
            <div className="space-y-8 pt-8 border-t border-slate-100">
              <div className="p-4 bg-teal-50/40 rounded-2xl border border-teal-100/50">
                <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" />
                  Aplicación del Modelo CODA
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  El modelo CODA (Calidad de Objetos de Aprendizaje) se diferencia por estructurar de forma simétrica 10 dimensiones integrales: 5 criterios específicamente didácticos/pedagógicos y 5 criterios estrictamente tecnológicos de diseño, usabilidad, accesibilidad e interoperabilidad. Es una herramienta diseñada de manera comprensible que asiste de forma ágil a los docentes en el aula escolar para orientarse en la selección e ingeniería de REDs.
                </p>
              </div>

              {/* TABLA CODA - READWORKS */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#1a3a5c] font-mono">
                    TABLA CODA - Recurso 1: ReadWorks
                  </span>
                  <span className="text-[10px] text-slate-400 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-md font-mono">
                    Promedio: {(codaReadWorks.reduce((acc, row) => acc + (row.score === "N/A" ? 0 : parseInt(row.score)), 0) / codaReadWorks.filter(row => row.score !== "N/A").length || 0).toFixed(2)} / 5.0
                  </span>
                </div>

                <div className="overflow-x-auto select-none rounded-xl border border-slate-100">
                  <table className="w-full text-left font-sans text-xs border-collapse min-w-[750px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100 font-mono text-[10px]">
                        <th className="p-2.5 border-r border-slate-100 w-[15%]">Criterio</th>
                        <th className="p-2.5 border-r border-slate-100 w-[20%]">Descripción</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">1</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">2</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">3</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">4</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">5</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">N/A</th>
                        <th className="p-2.5 w-[35%]">Notas</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {codaReadWorks.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/30">
                          <td className="p-2.5 border-r border-slate-100 font-bold text-slate-800 text-[11px] leading-snug">
                            {idx + 1}. {row.criterio}
                          </td>
                          <td className="p-2.5 border-r border-slate-100 text-slate-500 text-[10px] leading-snug">
                            {row.desc}
                          </td>
                          {[1, 2, 3, 4, 5].map((val) => (
                            <td key={val} className="p-2.5 border-r border-slate-100 text-center">
                              <input
                                type="radio"
                                name={`coda-rw-${idx}`}
                                checked={row.score === String(val)}
                                onChange={() => {
                                  const updated = [...codaReadWorks];
                                  updated[idx].score = String(val);
                                  setCodaReadWorks(updated);
                                }}
                                className="cursor-pointer h-3.5 w-3.5 text-teal-600 focus:ring-teal-500 border-slate-300"
                              />
                            </td>
                          ))}
                          <td className="p-2.5 border-r border-slate-100 text-center">
                            <input
                              type="radio"
                              name={`coda-rw-${idx}`}
                              checked={row.score === "N/A"}
                              onChange={() => {
                                const updated = [...codaReadWorks];
                                updated[idx].score = "N/A";
                                setCodaReadWorks(updated);
                              }}
                              className="cursor-pointer h-3.5 w-3.5 text-slate-400 focus:ring-slate-400 border-slate-300"
                            />
                          </td>
                          <td className="p-2">
                            <textarea
                              value={row.notas}
                              onChange={(e) => {
                                const updated = [...codaReadWorks];
                                updated[idx].notas = e.target.value;
                                setCodaReadWorks(updated);
                              }}
                              placeholder="Escribir notas de calidad..."
                              className="w-full text-[10px] p-1.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-teal-500 text-slate-700 min-h-[45px] leading-normal"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* TABLA CODA - EDUCAPLAY */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#1a3a5c] font-mono">
                    TABLA CODA - Recurso 2: EducaPlay
                  </span>
                  <span className="text-[10px] text-slate-400 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-md font-mono">
                    Promedio: {(codaEducaPlay.reduce((acc, row) => acc + (row.score === "N/A" ? 0 : parseInt(row.score)), 0) / codaEducaPlay.filter(row => row.score !== "N/A").length || 0).toFixed(2)} / 5.0
                  </span>
                </div>

                <div className="overflow-x-auto select-none rounded-xl border border-slate-100">
                  <table className="w-full text-left font-sans text-xs border-collapse min-w-[750px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100 font-mono text-[10px]">
                        <th className="p-2.5 border-r border-slate-100 w-[15%]">Criterio</th>
                        <th className="p-2.5 border-r border-slate-100 w-[20%]">Descripción</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">1</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">2</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">3</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">4</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">5</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[5%]">N/A</th>
                        <th className="p-2.5 w-[35%]">Notas</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {codaEducaPlay.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/30">
                          <td className="p-2.5 border-r border-slate-100 font-bold text-slate-800 text-[11px] leading-snug">
                            {idx + 1}. {row.criterio}
                          </td>
                          <td className="p-2.5 border-r border-slate-100 text-slate-500 text-[10px] leading-snug">
                            {row.desc}
                          </td>
                          {[1, 2, 3, 4, 5].map((val) => (
                            <td key={val} className="p-2.5 border-r border-slate-100 text-center">
                              <input
                                type="radio"
                                name={`coda-ep-${idx}`}
                                checked={row.score === String(val)}
                                onChange={() => {
                                  const updated = [...codaEducaPlay];
                                  updated[idx].score = String(val);
                                  setCodaEducaPlay(updated);
                                }}
                                className="cursor-pointer h-3.5 w-3.5 text-teal-600 focus:ring-teal-500 border-slate-300"
                              />
                            </td>
                          ))}
                          <td className="p-2.5 border-r border-slate-105 text-center">
                            <input
                              type="radio"
                              name={`coda-ep-${idx}`}
                              checked={row.score === "N/A"}
                              onChange={() => {
                                const updated = [...codaEducaPlay];
                                updated[idx].score = "N/A";
                                setCodaEducaPlay(updated);
                              }}
                              className="cursor-pointer h-3.5 w-3.5 text-slate-400 focus:ring-slate-400 border-slate-300"
                            />
                          </td>
                          <td className="p-2">
                            <textarea
                              value={row.notas}
                              onChange={(e) => {
                                const updated = [...codaEducaPlay];
                                updated[idx].notas = e.target.value;
                                setCodaEducaPlay(updated);
                              }}
                              placeholder="Escribir notas de calidad..."
                              className="w-full text-[10px] p-1.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-teal-500 text-slate-700 min-h-[45px] leading-normal"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* ========================================================
                BLOQUE 3 - EVALUACIÓN CON MODELO REEVES
               ======================================================== */}
            <div className="space-y-8 pt-8 border-t border-slate-100">
              <div className="p-4 bg-indigo-50/40 rounded-2xl border border-indigo-100/50">
                <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Info className="h-4 w-4 text-indigo-600" />
                  Aplicación del Modelo REEVES
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  El modelo de Thomas Reeves (1994) es un referente epistemológico fundamental para el análisis de sistemas educativos hipermedia y multimediales complejos. En lugar de puntuaciones rígidas lineales de estilo tradicional, Reeves utiliza escalas de diferencial semántico bipolar con polos opuestos definidos para calibrar 10 dimensiones cruciales (tales como la teoría del conocimiento constructivista frente a la objetivista, la psicología conductual frente a la cognitiva, y niveles de control del aprendiz).
                </p>
              </div>

              {/* TABLA REEVES - READWORKS */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#1a3a5c] font-mono">
                    TABLA REEVES - Recurso 1: ReadWorks
                  </span>
                  <span className="text-[10px] text-slate-400 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-md font-mono">
                    Orientación: Cognitiva - Objetivista Dirigida
                  </span>
                </div>

                <div className="overflow-x-auto select-none rounded-xl border border-slate-100">
                  <table className="w-full text-left font-sans text-xs border-collapse min-w-[750px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100 font-mono text-[10px]">
                        <th className="p-2.5 border-r border-slate-100 w-[15%]">Dimensión Reeves</th>
                        <th className="p-2.5 border-r border-slate-100 text-right w-[15%]">Polo Izquierdo (1)</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[25%] text-slate-500">Gradiente de 1 a 5 (Polarión Bipolar)</th>
                        <th className="p-2.5 border-r border-slate-100 text-left w-[15%]">Polo Derecho (5)</th>
                        <th className="p-2.5 w-[30%]">Análisis de los Autores</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {reevesReadWorks.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/30">
                          <td className="p-2.5 border-r border-slate-100 font-bold text-slate-800 text-[11px] leading-snug">
                            {idx + 1}. {row.dimension}
                          </td>
                          <td className="p-2.5 border-r border-slate-100 text-right font-medium text-slate-500 text-[10px] leading-tight">
                            {row.izq}
                          </td>
                          <td className="p-2.5 border-r border-slate-100 text-center">
                            <div className="flex items-center justify-center gap-1.5 font-mono">
                              {[1, 2, 3, 4, 5].map((val) => (
                                <button
                                  key={val}
                                  onClick={() => {
                                    const updated = [...reevesReadWorks];
                                    updated[idx].score = String(val);
                                    setReevesReadWorks(updated);
                                  }}
                                  type="button"
                                  className={`h-6 w-6 rounded text-[10px] font-bold transition-all ${
                                    row.score === String(val)
                                      ? "bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-500"
                                      : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                                  }`}
                                >
                                  {val}
                                </button>
                              ))}
                            </div>
                          </td>
                          <td className="p-2.5 border-r border-slate-105 text-left font-medium text-indigo-700 text-[10px] leading-tight">
                            {row.der}
                          </td>
                          <td className="p-2">
                            <textarea
                              value={row.notas}
                              onChange={(e) => {
                                const updated = [...reevesReadWorks];
                                updated[idx].notas = e.target.value;
                                setReevesReadWorks(updated);
                              }}
                              placeholder="Escribir justificación de diferencial semántico..."
                              className="w-full text-[10px] p-1.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700 min-h-[45px] leading-normal"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* TABLA REEVES - EDUCAPLAY */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#1a3a5c] font-mono">
                    TABLA REEVES - Recurso 2: EducaPlay
                  </span>
                  <span className="text-[10px] text-slate-400 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-md font-mono">
                    Orientación: Constructivista - Lúdica - Activa
                  </span>
                </div>

                <div className="overflow-x-auto select-none rounded-xl border border-slate-100">
                  <table className="w-full text-left font-sans text-xs border-collapse min-w-[750px]">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-100 font-mono text-[10px]">
                        <th className="p-2.5 border-r border-slate-100 w-[15%]">Dimensión Reeves</th>
                        <th className="p-2.5 border-r border-slate-100 text-right w-[15%]">Polo Izquierdo (1)</th>
                        <th className="p-2.5 border-r border-slate-100 text-center w-[25%] text-slate-500">Gradiente de 1 a 5 (Polarión Bipolar)</th>
                        <th className="p-2.5 border-r border-slate-100 text-left w-[15%]">Polo Derecho (5)</th>
                        <th className="p-2.5 w-[30%]">Análisis de los Autores</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {reevesEducaPlay.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/30">
                          <td className="p-2.5 border-r border-slate-100 font-bold text-slate-800 text-[11px] leading-snug">
                            {idx + 1}. {row.dimension}
                          </td>
                          <td className="p-2.5 border-r border-slate-100 text-right font-medium text-slate-500 text-[10px] leading-tight">
                            {row.izq}
                          </td>
                          <td className="p-2.5 border-r border-slate-100 text-center">
                            <div className="flex items-center justify-center gap-1.5 font-mono">
                              {[1, 2, 3, 4, 5].map((val) => (
                                <button
                                  key={val}
                                  onClick={() => {
                                    const updated = [...reevesEducaPlay];
                                    updated[idx].score = String(val);
                                    setReevesEducaPlay(updated);
                                  }}
                                  type="button"
                                  className={`h-6 w-6 rounded text-[10px] font-bold transition-all ${
                                    row.score === String(val)
                                      ? "bg-indigo-600 text-white shadow-sm ring-1 ring-indigo-500"
                                      : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                                  }`}
                                >
                                  {val}
                                </button>
                              ))}
                            </div>
                          </td>
                          <td className="p-2.5 border-r border-slate-105 text-left font-medium text-indigo-700 text-[10px] leading-tight">
                            {row.der}
                          </td>
                          <td className="p-2">
                            <textarea
                              value={row.notas}
                              onChange={(e) => {
                                const updated = [...reevesEducaPlay];
                                updated[idx].notas = e.target.value;
                                setReevesEducaPlay(updated);
                              }}
                              placeholder="Escribir justificación de diferencial semántico..."
                              className="w-full text-[10px] p-1.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700 min-h-[45px] leading-normal"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Video Embedded Placeholder */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200/60 p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 text-blue-800 rounded-lg">
                <Video className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-base">Sustentación del Módulo en Video</h4>
                <p className="text-xs text-slate-400">Recurso suplementario explicativo del portafolio</p>
              </div>
            </div>

            <div className="relative aspect-video rounded-xl bg-slate-900 border-4 border-slate-800 flex flex-col items-center justify-center text-center overflow-hidden shadow-inner group">
              <div className="absolute inset-0 bg-slate-950/60 flex flex-col items-center justify-center p-4">
                <div className="h-16 w-16 rounded-full bg-[#2196F3] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Video className="h-8 w-8 ml-0.5" />
                </div>
                <span className="text-white font-mono font-bold mt-4 text-xs tracking-wider uppercase bg-[#1a3a5c] px-3.5 py-1.5 rounded-lg border border-white/10 uppercase">
                  [Insertar video aquí]
                </span>
                <p className="text-slate-400 text-xs mt-2 font-sans max-w-sm">
                  Espacio asignado para la incrustación del video de sustentación de los autores María Camila Botina y Diego Fernando Alarcón.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // ------------------------------------
        // TAB 2.2 - RECURSOS EDUCATIVOS DIGITALES
        // ------------------------------------
        <div className="space-y-12 animate-fade-in">
          <div className="text-left max-w-3xl space-y-2">
            <h2 className="text-2xl font-extrabold text-slate-800">
              Recursos Educativos Digitales (RED) Seleccionados
            </h2>
            <p className="text-sm text-slate-500">
              Descripción didáctica, características técnicas, limitaciones y estándares de los dos recursos que conforman el objeto de este portafolio de evaluación.
            </p>
          </div>

          <div className="space-y-12">
            {REDS_DATA.map((red) => (
              <div
                key={red.id}
                className="bg-white rounded-3xl shadow-md border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0"
              >
                {/* Information Area (Columns 1-7) */}
                <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-between space-y-8">
                  <div className="space-y-6">
                    {/* Header */}
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-bold uppercase rounded-md tracking-wider">
                          {red.area}
                        </span>
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase rounded-md tracking-wider">
                          K-12 / Superior
                        </span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800">
                        {red.nombre}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Desarrollado por: <strong className="text-slate-600">{red.autor}</strong>
                      </p>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <span className="text-[10px] tracking-widest font-extrabold text-slate-400 uppercase font-mono block">
                        Descripción Didáctica
                      </span>
                      <p className="text-xs text-slate-600 leading-relaxed font-sans">
                        {red.descripcion}
                      </p>
                    </div>

                    {/* Features & Limitations Split */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Features */}
                      <div className="space-y-2.5">
                        <span className="text-[10px] tracking-wider font-bold text-emerald-700 uppercase font-mono flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          Características Fuertes
                        </span>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {red.caracteristicas.map((item, id) => (
                            <li key={id} className="leading-snug pl-1 relative before:content-[''] before:absolute before:-left-1 before:top-2 before:h-1 before:w-1 before:bg-emerald-500 before:rounded-full">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Limitations */}
                      <div className="space-y-2.5">
                        <span className="text-[10px] tracking-wider font-bold text-rose-700 uppercase font-mono flex items-center gap-1.5">
                          <XCircle className="h-4 w-4 text-rose-500" />
                          Limitaciones Críticas
                        </span>
                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {red.limitaciones.map((item, id) => (
                            <li key={id} className="leading-snug pl-1 relative before:content-[''] before:absolute before:-left-1 before:top-2 before:h-1 before:w-1 before:bg-rose-500 before:rounded-full">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Standards */}
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-100/80 space-y-1.5">
                      <span className="text-[10px] tracking-wider font-extrabold text-indigo-700 uppercase font-mono block">
                        Estándares Técnicos e Integración Moodle/LTI
                      </span>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {red.estandares}
                      </p>
                    </div>
                  </div>

                  {/* Resource Link Trigger Button */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
                    <div className="text-[11px] text-slate-400">
                      Repositorio oficial: <span className="font-mono text-slate-500">{red.enlaceRepositorio}</span>
                    </div>
                    <a
                      href={red.enlaceRed}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="px-5 py-2.5 bg-[#1a3a5c] text-white text-xs font-semibold rounded-lg shadow hover:bg-blue-950 hover:shadow-lg transition-all duration-300 flex items-center gap-2 group cursor-pointer"
                    >
                      Visitar Portal del RED
                      <ExternalLink className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>

                {/* Custom Highlighted Border Screenshot Container with Replace Button */}
                <div className="lg:col-span-12 xl:col-span-5 relative bg-slate-50 border-t lg:border-t-0 lg:border-l border-slate-205 min-h-[300px] flex flex-col justify-center items-center p-6 bg-gradient-to-br from-slate-50 to-slate-100/50">
                  <div className="w-full max-w-[340px] space-y-4">
                    
                    {/* The container requested: highlighted border, light gray bg, centered text, image icon */}
                    <div className="border-2 border-dashed border-[#2196F3] bg-slate-100 rounded-2xl p-5 flex flex-col items-center justify-center text-center shadow-sm relative min-h-[220px] overflow-hidden transition-all duration-300">
                      {screenshots[red.id] ? (
                        <>
                          <img
                            src={screenshots[red.id]!}
                            alt={`Captura ${red.nombre}`}
                            className="absolute inset-0 w-full h-full object-cover rounded-xl"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-[#1a3a5c]/40 hover:bg-[#1a3a5c]/20 transition-all duration-300 flex items-center justify-center opacity-0 hover:opacity-100 rounded-xl">
                            <span className="text-white text-xs font-semibold bg-[#1a3a5c] px-3 py-1.5 rounded-lg shadow">
                              Captura Activa
                            </span>
                          </div>
                        </>
                      ) : (
                        <div className="space-y-3 flex flex-col items-center py-4">
                          <div className="p-3 bg-blue-100 text-[#2196F3] rounded-full">
                            <Image className="h-6 w-6" />
                          </div>
                          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block font-sans">
                            [ Captura de pantalla {red.nombre} ]
                          </span>
                          <p className="text-[10px] text-slate-400 max-w-[200px] leading-relaxed">
                            Contenedor de captura de pantalla interactivo para {red.nombre}.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Interactive controls: button to replace */}
                    <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono text-slate-400 uppercase">Estado: {screenshots[red.id] ? "Cargada de URL" : "Marcador de posición"}</span>
                        {screenshots[red.id] && (
                          <button
                            onClick={() => {
                              const next = { ...screenshots };
                              next[red.id] = null;
                              setScreenshots(next);
                            }}
                            className="text-[9px] font-bold text-rose-500 hover:underline"
                          >
                            Quitar Imagen
                          </button>
                        )}
                      </div>

                      {showImgModal === red.id ? (
                        <div className="space-y-2 animate-fade-in">
                          <input
                            type="text"
                            placeholder="Escribe o pega URL de imagen..."
                            value={customUrl}
                            onChange={(e) => setCustomUrl(e.target.value)}
                            className="w-full text-[11px] p-2 border border-slate-200 rounded bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-700"
                          />
                          <div className="flex gap-1.5 justify-end">
                            <button
                              onClick={() => {
                                setShowImgModal(null);
                                setCustomUrl("");
                              }}
                              className="text-[10px] px-2.5 py-1 text-slate-400 hover:text-slate-600 font-medium"
                            >
                              Cancelar
                            </button>
                            <button
                              onClick={() => {
                                if (customUrl.trim()) {
                                  const next = { ...screenshots };
                                  next[red.id] = customUrl.trim();
                                  setScreenshots(next);
                                  setShowImgModal(null);
                                  setCustomUrl("");
                                }
                              }}
                              className="text-[10px] px-2.5 py-1 bg-[#2196F3] text-white font-semibold rounded hover:bg-blue-600"
                            >
                              Confirmar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => {
                              const next = { ...screenshots };
                              next[red.id] = red.imageUrl;
                              setScreenshots(next);
                            }}
                            className="py-1.5 text-[10px] bg-slate-100 hover:bg-slate-200 font-semibold text-slate-700 rounded-md transition-all flex items-center justify-center gap-1 cursor-pointer"
                          >
                            Ver Ejemplo
                          </button>
                          <button
                            onClick={() => {
                              setShowImgModal(red.id);
                              setCustomUrl("");
                            }}
                            className="py-1.5 text-[10px] bg-[#2196F3] text-white hover:bg-blue-600 font-semibold rounded-md transition-all flex items-center justify-center gap-1 cursor-pointer"
                          >
                            Reemplazar
                          </button>
                        </div>
                      )}
                    </div>
                    
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}
