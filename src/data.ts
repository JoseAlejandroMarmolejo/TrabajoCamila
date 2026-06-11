/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EvaluationModel, RedInfo, LoriCriterionEvaluation, BibliographicalReference } from "./types";

export const ACADEMIC_INFO = {
  titulo: "Evaluación de Recursos Educativos Digitales",
  subtitulo: "Sitio Web: Modelos de Evaluación de Recursos Educativos Digitales",
  autores: [
    { nombre: "María Camila Botina Yela", rol: "Autora / Estudiante de Posgrado" },
    { nombre: "Diego Fernando Alarcón Ledezma", rol: "Autor / Estudiante de Posgrado" }
  ],
  profesor: {
    nombre: "Eduardo Méndez Bonilla",
    rol: "Profesor / Tutor del Módulo"
  },
  universidad: "Universidad de Santander (UDES)",
  curso: "Evaluación de Recursos Educativos Digitales",
  maestria: "Maestría en TIC para la Educación",
  anio: "2026",
  descripcion: "Este portafolio académico digital ha sido desarrollado con el propósito de analizar, comparar y aplicar de forma práctica diversos Modelos de Evaluación de Calidad (LORI, CODA y HEODAR) en Recursos Educativos Digitales (RED) seleccionados. A través de este análisis, se identifican oportunidades de mejora tecnológica y pedagógica para proponer rediseños efectivos alineados con el aprendizaje de calidad."
};

