/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize } from 'lucide-react';

export default function LoriApplication() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? prev : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? prev : prev - 1));
  };

  // Recreación visual de las diapositivas
  const slides = [
    // Slide 1: Title
    <div key="s1" className="flex flex-col items-center justify-center h-full text-center space-y-6">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#2c221e] tracking-tight">MICAP</h1>
      <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#2c221e] max-w-3xl">MODELO INTEGRAL DE CALIDAD POR CAPAS Y PERCEPCIÓN</h2>
      <div className="pt-12 text-base md:text-lg text-[#3d332d] space-y-2">
        <p>Universidad de Santander (UDES)</p>
        <p>Especialización en Aplicación de TIC para la Enseñanza</p>
      </div>
      <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase text-[#3d332d]">UDES — INFORME DE IMPLEMENTACIÓN</div>
    </div>,

    // Slide 2: Introducción
    <div key="s2" className="flex flex-col h-full justify-center p-8 md:p-16 relative">
      <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase text-[#3d332d]">UNIVERSIDAD DE SANTANDER - UDES</div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#2c221e] mb-10 text-center">INTRODUCCIÓN</h2>
      <p className="text-lg md:text-xl text-center text-[#3d332d] leading-relaxed max-w-4xl mx-auto">
        El modelo MICAP surge de la necesidad de fortalecer la enseñanza mediante una selección más rigurosa y contextualizada de Recursos Educativos Digitales (RED). Los modelos tradicionales abordan la calidad de forma fragmentada, evaluando aspectos técnicos o pedagógicos de manera aislada. MICAP integra estándares técnicos con efectividad pedagógica y motivación del usuario, combinando la automatización de metadatos con la experiencia subjetiva del aprendiz. Este enfoque holístico permite evaluar la calidad de forma integral, asegurando que los recursos seleccionados sean técnicamente sólidos, pedagógicamente pertinentes y motivacionalmente efectivos en el aula.
      </p>
    </div>,

    // Slide 3: Problema y Justificación
    <div key="s3" className="flex flex-col h-full p-8 md:p-16 relative">
      <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase text-[#3d332d]">UNIVERSIDAD DE SANTANDER (UDES)</div>
      <h2 className="text-3xl md:text-4xl font-black text-[#2c221e] mb-12 mt-8">PROBLEMA Y<br/>JUSTIFICACIÓN</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-[#3d332d] text-lg">
        <div className="space-y-6">
          <p>Modelos previos como LORI y COdA se aplican de forma aislada: o bien por expertos o bien mediante análisis técnico de metadatos, sin integrar ambas perspectivas.</p>
          <p className="font-bold">Problema central: un RED puede tener metadatos técnicamente correctos y aun así presentar contenido percibido como deficiente por estudiantes y docentes.</p>
        </div>
        <div className="space-y-6">
          <p><strong>Justificación del rediseño:</strong> el Modelo MICAP permite una gestión dinámica y multicapa que supera las limitaciones de los enfoques unidimensionales.</p>
          <p><strong>Beneficios:</strong> reduce la selección de recursos inapropiados, integra criterios técnicos con efectividad pedagógica y percepción del usuario final, y favorece decisiones más informadas en entornos educativos digitales.</p>
        </div>
      </div>
    </div>,

    // Slide 4: Objetivos
    <div key="s4" className="flex flex-col h-full p-8 md:p-16 relative items-center justify-center">
      <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase text-[#3d332d]">UNIVERSIDAD DE SANTANDER (UDES)</div>
      <div className="flex flex-col md:flex-row items-center gap-12 w-full max-w-5xl">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#2c221e] w-full md:w-1/3">OBJETIVOS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full md:w-2/3">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-[#766359] text-white flex items-center justify-center text-3xl font-bold rounded-xl shadow-lg">1</div>
            <p className="text-lg text-[#3d332d]"><strong>Objetivo General:</strong> Evaluar la calidad de los RED integralmente, con un enfoque por capas que garantice efectividad pedagógica y pertinencia en el aula.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-[#766359] text-white flex items-center justify-center text-3xl font-bold rounded-xl shadow-lg">2</div>
            <p className="text-lg text-[#3d332d]"><strong>Objetivos Específicos:</strong> Automatizar la revisión técnica de metadatos, validar la pertinencia pedagógica con juicio experto y medir el impacto motivacional en los estudiantes usuarios finales.</p>
          </div>
        </div>
      </div>
    </div>,

    // Slide 5: Marco Conceptual
    <div key="s5" className="flex flex-col h-full p-8 md:p-16 relative">
      <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase text-[#3d332d]">UNIVERSIDAD DE SANTANDER (UDES)</div>
      <h2 className="text-3xl md:text-4xl font-black text-[#2c221e] mb-12 mt-8">MARCO CONCEPTUAL</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#3d332d]">
        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-xl mb-2">Modelo por Capas (Univ. Nacional)</h3>
            <p>Evaluación estructurada en tres niveles: Gestión (análisis técnico), Expertos (revisión pedagógica) y Usuarios (percepción del aprendiz). Permite una valoración progresiva y complementaria del RED.</p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-2">Norma UNE 71362</h3>
            <p>Estándar que define 15 criterios de calidad para materiales educativos digitales, abarcando dimensiones didácticas, técnicas y de accesibilidad en entornos de aprendizaje.</p>
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-xl mb-2">Modelo COdA</h3>
            <p>Marco de referencia para evaluar la calidad de objetos de aprendizaje en contextos universitarios, considerando pertinencia, coherencia y reutilización del contenido digital.</p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-2">Modelo TAM</h3>
            <p>(Technology Acceptance Model) Evalúa la utilidad percibida y la facilidad de uso como factores determinantes para la adopción tecnológica efectiva por parte de docentes y estudiantes.</p>
          </div>
        </div>
      </div>
    </div>,

    // Slide 6: Metodología
    <div key="s6" className="flex flex-col h-full p-8 md:p-16 relative items-center justify-center">
      <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase text-[#3d332d]">UNIVERSIDAD DE SANTANDER (UDES)</div>
      <div className="flex flex-col md:flex-row items-center gap-12 w-full max-w-5xl">
        <h2 className="text-4xl md:text-5xl font-black text-[#2c221e] w-full md:w-1/3">METODOLOGÍA</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full md:w-2/3">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-[#766359] text-white flex items-center justify-center text-3xl font-bold rounded-xl shadow-lg">1</div>
            <p className="text-xl text-[#3d332d]"><strong>Capa de Gestión:</strong> Análisis automático de disponibilidad, reusabilidad y completitud de metadatos del RED en el repositorio.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-[#766359] text-white flex items-center justify-center text-3xl font-bold rounded-xl shadow-lg">2</div>
            <p className="text-xl text-[#3d332d]"><strong>Capa de Expertos:</strong> Revisión manual de dimensiones educativas, contenido, estética y pertinencia pedagógica por juicio experto.</p>
          </div>
        </div>
      </div>
    </div>,

    // Slide 7: Métrica y Escala de Valoración
    <div key="s7" className="flex flex-col h-full p-8 md:p-16 relative">
      <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase text-[#3d332d]">FAUGET UNIVERSITY</div>
      <h2 className="text-3xl md:text-4xl font-black text-[#2c221e] mb-12 mt-8 text-center">MÉTRICA Y ESCALA DE VALORACIÓN</h2>
      <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full text-lg text-[#3d332d]">
        <div>
          <h3 className="font-bold text-xl mb-3">Capa Técnica (Gestión)</h3>
          <ul className="list-disc pl-8 space-y-2">
            <li>Escala binaria: 0 o 1</li>
            <li>Presencia (1) o ausencia (0) de elementos técnicos</li>
            <li>Ejemplos: disponibilidad de enlace, completitud de metadatos, reusabilidad</li>
            <li>Evaluación automatizada, objetiva y reproducible</li>
            <li>Sin margen de interpretación subjetiva</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-xl mb-3">Capa Humana (Expertos y Usuarios)</h3>
          <ul className="list-disc pl-8 space-y-2">
            <li>Escala Likert: 0 a 5<br/>– 0 = Muy bajo / Ausente<br/>– 5 = Muy alto / Excelente</li>
            <li>Factor de ponderación según nivel de experticia del evaluador</li>
            <li>Permite ajustar el peso relativo de cada dimensión según contexto docente</li>
            <li>Integra juicio pedagógico y percepción del usuario final</li>
          </ul>
        </div>
      </div>
    </div>,

    // Slide 8: Instrumento de Evaluación
    <div key="s8" className="flex flex-col h-full items-center justify-center p-8 md:p-16 relative">
      <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase text-[#3d332d]">UNIVERSIDAD DE SANTANDER (UDES)</div>
      <h2 className="text-3xl md:text-4xl font-black text-[#2c221e] mb-12 text-center">INSTRUMENTO DE EVALUACIÓN REDISEÑADO</h2>
      <div className="text-lg md:text-2xl text-[#3d332d] space-y-6 max-w-4xl mx-auto w-full">
        <p><strong>Dimensión Educativa:</strong> ¿Es claro el objetivo de aprendizaje? — Escala: 0 a 5</p>
        <p><strong>Dimensión Contenido:</strong> ¿La información es exacta y sin errores? — Escala: 0 a 5</p>
        <p><strong>Dimensión Estética:</strong> ¿El diseño visual es agradable y funcional? — Escala: 0 a 5</p>
        <p><strong>Dimensión Metadatos:</strong> ¿Los metadatos describen bien el contenido? — Escala: 0 a 5</p>
      </div>
    </div>,

    // Slide 9: EDUCAPLAY
    <div key="s9" className="flex flex-col h-full p-8 md:p-16 relative">
      <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase text-[#3d332d]">UNIVERSIDAD DE SANTANDER (UDES)</div>
      <h2 className="text-4xl md:text-5xl font-black text-[#2c221e] mb-8 mt-8">RED EDUCAPLAY</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-[#3d332d]">
        <div className="space-y-8 text-xl">
          <p><strong>Capa de Gestión:</strong> sobresaliente en reusabilidad por integración vía embed en LMS.</p>
          <p><strong>Capa de Expertos:</strong> alta puntuación en interactividad; penalización estética por publicidad en versión gratuita.</p>
          <p><strong>Capa de Usuarios:</strong> motivación alta gracias a gamificación; posible dispersión si el recurso no es específico al tema.</p>
        </div>
        <div className="flex flex-col items-center justify-center bg-white/40 rounded-xl p-4 shadow-sm border border-black/5">
          {/* Simple Chart representation */}
          <div className="flex gap-4 mb-4 text-xs font-bold">
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-[#766359]"></div> Capa Gestión</span>
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-[#a0948c]"></div> Capa Expertos</span>
            <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-[#c7c0ba]"></div> Capa Usuarios</span>
          </div>
          <div className="w-full h-64 border-l-2 border-b-2 border-slate-400 flex items-end justify-between px-2 pt-2 relative">
            {/* Bars */}
            <div className="w-[10%] bg-[#766359] h-[95%]"></div>
            <div className="w-[10%] bg-[#766359] h-[100%]"></div>
            <div className="w-[10%] bg-[#766359] h-[80%]"></div>
            <div className="w-[10%] bg-[#a0948c] h-[90%]"></div>
            <div className="w-[10%] bg-[#a0948c] h-[85%]"></div>
            <div className="w-[10%] bg-[#a0948c] h-[60%]"></div>
            <div className="w-[10%] bg-[#c7c0ba] h-[95%]"></div>
            <div className="w-[10%] bg-[#c7c0ba] h-[80%]"></div>
            <div className="w-[10%] bg-[#c7c0ba] h-[75%]"></div>
          </div>
        </div>
      </div>
    </div>,

    // Slide 10: READWORKS
    <div key="s10" className="flex flex-col h-full p-8 md:p-16 relative">
      <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase text-[#3d332d]">UNIVERSIDAD DE SANTANDER (UDES)</div>
      <h2 className="text-3xl md:text-4xl font-black text-[#2c221e] mb-12 mt-8 text-right">ANÁLISIS RED READWORKS</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-[#3d332d]">
        <div className="flex flex-col items-center justify-center">
          {/* Circular Chart Representation */}
          <div className="relative w-64 h-64 rounded-full border-[32px] border-[#766359] flex items-center justify-center">
             <div className="absolute top-[-20px] right-[-40px] text-sm font-bold bg-white/80 px-2 py-1 rounded shadow">Gestión 34.2%</div>
             <div className="absolute bottom-[-10px] right-[-20px] text-sm font-bold bg-white/80 px-2 py-1 rounded shadow">Expertos 37%</div>
             <div className="absolute top-1/2 left-[-60px] text-sm font-bold bg-white/80 px-2 py-1 rounded shadow">Usuarios 28.8%</div>
          </div>
        </div>
        <div className="space-y-8 text-xl">
          <p><strong>Capa de Gestión:</strong> excelente completitud de metadatos (Lexile, grado, tema), facilitando localización y reutilización en LMS.</p>
          <p><strong>Capa de Expertos:</strong> puntuación máxima en pertinencia pedagógica y rigurosidad de los textos seleccionados.</p>
          <p><strong>Capa de Usuarios:</strong> alta utilidad para comprensión lectora; menor impacto motivacional visual respecto a recursos gamificados.</p>
        </div>
      </div>
    </div>,

    // Slide 11: Respuestas
    <div key="s11" className="flex flex-col h-full p-8 md:p-16 relative">
      <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase text-[#3d332d]">UNIVERSIDAD DE SANTANDER (UDES)</div>
      <h2 className="text-3xl md:text-4xl font-black text-[#2c221e] mb-8 mt-8 text-center">RESPUESTAS A INTERROGANTES</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[#3d332d] text-base md:text-lg">
        <div className="space-y-4">
          <h3 className="font-bold text-xl">Evaluación Adecuada del RED</h3>
          <ul className="list-disc pl-6 space-y-3">
            <li>Integra datos automáticos (Gestión), juicio docente (Expertos) y experiencia del alumno (Usuarios).</li>
            <li>Evalúa seis dimensiones clave: Educativa, Contenido, Estética, Funcional, Metadatos y Contextual.</li>
            <li>No solo mide el contenido, sino que asegura que el recurso sea encontrable y accesible mediante la validación de metadatos.</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="font-bold text-xl">Ventajas Competitivas</h3>
          <ul className="list-disc pl-6 space-y-3">
            <li>Supera modelos tradicionales (como LORI o COdA) al unir la automatización técnica con la percepción humana.</li>
            <li>Permite asignar pesos y ponderaciones personalizadas según las necesidades del contexto educativo.</li>
            <li>La triangulación de diferentes actores (sistema, experto y estudiante) garantiza una valoración más objetiva.</li>
            <li>Foco en la Reusabilidad: Garantizar que el RED sea una unidad independiente útil en múltiples escenarios.</li>
          </ul>
        </div>
      </div>
    </div>,

    // Slide 12: Oportunidades
    <div key="s12" className="flex flex-col h-full p-8 md:p-16 relative items-center justify-center">
      <h2 className="text-3xl md:text-4xl font-black text-[#2c221e] mb-10 text-left w-full max-w-4xl">Oportunidades de Mejora</h2>
      <div className="w-full max-w-4xl text-lg md:text-xl text-[#3d332d]">
        <ul className="list-disc pl-8 space-y-6">
          <li><strong>Técnicas:</strong> Fortalecer la interoperabilidad entre plataformas y optimizar los sistemas de búsqueda interna del recurso. el desarrollo de competencias y el registro de actividades.</li>
          <li>Implementar mejores apoyos visuales (gráficos y mapas) para simplificar temas abstractos o complejos.</li>
          <li>Crear mecanismos para capturar y compartir los resultados de aprendizaje de los estudiantes en tiempo real.</li>
        </ul>
      </div>
    </div>,

    // Slide 13: Referencias
    <div key="s13" className="flex flex-col h-full p-8 md:p-16 relative justify-center items-center">
      <h2 className="text-3xl md:text-5xl font-black text-[#2c221e] mb-12 text-center">REFERENCIAS</h2>
      <div className="w-full max-w-4xl space-y-6 text-[#3d332d] text-lg">
        <p>Fernández-Pampillón Cesteros, A. M. (2017). UNE 71362: Norma de calidad de los materiales educativos digitales. AENOR.</p>
        <p>Tabares, V., Duque, N. D. y Ovalle, D. U. (2017). Modelo por capas para evaluación de la calidad de Objetos de Aprendizaje en repositorios educativos. Revista de Investigación Educativa (REDIE).</p>
        <p>Prieto Taborda, M. A., et al. (2019). Diseño, desarrollo y evaluación de un Recurso Educativo Digital para la introducción a la Arquitectura de Sistemas de Información. Revista Virtual Universidad Católica del Norte.</p>
      </div>
    </div>,

    // Slide 14: Gracias
    <div key="s14" className="flex flex-col h-full p-8 md:p-16 relative items-center justify-center text-center space-y-8">
      <div className="absolute top-8 left-8 text-xs font-bold tracking-widest uppercase text-[#3d332d]">UNIVERSIDAD DE SANTANDER (UDES)</div>
      <h2 className="text-5xl md:text-6xl font-black text-[#2c221e]">¡GRACIAS POR SU ATENCIÓN!</h2>
      <div className="text-2xl text-[#3d332d]">
        <p>Especialización en Aplicación de TIC para la Enseñanza</p>
        <p className="font-bold mt-2">udes.edu.co</p>
      </div>
    </div>
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Page Title */}
      <div className="text-left max-w-3xl space-y-2">
        <h2 className="text-2xl font-extrabold text-slate-800">
          Aplicación LORI / Diapositivas MICAP
        </h2>
        <p className="text-sm text-slate-500">
          Presentación interactiva: Informe de Implementación del Modelo Integral de Calidad por Capas y Percepción.
        </p>
      </div>

      {/* Presentation Viewer */}
      <div className="bg-slate-900 rounded-3xl p-4 md:p-6 shadow-2xl mx-auto w-full max-w-6xl">
        {/* Slide Aspect Ratio Container */}
        <div className="relative w-full aspect-[16/9] bg-[#d5cdca] rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
          
          {/* Decorative shapes typical of the PPT */}
          <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[80%] rounded-full border-[1px] border-[#998b85] opacity-30 pointer-events-none"></div>
          <div className="absolute top-[-25%] right-[-15%] w-[60%] h-[90%] rounded-full border-[1px] border-[#998b85] opacity-20 pointer-events-none"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[60%] rounded-full border-[1px] border-[#998b85] opacity-40 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-[30%] h-[100%] bg-gradient-to-l from-black/5 to-transparent pointer-events-none"></div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 w-full h-full z-10"
            >
              {slides[currentSlide]}
              <div className="absolute bottom-6 right-8 text-2xl font-black text-[#2c221e]/80">
                {String(currentSlide + 1).padStart(2, '0')}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-6 text-slate-300 px-2">
          <div className="text-sm font-medium bg-slate-800 px-4 py-2 rounded-lg shadow-inner">
            Diapositiva {currentSlide + 1} de {slides.length}
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="p-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-full transition-colors flex items-center justify-center"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="p-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-full transition-colors flex items-center justify-center text-white"
              aria-label="Siguiente"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Alternative Accessible Text Block */}
      <div className="mt-16 bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Maximize className="w-5 h-5 text-blue-500" /> Versión en texto de la presentación
        </h3>
        <p className="text-slate-600 mb-4 text-sm leading-relaxed">
          Para garantizar la accesibilidad de la información, puedes navegar por el contenido estructurado del informe a través del visor de diapositivas interactivo ubicado en la parte superior. Cada diapositiva contiene el análisis completo, objetivos, marco conceptual y conclusiones de la evaluación de los recursos educativos.
        </p>
      </div>

    </div>
  );
}
