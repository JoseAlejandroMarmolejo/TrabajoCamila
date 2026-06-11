/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ModelCriterion {
  nombre: string;
  descripcion: string;
}

export interface EvaluationModel {
  id: string;
  nombre: string;
  descripcion: string;
  criterios: ModelCriterion[];
  pros: string[];
  contras: string[];
}

export interface RedInfo {
  id: string;
  nombre: string;
  area: string;
  nivel: string;
  autor: string;
  enlaceRepositorio: string;
  enlaceRed: string;
  descripcion: string;
  caracteristicas: string[];
  limitaciones: string[];
  estandares: string;
  imageUrl: string;
}

export interface LoriCriterionEvaluation {
  id: number;
  criterio: string;
  subtitulo: string;
  descripcion: string;
  puntuacion: number;
  justificacion: string;
}

export interface BibliographicalReference {
  id: string;
  autores: string;
  anio: string;
  titulo: string;
  fuente: string;
  url?: string;
  categoria: "libro" | "articulo" | "sitio_web" | "profesor";
}