export const EVALUATION_MODELS: EvaluationModel[] = [
  {
    id: "coda",
    nombre: "Modelo CODA",
    descripcion: "Modelo para evaluar la calidad de los objetos de aprendizaje digitales, especialmente diseñado como una herramienta de fácil comprensión para autores y usuarios de RED. Se basa en una estructura clara que divide las dimensiones en pedagógicas y tecnológicas.",
    criterios: [
      { nombre: "Objetivos y coherencia didáctica", descripcion: "Define formalmente objetivos de aprendizaje de manera clara y alineada con las actividades." },
      { nombre: "Calidad de los contenidos", descripcion: "Evalúa si el contenido es veraz, objetivo y tiene un nivel de detalle adecuado." },
      { nombre: "Capacidad de generar aprendizaje", descripcion: "Mide si el RED estimula la reflexión, el espíritu crítico y el autoaprendizaje." },
      { nombre: "Interactividad y adaptabilidad", descripcion: "Asegura que el contenido se ajuste al ritmo de aprendizaje del estudiante mediante interacción continua." },
      { nombre: "Motivación", descripcion: "Indica si el recurso es capaz de despertar el interés y mantener la atención del alumno." },
      { nombre: "Formato y diseño", descripcion: "Estética limpia, legible, uso correcto de recursos multimedia y organización clara." },
      { nombre: "Usabilidad", descripcion: "Facilidad de navegación, interfaces intuitivas y consistencia en el diseño." },
      { nombre: "Accesibilidad", descripcion: "Preparación para que personas con discapacidades sensoriales o motrices puedan usarlo en igualdad de condiciones." },
      { nombre: "Reusabilidad", descripcion: "Posibilidad de volver a utilizar el recurso en distintas asignaturas o niveles formativos." },
      { nombre: "Interoperabilidad", descripcion: "Capacidad para ser ejecutado en diferentes plataformas, sistemas operativos o entornos virtuales de aprendizaje (LMS)." }
    ],
    pros: [
      "Excelente equilibrio entre la dimensión puramente pedagógica y el diseño técnico.",
      "Es de fácil aplicación, ideal para que docentes sin previa formación informática puedan evaluar recursos.",
      "Criterios de evaluación muy detallados que evitan interpretaciones excesivamente abiertas."
    ],
    contras: [
      "Puede volverse subjetivo debido a la escala de puntuación si no se define una rúbrica extremadamente fija.",
      "Requiere ciertos conocimientos básicos pedagógicos y de organización curricular para ser rellenado efectivamente."
    ]
  },
  {
    id: "lori",
    nombre: "Modelo LORI (Learning Object Review Instrument)",
    descripcion: "Un marco estructural reconocido internacionalmente y de los más utilizados en la literatura académica. Evalúa la calidad de los objetos de aprendizaje a través de una escala estructurada de 9 dimensiones específicas que califican cuantitativamente la efectividad didáctica y tecnológica del software educativo.",
    criterios: [
      { nombre: "Calidad de los Contenidos", descripcion: "Precisión, presentación equilibrada de ideas y nivel de detalle adecuado." },
      { nombre: "Adecuación con Objetivos de Aprendizaje", descripcion: "Alineación entre los objetivos declarados, el contenido, las actividades y las evaluaciones." },
      { nombre: "Feedback y Adaptabilidad", descripcion: "Respuestas personalizadas al estudiante, ramificación de contenidos y rutas adaptativas según el comportamiento." },
      { nombre: "Motivación", descripcion: "Capacidad de captar la atención del alumno y relevancia para sus intereses cotidianos o profesionales." },
      { nombre: "Diseño de Presentación", descripcion: "Estilo estético del recurso, jerarquía visual, claridad de lectura y uso eficaz de elementos de animación y audio." },
      { nombre: "Usabilidad en la Navegación", descripcion: "Facilidad de interacción, enlaces activos, carga veloz de elementos y controles lógicos." },
      { nombre: "Accesibilidad", descripcion: "Acondicionamiento para personas con limitaciones visuales, auditivas u otras adaptando formatos alternativos de texto y controles por teclado." },
      { nombre: "Reusabilidad", descripcion: "Formato modular que permite usar el recurso en diversas situaciones de enseñanza-aprendizaje autónomo." },
      { nombre: "Cumplimiento de Estándares", descripcion: "Aceptación de especificaciones y estándares internacionales de metadatos (como SCORM, IEEE LOM, LTI) para interoperar sin fallos." }
    ],
    pros: [
      "Altamente estructurado, con rúbricas detalladas para calificar cada ítem de 1 a 5.",
      "Ampliamente consolidado en el ámbito educativo global, con alta validez científica.",
      "Permite comparación directa e inequívoca entre múltiples RED a través de promedios ponderados numéricos."
    ],
    contras: [
      "El proceso de aplicación minucioso demanda bastante tiempo para completarse adecuadamente.",
      "Su terminología técnica puede resultar compleja para evaluadores principiantes o docentes ajenos a la tecnología educativa."
    ]
  },
  {
    id: "reeves",
    nombre: "Modelo Reeves",
    descripcion: "Modelo de Thomas Reeves (1994) para evaluar hipermedia educativo mediante 14 dimensiones pedagógicas y 14 de interfaz en escalas bipolares de diferencial semántico.",
    criterios: [
      { nombre: "Epistemología", descripcion: "Teoría del conocimiento subyacente (objetivismo vs constructivismo)." },
      { nombre: "Filosofía pedagógica", descripcion: "Enfoque educativo general (conductista vs cognitivo)." },
      { nombre: "Psicología del aprendizaje", descripcion: "Orientación del proceso mental (comportamental vs cognitivo)." },
      { nombre: "Orientación de objetivos", descripcion: "Metas curriculares (enfocadas vs abiertas)." },
      { nombre: "Rol del profesor", descripcion: "Intervención docente (instructor vs facilitador)." },
      { nombre: "Motivación", descripcion: "Grado de estimulo al estudiante (intrínseca vs extrínseca)." },
      { nombre: "Estructura pedagógica", descripcion: "Organización de contenidos (rígida vs flexible)." },
      { nombre: "Control del aprendiz", descripcion: "Autonomía en la selección de actividades." },
      { nombre: "Actividad del usuario", descripcion: "Acciones requeridas (pasivas-receptivas vs activas-generativas)." },
      { nombre: "Aprendizaje cooperativo", descripcion: "Grado de interacción social y grupal (individual vs colaborativo)." }
    ],
    pros: [
      "Muy completo, con una sólida base pedagógica integrando psicología y diseño educativo.",
      "Cubre detalladamente tanto dimensiones instruccionales como dimensiones de la interfaz técnica.",
      "Ampliamente citado y validado en la literatura científica y académica latinoamericana."
    ],
    contras: [
      "Es complejo de aplicar por docentes sin formación tecnológica y pedagógica de posgrado avanzada.",
      "Su escala bipolar de diferencial semántico acarrea cierto grado de subjetividad intrínseca.",
      "Requiere un análisis y diagnóstico previo muy exhaustivo de cada elemento dinámico del hipermedia."
    ]
  },
  {
    id: "furps",
    nombre: "Modelo FURPS",
    descripcion: "Modelo de Hewlett Packard (1987) adaptado de la ingeniería de software para evaluar con rigor los requisitos funcionales y no funcionales de los recursos digitales.",
    criterios: [
      { nombre: "F - Funcionalidad", descripcion: "Características, capacidades generales, seguridad de accesos e interoperabilidad del sistema." },
      { nombre: "U - Usabilidad", descripcion: "Factores humanos, estética de las páginas, consistencia de navegación y documentación de ayuda." },
      { nombre: "R - Confiabilidad", descripcion: "Frecuencia de fallos accidentales, robustez operativa, tiempo medio de recuperación e integridad de datos." },
      { nombre: "P - Rendimiento", descripcion: "Velocidad de carga de los elementos, eficiencia de recursos y consumo de ancho de banda." },
      { nombre: "S - Soporte", descripcion: "Facilidad de mantenimiento, instalabilidad local, configurabilidad y adaptabilidad técnica a plataformas virtuales." }
    ],
    pros: [
      "Ampliamente estandarizado e idóneo para calibrar la robustez del componente de software que aloja al RED.",
      "Métricas claras y sumamente cuantificables, ideales para ingenieros de desarrollo y administradores de plataformas LMS.",
      "Excelente para garantizar la fiabilidad del entorno durante exámenes de gran densidad de usuarios concurrentes."
    ],
    contras: [
      "Posee un enfoque eminentemente informático y de ingeniería de software.",
      "Invisibiliza u obvia por completo dimensiones pedagógicas como la eficacia didáctica, la coherencia con el currículo o el ritmo cognitivo del alumno.",
      "Poco amigable para docentes encargados de planificar la práctica cotidiana del aula regular."
    ]
  },
  {
    id: "mccall",
    nombre: "Modelo McCall",
    descripcion: "Modelo clásico pionero (General Electric, 1977) que organiza la calidad del software a través de factores organizados en tres perspectivas críticas: operación, revisión y transición del producto.",
    criterios: [
      { nombre: "Operación de Producto", descripcion: "Corrección de datos, Confiabilidad de ejecución, Eficiencia de recursos, Seguridad/Integridad y Usabilidad práctica." },
      { nombre: "Revisión de Producto", descripcion: "Facilidad de mantenimiento correctivo, Flexibilidad de cambios estructurales y Facilidad de prueba (testability) individual." },
      { nombre: "Transición de Producto", descripcion: "Portabilidad entre entornos, Capacidad de reuso de módulos didácticos e Interoperabilidad informática con otros sistemas." }
    ],
    pros: [
      "El primer gran estándar formal de la industria, con una taxonomía sumamente clara y madura.",
      "Garantiza que el material educativo digital sea fácilmente exportable, reutilizable y mantenible en el largo plazo.",
      "Facilita la estructuración de auditorías de código o inspecciones técnicas de plataforma."
    ],
    contras: [
      "Ignora en su totalidad las teorías constructivistas, pedagógicas y didácticas educativas.",
      "Es de aplicación excesivamente compleja y técnica para el perfil habitual de un docente de grado o escuela primaria.",
      "No valora aspectos clave como la interactividad constructiva, la motivación lúdica o la adaptación autónoma de ritmos."
    ]
  },
  {
    id: "une71362",
    nombre: "Norma UNE 71362",
    descripcion: "La norma técnica española oficial (AENOR/UNE, 2020) más robusta y específica a nivel de habla hispana para evaluar sistemáticamente la calidad de los Recursos Educativos Digitales.",
    criterios: [
      { nombre: "Eficacia didáctica", descripcion: "Alineación pedagógica, objetivos claros, adaptabilidad al nivel cognitivo e interactividad con el estudiante." },
      { nombre: "Calidad de contenidos", descripcion: "Vigencia de datos, veracidad, autoría confiable y presentación libre de sesgos." },
      { nombre: "Capacidad de generar aprendizaje", descripcion: "Promueve destrezas críticas, fomenta el autoaprendizaje reflexivo y el pensamiento complejo." },
      { nombre: "Interactividad y fomento de participación", descripcion: "Incentiva la acción directa del alumno, promueve la participación activa en entornos colaborativos." },
      { nombre: "Motivación", descripcion: "Contenido enriquecido capaz de despertar la curiosidad intelectual del discente según sus intereses." },
      { nombre: "Formato, Usabilidad y Accesibilidad", descripcion: "Diseño ergonómico, interfaces accesibles para discapacidades según normas WCAG, reusabilidad e interoperabilidad en LMS." }
    ],
    pros: [
      "Es el marco más integral, actualizado e integralmente orientado a materiales pedagógicos infantiles y juveniles en español.",
      "Fuerte énfasis en la inclusión, la diversidad estudiantil y el acceso equitativo universal (conforme a WCAG).",
      "Validación de características directamente ligadas al aprendizaje multimedia y bidireccional."
    ],
    contras: [
      "Es extraordinariamente densa, estructurada con más de un centenar de indicadores específicos, lo que burocratiza la evaluación ágil.",
      "Requiere capacitación previa sobre accesibilidad para responder adecuadamente los ítems de inclusión auditiva o lectora.",
      "Su aplicación completa consume una cantidad importante de tiempo y recursos para el docente estándar."
    ]
  }
];

