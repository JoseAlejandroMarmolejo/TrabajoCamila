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
          Ingeniería didáctica y rediseño interactivo propuesto para mitigar barreras de accesibilidad, motivación e integración.
        </p>
      </div>

      {/* Placeholder Card */}
      <div className="bg-white rounded-3xl border border-slate-100 p-12 flex flex-col items-center justify-center text-center shadow-lg max-w-2xl mx-auto space-y-6">
        <div className="text-6xl animate-pulse">
          ⏳
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-extrabold text-slate-800">
            Contenido próximamente
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Esta sección será completada más adelante
          </p>
        </div>
      </div>

    </div>
  );
}
