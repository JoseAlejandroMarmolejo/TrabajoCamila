/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Redesign() {
  return (
    <div className="space-y-12 animate-fade-in pb-12">
      
      {/* Title */}
      <div className="text-left max-w-3xl space-y-2">
        <h2 className="text-2xl font-extrabold text-slate-800">
          Rediseño Propuesto
        </h2>
        <p className="text-sm text-slate-500">
          Propuesta de Rediseño del Modelo de Evaluación de RED
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 p-8 md:p-12 shadow-lg space-y-10 text-slate-700">
        
        {/* Section 1 */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">1. Título del modelo de evaluación</h3>
          <p className="text-lg">
            <strong>MICAP:</strong> Modelo Integral de Calidad por Capas y Percepción.
          </p>
        </section>

        {/* Section 2 */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">2. Referentes</h3>
          <p className="mb-3">Este modelo se fundamenta en la integración de los siguientes estándares y propuestas:</p>
          <ul className="list-disc pl-6 space-y-2 text-slate-600">
            <li><strong>Modelo por capas para evaluación en repositorios</strong> (Tabares Morales, Duque Méndez y Ovalle Carranza).</li>
            <li><strong>Norma UNE 71362:2017</strong> sobre la calidad de los materiales educativos digitales.</li>
            <li><strong>Herramienta COdA</strong> (basada en el modelo LORI) para la revisión de Objetos de Aprendizaje universitarios.</li>
            <li><strong>Modelo de Aceptación Tecnológica (TAM)</strong> para la evaluación de la utilidad y facilidad de uso percibida.</li>
          </ul>
        </section>

        {/* Section 3 */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">3. Problemática que motiva el rediseño del modelo</h3>
          <p className="leading-relaxed">
            La revisión de las fuentes revela que muchos modelos se centran exclusivamente en aspectos técnicos (como los metadatos) o únicamente en la percepción del usuario, pero rara vez los integran de forma dinámica. Se ha evidenciado que <strong>un RED puede poseer metadatos técnicamente correctos, pero un contenido deficiente</strong> que no cumple con las expectativas de expertos o estudiantes. El rediseño busca mitigar la "selección inadecuada" mediante un enfoque holístico que combine la gestión automática, la revisión de pares expertos y la experiencia real en el aula.
          </p>
        </section>

        {/* Section 4 */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">4. Criterios de evaluación</h3>
          <p className="mb-3">El modelo MICAP evalúa seis dimensiones transversales:</p>
          <ul className="space-y-4">
            <li className="flex flex-col sm:flex-row gap-2">
              <span className="font-bold text-slate-800 min-w-[120px]">Educativa:</span>
              <span className="text-slate-600">Relevancia pedagógica, objetivos claros y capacidad de motivar el aprendizaje.</span>
            </li>
            <li className="flex flex-col sm:flex-row gap-2">
              <span className="font-bold text-slate-800 min-w-[120px]">Contenido:</span>
              <span className="text-slate-600">Veracidad, rigurosidad, claridad y ausencia de sesgos.</span>
            </li>
            <li className="flex flex-col sm:flex-row gap-2">
              <span className="font-bold text-slate-800 min-w-[120px]">Estética:</span>
              <span className="text-slate-600">Diseño visual, distribución de elementos, jerarquía y uso adecuado de multimedia.</span>
            </li>
            <li className="flex flex-col sm:flex-row gap-2">
              <span className="font-bold text-slate-800 min-w-[120px]">Funcional:</span>
              <span className="text-slate-600">Usabilidad, accesibilidad, navegabilidad y reusabilidad en distintos contextos.</span>
            </li>
            <li className="flex flex-col sm:flex-row gap-2">
              <span className="font-bold text-slate-800 min-w-[120px]">Metadatos:</span>
              <span className="text-slate-600">Completitud, consistencia y precisión de la descripción del recurso.</span>
            </li>
            <li className="flex flex-col sm:flex-row gap-2">
              <span className="font-bold text-slate-800 min-w-[120px]">Contextual:</span>
              <span className="text-slate-600">Visibilidad y relevancia del recurso dentro de un repositorio o entorno específico.</span>
            </li>
          </ul>
        </section>

        {/* Section 5 */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">5. Métrica o escala de valoración</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl">
              <h4 className="font-bold text-slate-800 mb-2">Evaluación Cuantitativa Automática</h4>
              <p className="text-sm text-slate-500 mb-2">(Capa de Gestión)</p>
              <p className="text-slate-600">Escala de <strong>0 a 1</strong>, donde el valor representa el porcentaje de cumplimiento de reglas predefinidas (ej. enlaces activos, presencia de metadatos obligatorios).</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl">
              <h4 className="font-bold text-slate-800 mb-2">Evaluación Cualitativa Humana</h4>
              <p className="text-sm text-slate-500 mb-2">(Expertos y Usuarios)</p>
              <p className="text-slate-600">Escala Likert de <strong>0 a 5</strong>, donde 0 es el nivel más bajo y 5 el más alto. Para expertos, se incluye un factor de ponderación según su nivel de experticia en la dimensión evaluada.</p>
            </div>
          </div>
        </section>

        {/* Section 6 */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">6. Metodología</h3>
          <p className="mb-4">El proceso de evaluación se divide en tres fases o "capas" consecutivas:</p>
          <ol className="list-decimal pl-6 space-y-3 text-slate-600">
            <li><strong>Capa de Gestión (Automática):</strong> El sistema o administrador del repositorio calcula métricas de reusabilidad, disponibilidad y consistencia de metadatos.</li>
            <li><strong>Capa de Revisión de Expertos:</strong> Docentes con experiencia temática y pedagógica evalúan la calidad del contenido, el diseño instruccional y la usabilidad profunda mediante un instrumento estructurado.</li>
            <li><strong>Capa de Percepción de Usuarios:</strong> Los estudiantes, tras interactuar con el RED, completan una encuesta breve sobre la motivación, facilidad de uso y efectividad percibida para su aprendizaje.</li>
          </ol>
        </section>

        {/* Section 7 */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">7. Instrumento</h3>
          <p className="mb-4">Se propone un instrumento híbrido basado en las tablas de evaluación:</p>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700">
                  <th className="py-3 px-4 rounded-tl-lg font-bold">Dimensión</th>
                  <th className="py-3 px-4 font-bold">Pregunta/Criterio (Muestra)</th>
                  <th className="py-3 px-4 rounded-tr-lg font-bold">Actor Responsable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-800">Educativa</td>
                  <td className="py-3 px-4 text-slate-600">¿Es claro el objetivo de aprendizaje y se orienta a su cumplimiento?</td>
                  <td className="py-3 px-4 text-slate-600">Experto</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="py-3 px-4 font-semibold text-slate-800">Contenido</td>
                  <td className="py-3 px-4 text-slate-600">¿La información es exacta, con nivel de detalle y rigurosidad adecuados?</td>
                  <td className="py-3 px-4 text-slate-600">Experto</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-800">Estética</td>
                  <td className="py-3 px-4 text-slate-600">¿El diseño visual es agradable y no interfiere con el aprendizaje?</td>
                  <td className="py-3 px-4 text-slate-600">Experto / Usuario</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="py-3 px-4 font-semibold text-slate-800">Funcional</td>
                  <td className="py-3 px-4 text-slate-600">¿La navegación es fácil, intuitiva y predecible?</td>
                  <td className="py-3 px-4 text-slate-600">Experto / Usuario</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-slate-800">Metadatos</td>
                  <td className="py-3 px-4 text-slate-600">¿Los metadatos describen realmente el contenido asociado?</td>
                  <td className="py-3 px-4 text-slate-600">Experto / Usuario</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="py-3 px-4 font-semibold text-slate-800">Gestión</td>
                  <td className="py-3 px-4 text-slate-600">¿El enlace de localización del recurso está activo?</td>
                  <td className="py-3 px-4 text-slate-600">Sistema (Automático)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 8 */}
        <section>
          <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">8. Referencias bibliográficas</h3>
          <ul className="list-disc pl-6 space-y-2 text-sm text-slate-600">
            <li>Fernández-Pampillón Cesteros, A. M. (2017). <em>UNE 71362: calidad de los materiales educativos digitales</em>. AENOR.</li>
            <li>Fernández-Pampillón Cesteros, A. M., et al. (2011). <em>Herramienta para la revisión de la Calidad de Objetos de Aprendizaje Universitarios (COdA)</em>. Universidad Complutense.</li>
            <li>Tabares Morales, V., Duque Méndez, N. D., y Ovalle Carranza, D. A. (2017). <em>Modelo por capas para evaluación de la calidad de Objetos de Aprendizaje en repositorios</em>. Revista Electrónica de Investigación Educativa.</li>
            <li>Prieto Taborda, M. A., et al. (2019). <em>Diseño, desarrollo y evaluación de un recurso educativo digital para la introducción a la Administración de Sistemas Informáticos</em>. Revista Virtual Universidad Católica del Norte.</li>
          </ul>
        </section>

      </div>
    </div>
  );
}