export const REDS_DATA: RedInfo[] = [
  {
    id: "readworks",
    nombre: "ReadWorks",
    area: "Lenguaje, Lectura Crítica y Comprensión Lectora",
    nivel: "Grados K-12 (Transición, Primaria, Secundaria y Media)",
    autor: "ReadWorks Inc., organización sin ánimo de lucro estadounidense, fundada en 2012, Nueva York.",
    enlaceRepositorio: "https://www.readworks.org",
    enlaceRed: "https://www.readworks.org",
    descripcion: "ReadWorks es una plataforma educativa digital integral, basada en investigaciones de pedagogía de lectura, que ofrece acceso gratuito a una de las bases de datos de pasajes de textos expositivos y literarios de alta calidad más grandes del mundo. Cada unidad textual cuenta con currículum suplementario, actividades de vocabulario alineadas y evaluaciones diseñadas para incentivar el progreso de comprensión lectora.",
    caracteristicas: [
      "Biblioteca masiva con más de 6,000 pasajes literarios de alta calidad científica, social e histórica.",
      "Set de preguntas integradas automáticas y manuales por cada artículo seleccionado para comprobar hipótesis y deducciones.",
      "Función didáctica avanzada 'Article-A-Day' diseñada para construir vocabulario académico sistemático mediante lecturas diarias rápidas.",
      "Soporte de audio para estudiantes mediante lectores de texto automáticos con resaltado interactivo de palabras habladas.",
      "Ajustes de nivelación inteligente de vocabulario (lexile levels) que presentan un mismo tema con diferentes complejidades a los estudiantes de un mismo aula."
    ],
    limitaciones: [
      "El idioma del portal, de la plataforma del profesor y del 98% del corpus textual está exclusivamente en inglés, lo que limita su despliegue autónomo directo en escuelas hispanohablantes monolingües.",
      "Obligatoriedad de mantener conexión activa a internet durante todas las fases de lectura y resolución del cuestionario.",
      "Ausencia de un subsistema didáctico lúdico (gamificación) que promueva el enganche mediante insignias, ránkings o recompensas integradas."
    ],
    estandares: "Alineado con los estándares Common Core State Standards (CCSS) de los Estados Unidos en lectoescritura. Permite la integración directa con ecosistemas LMS de gran difusión escolar como Google Classroom y Microsoft Teams mediante credenciales de un solo clic.",
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=700"
  },
  {
    id: "educaplay",
    nombre: "Educaplay",
    area: "Competencias Transversales, Ciencias, Matemáticas, Idiomas y Lenguaje",
    nivel: "K-12 y educación superior (Primaria, Secundaria, Universitaria)",
    autor: "ADR Formación, fundada en 1999, Logroño, España (Empresa especializada en e-Learning).",
    enlaceRepositorio: "https://www.educaplay.com",
    enlaceRed: "https://www.educaplay.com",
    descripcion: "Educaplay es una plataforma en línea de gamificación educativa pionera que permite a docentes crear, almacenar, organizar y descubrir actividades educativas de corte interactivo multimedia de manera gratuita. Su fortaleza reside en el enfoque lúdico pedagógico para fijar aprendizajes o evaluar de forma lúdica y formativa.",
    caracteristicas: [
      "Variedad de más de 15 tipologías de actividades prediseñadas listas para alimentar: mapas interactivos, crucigramas, sopas de letras, diálogos dinámicos, pasapalabras y dictados.",
      "Herramientas de dictado oral incorporadas para fortalecimiento fonológico de idiomas.",
      "Motor inmediato para que los estudiantes jueguen en computadores, tabletas y teléfonos con total adaptabilidad responsiva.",
      "Entorno de diseño rápido con previsualización interactiva gobernada por un 'medidor de calidad didáctica' que asiste al docente en tiempo real.",
      "Tablas de clasificación públicas (leaderboards) y sistemas de insignias/puntuaciones que potencian la motivación intrínseca."
    ],
    limitaciones: [
      "En su plan gratuito, la plataforma introduce inserción de publicidad gráfica y multimedia invasiva entre juegos que llega a perjudicar el ritmo de concentración estudiantil.",
      "La descarga directa del recurso bajo estándares de exportación SCORM para guardado local en LMS institucionales autónomos requiere obligatoriamente una suscripción corporativa paga.",
      "A veces se registran problemas de rendimiento o cargas retrasadas si el navegador del dispositivo estudiantil posee bloqueadores de publicidad muy agresivos."
    ],
    estandares: "Totalmente compatible con estándares del ecosistema informático LTI (Learning Tools Interoperability) para la integración directa con Canvas, Moodle o Blackboard. Soporte para metadatos educativos estructurados según disciplinas y rangos de edades.",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=700"
  }
];

