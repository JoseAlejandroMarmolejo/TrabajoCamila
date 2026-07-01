/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function LoriApplication() {
  return (
    <div className="space-y-12 animate-fade-in pb-12">
      
      {/* Page Title */}
      <div className="text-left max-w-3xl space-y-2">
        <h2 className="text-2xl font-extrabold text-slate-800">
          Aplicación LORI / Implementación MICAP
        </h2>
        <p className="text-sm text-slate-500">
          Informe de Implementación: Modelo Integral de Calidad por Capas y Percepción.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 p-8 md:p-12 shadow-lg space-y-12 text-slate-700">
        
        {/* Introducción */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">Introducción</h3>
          <p className="leading-relaxed">
            El modelo MICAP surge de la necesidad de fortalecer la enseñanza mediante una selección más rigurosa y contextualizada de Recursos Educativos Digitales (RED). Los modelos tradicionales abordan la calidad de forma fragmentada, evaluando aspectos técnicos o pedagógicos de manera aislada. MICAP integra estándares técnicos con efectividad pedagógica y motivación del usuario, combinando la automatización de metadatos con la experiencia subjetiva del aprendiz. Este enfoque holístico permite evaluar la calidad de forma integral, asegurando que los recursos seleccionados sean técnicamente sólidos, pedagógicamente pertinentes y motivacionalmente efectivos en el aula.
          </p>
        </section>

        {/* Problema y Justificación */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-50 p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-slate-800 mb-3">Problema</h3>
            <p className="text-sm text-slate-600 mb-2">
              Modelos previos como LORI y COdA se aplican de forma aislada: o bien por expertos o bien mediante análisis técnico de metadatos, sin integrar ambas perspectivas.
            </p>
            <p className="text-sm font-semibold text-slate-700">
              Problema central: un RED puede tener metadatos técnicamente correctos y aun así presentar contenido percibido como deficiente por estudiantes y docentes.
            </p>
          </div>
          <div className="bg-blue-50 p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-slate-800 mb-3">Justificación del rediseño</h3>
            <p className="text-sm text-slate-600 mb-2">
              El Modelo MICAP permite una gestión dinámica y multicapa que supera las limitaciones de los enfoques unidimensionales.
            </p>
            <p className="text-sm text-slate-600">
              <strong>Beneficios:</strong> reduce la selección de recursos inapropiados, integra criterios técnicos con efectividad pedagógica y percepción del usuario final, y favorece decisiones más informadas en entornos educativos digitales.
            </p>
          </div>
        </section>

        {/* Objetivos */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">Objetivos</h3>
          <div className="space-y-4">
            <div>
              <span className="font-bold text-slate-800 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs mr-2">1</span>
              <strong>Objetivo General:</strong> Evaluar la calidad de los RED integralmente, con un enfoque por capas que garantice efectividad pedagógica y pertinencia en el aula.
            </div>
            <div>
              <span className="font-bold text-slate-800 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs mr-2">2</span>
              <strong>Objetivos Específicos:</strong> Automatizar la revisión técnica de metadatos, validar la pertinencia pedagógica con juicio experto y medir el impacto motivacional en los estudiantes usuarios finales.
            </div>
          </div>
        </section>

        {/* Marco Conceptual */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">Marco Conceptual</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-bold text-slate-800">Modelo por Capas (Univ. Nacional)</h4>
              <p className="text-slate-600 mb-4">Evaluación estructurada en tres niveles: Gestión (análisis técnico), Expertos (revisión pedagógica) y Usuarios (percepción del aprendiz). Permite una valoración progresiva y complementaria del RED.</p>
              
              <h4 className="font-bold text-slate-800">Norma UNE 71362</h4>
              <p className="text-slate-600">Estándar que define 15 criterios de calidad para materiales educativos digitales, abarcando dimensiones didácticas, técnicas y de accesibilidad en entornos de aprendizaje.</p>
            </div>
            <div>
              <h4 className="font-bold text-slate-800">Modelo COdA</h4>
              <p className="text-slate-600 mb-4">Marco de referencia para evaluar la calidad de objetos de aprendizaje en contextos universitarios, considerando pertinencia, coherencia y reutilización del contenido digital.</p>
              
              <h4 className="font-bold text-slate-800">Modelo TAM</h4>
              <p className="text-slate-600">Evalúa la utilidad percibida y la facilidad de uso como factores determinantes para la adopción tecnológica efectiva por parte de docentes y estudiantes.</p>
            </div>
          </div>
        </section>

        {/* Metodología y Métrica */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">Metodología, Métrica y Escala de Valoración</h3>
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 border-l-4 border-blue-500 pl-4">
              <div className="flex-1">
                <h4 className="font-bold text-slate-800">1. Capa de Gestión (Técnica)</h4>
                <p className="text-sm text-slate-600 mb-2">Análisis automático de disponibilidad, reusabilidad y completitud de metadatos del RED en el repositorio.</p>
                <ul className="text-sm text-slate-600 list-disc pl-5">
                  <li>Escala binaria: 0 o 1 (Presencia o ausencia)</li>
                  <li>Evaluación automatizada, objetiva y reproducible</li>
                </ul>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-800">2. Capa Humana (Expertos y Usuarios)</h4>
                <p className="text-sm text-slate-600 mb-2">Revisión manual de dimensiones educativas, contenido, estética y pertinencia pedagógica por juicio experto.</p>
                <ul className="text-sm text-slate-600 list-disc pl-5">
                  <li>Escala Likert: 0 a 5 (0 = Muy bajo, 5 = Excelente)</li>
                  <li>Factor de ponderación según nivel de experticia</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Análisis REDs */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">Análisis de REDs</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <h4 className="font-bold text-lg text-emerald-700 mb-3 flex items-center gap-2">
                <span className="text-2xl">🎮</span> RED EDUCAPLAY
              </h4>
              <ul className="space-y-3 text-sm text-slate-700">
                <li><strong>Capa de Gestión:</strong> sobresaliente en reusabilidad por integración vía embed en LMS.</li>
                <li><strong>Capa de Expertos:</strong> alta puntuación en interactividad; penalización estética por publicidad en versión gratuita.</li>
                <li><strong>Capa de Usuarios:</strong> motivación alta gracias a gamificación; posible dispersión si el recurso no es específico al tema.</li>
              </ul>
            </div>
            
            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <h4 className="font-bold text-lg text-orange-700 mb-3 flex items-center gap-2">
                <span className="text-2xl">📚</span> RED READWORKS
              </h4>
              <ul className="space-y-3 text-sm text-slate-700">
                <li><strong>Capa de Gestión:</strong> excelente completitud de metadatos (Lexile, grado, tema), facilitando localización y reutilización (34.2%).</li>
                <li><strong>Capa de Expertos:</strong> puntuación máxima en pertinencia pedagógica y rigurosidad de los textos (37%).</li>
                <li><strong>Capa de Usuarios:</strong> alta utilidad para comprensión lectora; menor impacto motivacional visual (28.8%).</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Respuestas y Mejoras */}
        <section className="bg-slate-50 p-6 rounded-2xl space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-3">Ventajas Competitivas del Modelo</h3>
            <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
              <li>Supera modelos tradicionales al unir la automatización técnica con la percepción humana.</li>
              <li>Permite asignar pesos y ponderaciones personalizadas según las necesidades del contexto educativo.</li>
              <li>La triangulación de diferentes actores garantiza una valoración más objetiva.</li>
              <li>Foco en la Reusabilidad: Garantizar que el RED sea una unidad independiente útil en múltiples escenarios.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-3">Oportunidades de Mejora</h3>
            <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
              <li>Técnicas: Fortalecer la interoperabilidad entre plataformas y optimizar los sistemas de búsqueda interna del recurso.</li>
              <li>Implementar mejores apoyos visuales (gráficos y mapas) para simplificar temas abstractos o complejos.</li>
              <li>Crear mecanismos para capturar y compartir los resultados de aprendizaje de los estudiantes en tiempo real.</li>
            </ul>
          </div>
        </section>

      </div>
    </div>
  );
}
