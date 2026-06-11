/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { LoriCriterionEvaluation } from "../types";

interface RadarChartProps {
  data: LoriCriterionEvaluation[];
}

export default function RadarChart({ data }: RadarChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const size = 500;
  const center = size / 2;
  const maxRadius = 160;
  const levels = 5;
  const numPoints = data.length;

  const getCoordinates = (index: number, value: number) => {
    // Offset by -Math.PI / 2 to start at the top
    const angle = (index * 2 * Math.PI) / numPoints - Math.PI / 2;
    const r = (value / 5) * maxRadius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  // Generate grid levels (concentric polygons for visual baseline)
  const gridLevels = Array.from({ length: levels }, (_, i) => i + 1);

  // Path for the active evaluation data
  const valuePoints = data.map((d, i) => getCoordinates(i, d.puntuacion));
  const valuePathData = valuePoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div id="radar-container" className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 flex flex-col items-center">
      <div className="text-center mb-4">
        <h3 className="font-semibold text-slate-800 text-lg">Gráfico de Radar: Resultados LORI</h3>
        <p className="text-xs text-slate-400">Pasa el cursor sobre los puntos para ver el detalle</p>
      </div>

      <div className="relative w-full max-w-[450px] aspect-square">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-full h-full select-none"
        >
          {/* Level guidelines (circles and numbers) */}
          {gridLevels.map((level) => {
            const points = Array.from({ length: numPoints }, (_, i) =>
              getCoordinates(i, level)
            );
            const pathData = points.map((p) => `${p.x},${p.y}`).join(" ");
            return (
              <g key={`grid-level-${level}`} className="opacity-40">
                <polygon
                  points={pathData}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="1"
                  strokeDasharray="4"
                />
                <text
                  x={center}
                  y={center - (level / 5) * maxRadius - 4}
                  textAnchor="middle"
                  className="font-mono text-[10px] fill-slate-400 font-bold"
                >
                  {level}
                </text>
              </g>
            );
          })}

          {/* Web Axis Spokes */}
          {data.map((_, i) => {
            const edge = getCoordinates(i, 5);
            return (
              <line
                key={`spoke-${i}`}
                x1={center}
                y1={center}
                x2={edge.x}
                y2={edge.y}
                className="stroke-slate-200"
                strokeWidth="1.5"
              />
            );
          })}

          {/* Value Polygon Filling */}
          <polygon
            points={valuePathData}
            fill="rgba(33, 150, 243, 0.18)"
            stroke="#2196F3"
            strokeWidth="3"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />

          {/* Axis Labels (placed outside the radius) */}
          {data.map((d, i) => {
            // Place text slightly farther than maxRadius
            const edge = getCoordinates(i, 5.7);
            const anchor =
              Math.abs(edge.x - center) < 10
                ? "middle"
                : edge.x > center
                ? "start"
                : "end";
            const indexLabel = `${i + 1}`;

            return (
              <g key={`label-${i}`} className="cursor-pointer">
                <text
                  x={edge.x}
                  y={edge.y}
                  textAnchor={anchor}
                  dominantBaseline="middle"
                  className={`text-[11px] font-medium font-sans select-none transition-colors duration-200 ${
                    hoveredIndex === i ? "fill-blue-600 font-bold" : "fill-slate-600"
                  }`}
                  onClick={() => setHoveredIndex(i)}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {indexLabel}. {d.criterio.split(". ")[1]}
                </text>
              </g>
            );
          })}

          {/* Grid Value Nodes (Puntos interactivos de valor) */}
          {valuePoints.map((p, i) => {
            const item = data[i];
            const isHovered = hoveredIndex === i;

            return (
              <g
                key={`node-${i}`}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-pointer group"
              >
                {isHovered && (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="12"
                    fill="rgba(33, 150, 243, 0.3)"
                    className="animate-ping"
                  />
                )}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isHovered ? "8" : "5.5"}
                  fill={
                    item.puntuacion >= 4
                      ? "#10B981" // Emerald / Alto
                      : item.puntuacion === 3
                      ? "#F59E0B" // Amber / Medio
                      : "#EF4444" // Red / Bajo
                  }
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  className="transition-all duration-200 shadow-md"
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Node Details display area */}
      <div className="w-full mt-4 p-4 rounded-xl bg-slate-50 min-h-[96px] border border-slate-100 flex flex-col justify-center transition-all duration-200">
        {hoveredIndex !== null ? (
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="font-semibold text-sm text-slate-800">
                {data[hoveredIndex].criterio}
              </span>
              <span
                className={`text-xs px-2.5 py-0.5 rounded-full font-bold font-mono ${
                  data[hoveredIndex].puntuacion >= 4
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : data[hoveredIndex].puntuacion === 3
                    ? "bg-amber-50 text-amber-700 border border-amber-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                Puntuación: {data[hoveredIndex].puntuacion}/5
              </span>
            </div>
            <p className="text-xs text-slate-500 italic mb-1">
              "{data[hoveredIndex].subtitulo}"
            </p>
            <p className="text-xs text-slate-600 leading-relaxed font-sans mt-1">
              <strong className="text-[11px] text-blue-600 block">Justificación:</strong>
              {data[hoveredIndex].justificacion}
            </p>
          </div>
        ) : (
          <div className="text-center text-xs text-slate-400 py-3 italic">
            Coloca el cursor sobre algún nodo o criterio para ver su justificación analítica
          </div>
        )}
      </div>
    </div>
  );
}