export const REDESIGN_DATA = {
  titulo: "Propuesta de Rediseño Avanzado",
  redElegida: "ReadWorks",
  justificacion: "A pesar de poseer una sólida base científica pedagógica y una valiosa biblioteca con textos rigurosamente curados, al realizar la evaluación exhaustiva de ReadWorks con modelos como LORI y CODA se revelan barreras críticas de uso para las aulas de clase latinoamericanas. Al ser una herramienta diseñada para contextos escolares angloparlantes, deja de lado la rica diversidad hispana y no aprovecha metodologías lúdicas contemporáneas para motivar el aprendizaje ávido de la lectura crítica. Por lo tanto, se plantea una reestructuración estratégica, técnica y didáctica de ReadWorks para democratizar su usabilidad académica global y maximizar el rendimiento estudiantil.",
  debilidades: [
    {
      punto: 1,
      titulo: "Monolingüismo Absoluto (Falta de Contenido en Español)",
      descripcion: "El portal, la guía pedagógica y más del 98% del corpus de lectura se encuentran cerrados en idioma inglés. Esto inhibe por completo su uso didáctico directo en asignaturas de lenguaje castellano, lectura crítica en español u otras ciencias dictadas en lengua materna dentro de colegios regulares de América Latina."
    },
    {
      punto: 2,
      titulo: "Ausencia Total de Mecánicas de Gamificación",
      descripcion: "La plataforma se limita a la entrega tradicional de lecturas y de cuestionarios estáticos en blanco y negro. Carece por completo de sistemas dinámicos contemporáneos de incentivos (como acumulación de puntos de experiencia, medallas por objetivos de lectura, niveles simbólicos individuales o misiones colectivas de clase) que ayuden a retener la atención estudiantil."
    },
    {
      punto: 3,
      titulo: "Inflexibilidad para Accesibilidad Física e Inclusiva",
      descripcion: "No cumple con las pautas estrictas de la WCAG (Web Content Accessibility Guidelines). La interfaz no cuenta con lectura nativa por lector de pantalla adaptado para personas ciegas o con baja visión, carece de paleta de colores para daltonismo y de un sintetizador de voz verdaderamente natural multinivel (las voces robóticas cansan rápidamente)."
    },
    {
      punto: 4,
      titulo: "Inexistencia de un Modo Fuera de Línea (Offline)",
      descripcion: "Para cargar los pasajes y sobre todo para registrar las respuestas en los cuestionarios formativos se requiere conexión a internet persistente y veloz. Esto bloquea por completo la inclusión del RED en instituciones rurales, aisladas geográficamente o con infraestructuras digitales precarias en escuelas públicas."
    },
    {
      punto: 5,
      titulo: "Integración Limitada en Ecosistemas LMS Escolares",
      descripcion: "La versión gratuita carece de integración por empaquetado descargable standard tipo SCORM / LTI avanzado directo que devuelva calificaciones complejas a las bases de datos de plataformas LMS customizadas que no sean estrictamente Google Classroom."
    }
  ],
  mejoras: [
    {
      cambio: "Traducción y Contenido Bilingüe",
      especificacion: "Desarrollo de un switch selector de idioma ('Global English / Español Latino') y carga progresiva de literatura especializada en español, mitos prehispánicos, cuentos de autores latinoamericanos y ensayos contemporáneos adaptados a necesidades pedagógicas regionales."
    },
    {
      cambio: "Gamificación Didáctica ('La Ruta del Lector')",
      especificacion: "Diseño de un mapa interactivo de misiones de exploración. El estudiante, personificado en un avatar customizable, avanza por territorios literarios sumando puntos de experiencia (XP), liberando fragmentos de cuentos secretos y obteniendo cofres de vocabulario al superar metas consecutivas o diarias ('racha lectora')."
    },
    {
      cambio: "Accesibilidad WCAG 2.1 Ampliada",
      especificacion: "Inclusión de menú de accesibilidad que permite cambiar a fuente tipográfica OpenDyslexic (para digrafía y dislexia), ajustar contrastes cromáticos oscuros/brillantes, atajos de voz y sintaxis de voz neuronal impulsada por Inteligencia Artificial para una declamación humana en ambos idiomas."
    },
    {
      cambio: "Modo de Carga Híbrido Desconectado (PWA)",
      especificacion: "Reestructurar el RED como una Progressive Web App (Aplicación Web Progresiva). Esto permitirá descargar las lecturas asignadas por el docente y guardar localmente las respuestas de autoevaluación en la memoria del dispositivo móvil, sincronizando de manera asíncrona tan pronto se detecte señal celular o Wi-Fi."
    },
    {
      cambio: "Integración Integral LTI 1.3 / SCORM 2004",
      especificacion: "Incorporación de un generador de paquetes zip interactivos listos para exportar con metadatos LOM-ES, permitiendo su despliegue dentro de Moodle de forma nativa e informando las notas de comprensión directamente en el libro de calificaciones."
    }
  ],
  tablaComparativa: [
    {
      aspecto: "Idioma y Localización",
      antes: "100% Inglés estadounidense. Desconecta de la realidad cultural iberoamericana.",
      despues: "Multilingüe automatizado más un corpus curado de textos de autores hispanos de historia y literatura."
    },
    {
      aspecto: "Gamificación y Motivación",
      antes: "Cero juegos. Formato plano tipo taller de papel digitalizado clásico.",
      despues: "Rachas de estudio, avatares, monedas de lectura y mapas de aventura ('La Ruta del Lector')."
    },
    {
      aspecto: "Accesibilidad Inclusiva",
      antes: "Voces robóticas en inglés. Sin adaptabilidad tipográfica ni de contrastes.",
      despues: "Lector de audio humano por IA, soporte para fuente OpenDyslexic y esquemas alto contraste conformes con WCAG 2.1 AA."
    },
    {
      aspecto: "Conectividad (Uso rural)",
      antes: "Obligatorio uso de internet fijo banda ancha en tiempo real.",
      despues: "Modo Offline completo basado en Service Workers PWA. Descargas locales eficientes de 500 KB."
    },
    {
      aspecto: "Exportación / LMS",
      antes: "Límitado a vinculación directa de Google Classroom.",
      despues: "Exportación universal empaquetada en SCORM, LTI 1.3 y fichas PDF interactivas rellenables offline."
    }
  ]
};

export const LORI_EVALUATION_DATA: LoriCriterionEvaluation[] = [
  {
    id: 1,
    criterio: "1. Calidad de los Contenidos",
    subtitulo: "Veracidad, precisión e imparcialidad",
    descripcion: "Se evalúa si la información presentada es veraz, confiable, libre de sesgos ideológicos o errores históricos, y adecuada para el nivel de aprendizaje.",
    puntuacion: 5,
    justificacion: "La curaduría de textos de ReadWorks es extraordinaria. Es realizada por un equipo de filólogos, científicos e historiadores expertos. El corpus no contiene errores gramaticales o científicos y las fuentes son fidedignas y neutrales."
  },
  {
    id: 2,
    criterio: "2. Adecuación con Objetivos",
    subtitulo: "Alineación didáctica y actividades",
    descripcion: "Nivel de correspondencia entre los objetivos de aprendizaje declarados y las tareas de comprobación diseñadas.",
    puntuacion: 5,
    justificacion: "Cada pasaje cuenta con guías docentes explícitas que describen para qué estándar curricular (Common Core) está diseñado el texto. Las preguntas apuntan de forma directa y metódica a medir el desarrollo de dichas competencias."
  },
  {
    id: 3,
    criterio: "3. Feedback y Adaptabilidad",
    subtitulo: "Interacción activa y ramificación",
    descripcion: "Capacidad del RED para dar respuestas personalizadas a las elecciones y errores del alumno.",
    puntuacion: 3,
    justificacion: "El feedback es limitado. En las preguntas de opción múltiple, el estudiante es informado si acertó o no tras enviar todo el test, pero no recibe una explicación detallada del porqué de su error al instante. En preguntas abiertas, depende 100% de la revisión manual del docente."
  },
  {
    id: 4,
    criterio: "4. Motivación",
    subtitulo: "Capacidad para despertar interés autónomo",
    descripcion: "Estímulo estético, de contenido o lúdico para sostener la curiosidad natural del alumno por seguir aprendiendo.",
    puntuacion: 2,
    justificacion: "Es el talón de Aquiles didáctico. El diseño sobrio, excesivamente minimalista y plano de la interfaz de lectura se asemeja al texto clásico físico en papel fotocopiado. Carece de elementos enriquecidos de inmersión lúdica escolar."
  },
  {
    id: 5,
    criterio: "5. Diseño de Presentación",
    subtitulo: "Uso estético y jerarquía de pantalla",
    descripcion: "Organización de menús, espaciado de texto, balance de imágenes y legibilidad tipográfica general.",
    puntuacion: 4,
    justificacion: "El diseño es sumamente limpio y libre de molesta publicidad distractora. La tipografía es clara y posee excelentes botones para aumentar el interlineado o el tamaño de la letra. Sin embargo, resulta visualmente gris e intuitivamente austero para grados más jóvenes."
  },
  {
    id: 6,
    criterio: "6. Usabilidad en la Navegación",
    subtitulo: "Intuitividad y estabilidad de enlaces",
    descripcion: "Nivel de estabilidad informática, enlaces activos de navegación y rapidez de carga del portal.",
    puntuacion: 5,
    justificacion: "Altísima fluidez en la experiencia de carga. Los paneles se cargan casi al instante, las llamadas de menú están jerarquizadas de manera lógica y es sumamente fácil asociar estudiantes a las clases virtuales independientes."
  },
  {
    id: 7,
    criterio: "7. Accesibilidad",
    subtitulo: "Inclusión y tecnologías de asistencia",
    descripcion: "Preparado para su uso por estudiantes con limitaciones físicas u otras necesidades particulares.",
    puntuacion: 3,
    justificacion: "Cuenta con herramientas excelentes de apoyo fónico (audio de velocidad regulable y resaltado dinámico de líneas). No obstante, es ineficiente en paletas de color con alta accesibilidad de contrastes y no escala del todo bien bajo herrajes de lectura de braille."
  },
  {
    id: 8,
    criterio: "8. Reusabilidad",
    subtitulo: "Modularidad de componentes didácticos",
    descripcion: "Facilidad de utilizar fragmentos del objeto en otras planeaciones didácticas o cursos de forma autónoma.",
    puntuacion: 4,
    justificacion: "Al tener textos catalogados rigurosamente por tópicos (ciencias de la tierra, tecnología, historia), el docente puede utilizar un mismo pasaje literario para clases transversales de ciencias, historia mundial o talleres de debate retórico."
  },
  {
    id: 9,
    criterio: "9. Cumplimiento de Estándares",
    subtitulo: "Interoperabilidad certificada globalmente",
    descripcion: "Cumplimiento explícito de pautas SCORM, LOM, y anclajes técnicos virtuales.",
    puntuacion: 4,
    justificacion: "Posee una excelente y robusta integración directa con Google Classroom y Microsoft Teams mediante single-sing-on. No obstante, no provee un empaquetador dinámico SCORM nativo libre de costo para ser alojado en LMS generales como Chamilo o Sakai."
  }
];

export const REFERENCES: BibliographicalReference[] = [
  {
    id: "ref-1",
    autores: "Méndez Bonilla, E.",
    anio: "2024",
    titulo: "Evaluación de Recursos Educativos Digitales: Modelos de Calidad y Criterios Formativos",
    fuente: "Bucaramanga: Universidad de Santander (UDES). Recursos Didácticos de Maestría",
    categoria: "profesor"
  },
  {
    id: "ref-2",
    autores: "Sanz-Martínez, Y., & Fernández-Ramon, J. A.",
    anio: "2021",
    titulo: "Modelos de evaluación de objetos de aprendizaje: Un estudio analítico comparativo entre LORI y CODA en el contexto universitario latinoamericano",
    fuente: "Revista Complutense de Educación, 32(3), 421-432",
    url: "https://doi.org/10.5209/rced.71183",
    categoria: "articulo"
  },
  {
    id: "ref-3",
    autores: "Fernández-Pampillón, A., Domínguez, E., & de-Armas, I.",
    anio: "2012",
    titulo: "Herramienta CODA (v1.1) para la Evaluación de la Calidad de los Objetos de Aprendizaje",
    fuente: "Madrid: Universidad Complutense de Madrid. Plan de Calidad de la Docencia UCM",
    url: "http://eprints.ucm.es/12533/",
    categoria: "libro"
  },
  {
    id: "ref-4",
    autores: "Nesbit, J. C., Belfer, K., & Leacock, T.",
    anio: "2007",
    titulo: "Learning Object Review Instrument (LORI) Version 1.5: User Manual",
    fuente: "British Columbia: E-Learning Research Laboratory, Simon Fraser University",
    url: "https://www.sfu.ca/~jnesbit/LORI/LORI1.5.pdf",
    categoria: "libro"
  },
  {
    id: "ref-5",
    autores: "ReadWorks Inc.",
    anio: "2026",
    titulo: "The ReadWorks Digital Reading Ecosystem: Methodology and Scientifically Proven Results",
    fuente: "ReadWorks Educational Research Portal",
    url: "https://www.readworks.org/about",
    categoria: "sitio_web"
  },
  {
    id: "ref-6",
    autores: "ADR Formación",
    anio: "2026",
    titulo: "Educaplay: Plataforma de Educación Interactiva Multimedia y del Juego Formativo",
    fuente: "Educaplay Official Portal",
    url: "https://www.educaplay.com",
    categoria: "sitio_web"
  },
  {
    id: "ref-7",
    autores: "García-Contreras, G. A., & Torres-Santamaría, P.",
    anio: "2022",
    titulo: "Modelo HEODAR: Metodología especializada de calidad y usabilidad para Objetos Digitales de Aprendizaje basados en capas de Realidad Aumentada",
    fuente: "Ried: Revista Iberoamericana de Educación a Distancia, 25(1), 185-207",
    url: "https://doi.org/10.5944/ried.25.1.31140",
    categoria: "articulo"
  },
  {
    id: "ref-8",
    autores: "Chinchilla, Z.",
    anio: "2016",
    titulo: "Recursos Educativos Digitales. Centro de Educación Virtual UDES",
    fuente: "Santander: Universidad de Santander (UDES) Editorial",
    categoria: "libro"
  },
  {
    id: "ref-9",
    autores: "Pinto, M., Gómez-Camarero, C., & Fernández-Ramos, A.",
    anio: "2020",
    titulo: "Diferencias funcionales de usabilidad en repositorios de recursos educativos libres: Evaluación cualitativa a través del marco LORI",
    fuente: "El Profesional de la Información, 29(4), e290412",
    url: "https://doi.org/10.3145/epi.2020.jul.12",
    categoria: "articulo"
  },
  {
    id: "ref-10",
    autores: "Ministerio de Educación Nacional de Colombia",
    anio: "2012",
    titulo: "Recursos Educativos Digitales Abiertos (REDA): Guía conceptual, metodológica y catálogo de estándares técnicos y metadatos",
    fuente: "Bogotá: MEN Colombia. Oficina de Innovación Educativa con Uso de Nuevas Tecnologías",
    categoria: "libro"
  }
];
