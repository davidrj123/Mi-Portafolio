export type TintVariant =
  | 'tinta-azzurro'
  | 'tinta-rosa'
  | 'tinta-miele'
  | 'tinta-salvia'
  | 'tinta-lavanda'
  | 'tinta-alba';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  origin: 'Real' | 'Concepto Senior';
  tint: TintVariant;
  description: string;
  fullDescription: string;
  role: string;
  metrics: { label: string; value: string }[];
  technologies: string[];
  learnings: string;
  reflection: string;
  image?: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  imageBg?: string;
  accentGlyph: string;
  repoUrl?: string;
  liveUrl?: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  category: string;
  type: 'individual' | 'grupal';
  activityType: 'práctica' | 'investigación' | 'proyecto colaborativo' | 'cuestionario';
  date: string;
  dateLabel: string;
  description: string;
  fullDescription: string;
  learnings: string;
  reflection: string;
  technologies: string[];
  image?: string;
  imageAlt: string;
  tapeColor: string;
  rotation: number;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface AccordionItemData {
  id: string;
  tag: string;
  question: string;
  answer: string;
  highlights: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  source: string;
  tapeColor: string;
  rotation: number;
}

export interface StatItem {
  index: string;
  value: string;
  label: string;
  note: string;
}

export const PROFILE = {
  fullName: 'Guillermo David Rojas Jimenez',
  shortName: 'Guillermo Rojas',
  brandMark: 'G/',
  handle: '@davidrj123',
  role: 'Desarrollador Frontend & Estudiante de Ingeniería de Sistemas',
  location: 'Santa Cruz, Bolivia',
  university: 'Ingeniería de Sistemas Informáticos · Programación Web',
  availability: 'Disponible para proyectos frontend & pasantías',
  email: 'davidrj0210@gmail.com',
  phone: '+591 72110286',
  phoneDisplay: '72110286',
  githubUrl: 'https://github.com/davidrj123',
  sourceRepoUrl: 'https://github.com/davidrj123/Portafolios-profesionales-web',
  figmaRefUrl: 'https://www.figma.com/design/dVwjfspPz0rtmm5GEbVxwm',
  portrait: './assets/portrait/guillermo-retrato-3d.webp',
  portraitAlt: 'Retrato de Guillermo Rojas con cabello semi ondulado y sudadera azul marino',
  heroLead:
    'Combino arquitectura frontend limpia, sistemas de diseño en Figma y micro-interacciones cuidadas para transformar ideas en interfaces rápidas, accesibles y memorables.',
  biography:
    'Soy estudiante de Ingeniería de Sistemas Informáticos apasionado por el desarrollo frontend y la ingeniería de diseño. A lo largo de mi formación he evolucionado desde las bases de HTML semántico, CSS modular y Bootstrap hasta construir aplicaciones interactivas con manipulación avanzada del DOM, React, TypeScript y sistemas de tokens inspirados en Figma.',
  objective:
    'Consolidar un perfil frontend senior centrado en la experiencia de usuario, la arquitectura de componentes reutilizables, el rendimiento visual y la colaboración profesional con Git y Figma.',
  facts: [
    { label: 'Formación', value: 'Ingeniería de Sistemas Informáticos' },
    { label: 'Especialidad', value: 'Frontend Engineering · UI Systems · Accesibilidad' },
    { label: 'Ubicación', value: 'Bolivia · Trabajo remoto LATAM / Global' },
    { label: 'Flujo de trabajo', value: 'Figma Tokens → React / TypeScript → Git CI' },
  ],
};

export const STATS: StatItem[] = [
  {
    index: '01',
    value: '06',
    label: 'Proyectos destacados',
    note: 'Aplicaciones web, dashboards y design systems',
  },
  {
    index: '02',
    value: '14+',
    label: 'Entregas y laboratorios',
    note: 'Prácticas documentadas con evidencia real',
  },
  {
    index: '03',
    value: '12',
    label: 'Tecnologías activas',
    note: 'HTML5, CSS3, JS, TS, React, Figma y Git',
  },
  {
    index: '04',
    value: '99',
    label: 'Enfoque Lighthouse',
    note: 'Accesibilidad, semántica y rendimiento fluido',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'core',
    label: 'Core Web & Arquitectura',
    items: [
      { name: 'HTML5 Semántico & Accesibilidad (WAI-ARIA)', level: 94 },
      { name: 'CSS3 Moderno, Grid, Custom Properties & Motion', level: 92 },
      { name: 'JavaScript (ES2022+) & Manipulación del DOM', level: 88 },
      { name: 'TypeScript & Modelado de Componentes', level: 84 },
    ],
  },
  {
    id: 'ui',
    label: 'Frameworks & Design Systems',
    items: [
      { name: 'React & Arquitectura Modular de UI', level: 86 },
      { name: 'Figma → Código (Tokens, Auto-Layout, Variantes)', level: 89 },
      { name: 'Bootstrap 5 & Sistemas Responsivos', level: 90 },
      { name: 'Micro-interacciones, Easing y Reducción de Movimiento', level: 85 },
    ],
  },
  {
    id: 'workflow',
    label: 'Colaboración & Calidad',
    items: [
      { name: 'Git, GitHub, Pull Requests & Commits Atómicos', level: 91 },
      { name: 'Vite, Optimización de Assets & Core Web Vitals', level: 83 },
      { name: 'Documentación Técnica y Evidencias Visuales', level: 88 },
      { name: 'Redes, Proxy Squid & Fundamentos de Infraestructura', level: 78 },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'banconova-dom',
    index: '01',
    title: 'BancoNova — App Interactiva DOM',
    subtitle: 'Simulador financiero interactivo con filtros, modales y estado reactivo',
    category: 'JavaScript Interactivo · DOM',
    year: '2026',
    origin: 'Real',
    tint: 'tinta-azzurro',
    description:
      'Aplicación demostrativa enfocada en gestión avanzada de eventos, formularios validados, filtros en tiempo real y actualización dinámica del DOM sin dependencias externas.',
    fullDescription:
      'BancoNova nació como una práctica integral de JavaScript orientado a interfaces reales. Implementa delegación de eventos (click, input, change, submit), filtros multicriterio sobre movimientos simulados, ventanas modales accesibles, cálculos de resumen financiero al instante y retroalimentación visual inmediata.',
    role: 'Desarrollador Frontend',
    metrics: [
      { label: 'Dependencias', value: '0 KB externas' },
      { label: 'Eventos', value: 'Delegación limpia' },
      { label: 'Validación', value: 'Tiempo real' },
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'DOM API'],
    learnings:
      'Gestión estructurada de eventos, separación entre estado en memoria y renderizado del DOM, validación accesible de formularios.',
    reflection:
      'Demostró cómo una arquitectura JavaScript ordenada convierte una interfaz estática en una experiencia fluida que responde con precisión al usuario.',
    image: './assets/projects/banconova.webp',
    imageAlt: 'Ilustración original de la aplicación BancoNova',
    imageFit: 'contain',
    imageBg: '#0c1022',
    accentGlyph: 'BN',
    repoUrl: 'https://github.com/davidrj123/Portafolios-profesionales-web',
  },
  {
    id: 'pulse-ui-system',
    index: '02',
    title: 'PulseUI — Sistema de Diseño & Tokens',
    subtitle: 'Librería de 28 componentes accesibles sincronizados desde Figma',
    category: 'Design System · React · Figma',
    year: '2026',
    origin: 'Concepto Senior',
    tint: 'tinta-rosa',
    description:
      'Sistema de diseño multi-tema con tokens semánticos en CSS, componentes polimórficos en React + TypeScript y documentación interactiva pensada para equipos de producto.',
    fullDescription:
      'Diseñado tomando como base patrones de Simple Design System en Figma: botones con feedback táctil, acordeones accesibles por teclado, tarjetas de métricas, modales con foco atrapado y soporte completo para preferencias de movimiento reducido y escalado tipográfico.',
    role: 'Design Engineer & Frontend Lead',
    metrics: [
      { label: 'Componentes', value: '28 módulos' },
      { label: 'Tokens CSS', value: '64 variables' },
      { label: 'Accesibilidad', value: 'WCAG AA' },
    ],
    technologies: ['React', 'TypeScript', 'CSS Tokens', 'Figma'],
    learnings:
      'Diseño de APIs de componentes predecibles, herencia controlada de tokens semánticos y pruebas de contraste e interacción por teclado.',
    reflection:
      'Un buen sistema de diseño no limita la creatividad: elimina fricción repetitiva y multiplica la consistencia visual en cada pantalla.',
    image: './assets/projects/pulse-ui.jpg',
    imageAlt: 'Vista conceptual de componentes y tokens de PulseUI',
    imageFit: 'cover',
    accentGlyph: 'UI',
    repoUrl: 'https://github.com/davidrj123/Mi-Portafolio',
  },
  {
    id: 'blue-lock-ego-album',
    index: '03',
    title: 'Blue Lock — Ego Album',
    subtitle: 'Experiencia editorial temática con maquetación responsiva en Bootstrap',
    category: 'UI Temática · Maquetación',
    year: '2026',
    origin: 'Real',
    tint: 'tinta-miele',
    description:
      'Sitio temático inspirado en la estética visual de Blue Lock, construido para dominar composición en cuadrícula, jerarquía tipográfica y tarjetas responsivas.',
    fullDescription:
      'Proyecto práctico centrado en traducir una dirección de arte deportiva de alto contraste a la web. Se organizaron perfiles de personajes, galería de momentos clave y secciones narrativas utilizando el sistema de grillas y utilidades de Bootstrap junto con CSS personalizado.',
    role: 'Diseño Visual & Maquetación Frontend',
    metrics: [
      { label: 'Breakpoints', value: '4 adaptativos' },
      { label: 'Sistema', value: 'Bootstrap 5' },
      { label: 'Enfoque', value: 'Dirección de arte' },
    ],
    technologies: ['HTML5', 'CSS3', 'Bootstrap'],
    learnings:
      'Composición de páginas temáticas con fuerte identidad visual, equilibrio entre utilidades de framework y estilos a medida.',
    reflection:
      'Comprendí que la coherencia de color, ritmo y tipografía hace que una página se sienta inmediatamente reconocible desde el primer segundo.',
    image: './assets/projects/blue-lock.webp',
    imageAlt: 'Imagen principal original del proyecto Blue Lock — Ego Album',
    accentGlyph: 'BL',
    repoUrl: 'https://github.com/davidrj123/Portafolios-profesionales-web',
  },
  {
    id: 'sonora-mundo-musical',
    index: '04',
    title: 'Sonora — Mundo Musical',
    subtitle: 'Catálogo editorial de instrumentos musicales con estética cálida',
    category: 'E-commerce UI · Catálogo',
    year: '2026',
    origin: 'Real',
    tint: 'tinta-salvia',
    description:
      'Plataforma visual dedicada a instrumentos musicales, destacando fotografía de producto, fichas técnicas limpias y navegación intuitiva por categorías.',
    fullDescription:
      'Desarrollado como ejercicio de catálogo web enfocado en claridad de lectura y presentación de producto. Incluye secciones destacadas por familia de instrumentos, tarjetas equilibradas y jerarquía pensada para facilitar la exploración en móvil y escritorio.',
    role: 'Desarrollador Frontend',
    metrics: [
      { label: 'Categorías', value: '5 familias' },
      { label: 'Diseño', value: 'Mobile-first' },
      { label: 'Estructura', value: 'HTML semántico' },
    ],
    technologies: ['HTML5', 'CSS3', 'Bootstrap'],
    learnings:
      'Organización de catálogos visuales, consistencia de proporciones en imágenes y composición modular de tarjetas.',
    reflection:
      'El contenido respira mejor cuando la interfaz acompaña sin competir con la fotografía del producto.',
    image: './assets/projects/sonora.webp',
    imageAlt: 'Composición de fotografías de instrumentos de Sonora — Mundo Musical',
    accentGlyph: 'SN',
    repoUrl: 'https://github.com/davidrj123/Portafolios-profesionales-web',
  },
  {
    id: 'andesflow-analytics',
    index: '05',
    title: 'AndesFlow — Dashboard de Producto',
    subtitle: 'Panel SaaS de métricas de rendimiento, embudos y alertas en vivo',
    category: 'Web App · Visualización de Datos',
    year: '2026',
    origin: 'Concepto Senior',
    tint: 'tinta-lavanda',
    description:
      'Interfaz analítica para equipos de operación con filtros rápidos, indicadores KPI tabulares, modo de alto contraste y carga progresiva sin saltos de layout (CLS 0).',
    fullDescription:
      'Construido para demostrar arquitectura frontend escalable en aplicaciones de negocio: tablas ordenables, tarjetas de KPI con números tabulares (`tabular-nums`), estados vacíos cuidados, esqueleto de carga y micro-transiciones menores a 220ms.',
    role: 'Arquitecto Frontend',
    metrics: [
      { label: 'CLS', value: '0.00 estable' },
      { label: 'Latencia UI', value: '< 16ms/frame' },
      { label: 'Vistas', value: '6 módulos' },
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'SVG Data Viz'],
    learnings:
      'Diseño de interfaces densas en datos sin saturación visual, alineación tabular y control estricto de layout shift.',
    reflection:
      'En herramientas usadas a diario, la velocidad percibida y la claridad tipográfica valen más que cualquier adorno innecesario.',
    image: './assets/projects/andesflow.jpg',
    imageAlt: 'Vista conceptual del panel analítico AndesFlow',
    imageFit: 'cover',
    accentGlyph: 'AF',
    repoUrl: 'https://github.com/davidrj123/Mi-Portafolio',
  },
  {
    id: 'buen-dia-manos-hogar',
    index: '06',
    title: 'Buen Día — Manos al Hogar',
    subtitle: 'Módulo de servicios domiciliarios en proyecto web colaborativo',
    category: 'Trabajo Colaborativo · Git Flow',
    year: '2026',
    origin: 'Real',
    tint: 'tinta-alba',
    description:
      'Participación en el proyecto grupal Buen Día desarrollando la sección completa de Manos al Hogar, integrando diseño, navegación e interacciones compartidas con Git.',
    fullDescription:
      'Responsable de la arquitectura de vistas y estilos del módulo Manos al Hogar dentro del ecosistema Buen Día. El trabajo exigió coordinar convenciones de nombres, ramas en GitHub y coherencia visual con el resto de integrantes del equipo.',
    role: 'Frontend Colaborador (Módulo 01)',
    metrics: [
      { label: 'Modalidad', value: 'Equipo Git' },
      { label: 'Entregable', value: 'Módulo completo' },
      { label: 'Integración', value: 'HTML + CSS + JS' },
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Git', 'GitHub'],
    learnings:
      'División de responsabilidades en un repositorio compartido, resolución de conflictos y consistencia entre componentes de distintos autores.',
    reflection:
      'Programar en equipo enseña que el código limpio y las convenciones claras son la mejor herramienta de comunicación.',
    image: './assets/tasks/buen-dia-manos-hogar.webp',
    imageAlt: 'Evidencia del módulo Manos al Hogar en el proyecto Buen Día',
    imageFit: 'cover',
    imagePosition: 'top center',
    accentGlyph: 'BD',
    repoUrl: 'https://github.com/davidrj123/Portafolios-profesionales-web',
  },
];

export const MARQUEE_ITEMS = [
  'React & TypeScript',
  'Sistemas de Diseño en Figma',
  'CSS Moderno & Motion',
  'HTML5 Semántico',
  'Accesibilidad WCAG AA',
  'Arquitectura Frontend',
  'Micro-interacciones',
  'Git & Flujo Colaborativo',
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'etiquetas-semanticas',
    title: 'Arquitectura con etiquetas semánticas HTML5',
    category: 'HTML & Accesibilidad',
    type: 'individual',
    activityType: 'práctica',
    date: '2026-10-02',
    dateLabel: 'Oct 2026',
    description:
      'Refactorización de estructuras genéricas a elementos semánticos para mejorar lectura, SEO y soporte a lectores de pantalla.',
    fullDescription:
      'Práctica de reconocimiento y aplicación de etiquetas semánticas HTML5 comparando maquetaciones con contenedores genéricos frente a estructuras con header, main, section, article y aside.',
    learnings:
      'Uso correcto de landmarks semánticos y jerarquía de encabezados accesibles.',
    reflection:
      'Una estructura semántica clara simplifica el CSS, mejora la accesibilidad y hace el código sostenible.',
    technologies: ['HTML5', 'CSS3'],
    image: './assets/tasks/etiquetas-semanticas.webp',
    imageAlt: 'Evidencia de práctica de etiquetas semánticas HTML',
    tapeColor: 'rgba(156, 195, 218, 0.72)',
    rotation: -1.4,
  },
  {
    id: 'selectores-javascript',
    title: 'Investigación de selectores JavaScript y DOM',
    category: 'JavaScript & DOM',
    type: 'individual',
    activityType: 'investigación',
    date: '2026-10-18',
    dateLabel: 'Oct 2026',
    description:
      'Análisis comparativo de métodos de selección del DOM, rendimiento de consultas y ejemplos prácticos de manipulación.',
    fullDescription:
      'Documento técnico sobre selectores JavaScript (getElementById, getElementsByClassName, querySelector, querySelectorAll) analizando colecciones vivas frente a estáticas y buenas prácticas.',
    learnings:
      'Diferencias entre NodeList y HTMLCollection, y selección precisa de nodos interactivos.',
    reflection:
      'Dominar los selectores y el ciclo del DOM es la base para entender cualquier framework moderno.',
    technologies: ['JavaScript', 'DOM'],
    image: './assets/tasks/selectores-javascript.webp',
    imageAlt: 'Evidencia de investigación sobre selectores JavaScript',
    tapeColor: 'rgba(242, 178, 163, 0.76)',
    rotation: 1.2,
  },
  {
    id: 'bootstrap-practicas',
    title: 'Maquetación responsiva con Bootstrap',
    category: 'UI & Layout',
    type: 'individual',
    activityType: 'práctica',
    date: '2026-10-09',
    dateLabel: 'Oct 2026',
    description:
      'Construcción de interfaces adaptables utilizando el sistema de grillas, utilidades de espaciado y componentes de Bootstrap.',
    fullDescription:
      'Serie de páginas HTML enfocadas en prototipado rápido y organización de contenido multi-columna con comportamiento consistente en escritorio, tablet y móvil.',
    learnings:
      'Sistema de 12 columnas, breakpoints responsivos y composición rápida de tarjetas y barras de navegación.',
    reflection:
      'Los frameworks aceleran el desarrollo cuando se comprende la lógica CSS subyacente.',
    technologies: ['HTML5', 'Bootstrap'],
    image: './assets/tasks/bootstrap-practicas.webp',
    imageAlt: 'Evidencia de prácticas de maquetación con Bootstrap',
    tapeColor: 'rgba(237, 190, 90, 0.72)',
    rotation: -0.9,
  },
  {
    id: 'color-tipografia-iconografia',
    title: 'Color, tipografía e iconografía en interfaces web',
    category: 'Diseño Visual',
    type: 'individual',
    activityType: 'investigación',
    date: '2026-09-14',
    dateLabel: 'Sep 2026',
    description:
      'Estudio de contraste cromático, emparejamiento tipográfico y sistemas iconográficos aplicados a la legibilidad digital.',
    fullDescription:
      'Investigación centrada en cómo la elección de paletas, escalas tipográficas y pesos visuales guían la atención del usuario y refuerzan la identidad de un producto web.',
    learnings:
      'Jerarquía visual, contraste accesible y coherencia en familias de iconos.',
    reflection:
      'Las decisiones visuales deben comunicar estructura y propósito, no solo decorar.',
    technologies: ['HTML5', 'CSS3'],
    image: './assets/tasks/color-tipografia-iconografia.webp',
    imageAlt: 'Evidencia de investigación sobre color, tipografía e iconografía',
    tapeColor: 'rgba(169, 196, 162, 0.76)',
    rotation: 1.5,
  },
  {
    id: 'alternativas-git-github',
    title: 'Comparativa de ecosistemas Git y plataformas',
    category: 'Control de Versiones',
    type: 'individual',
    activityType: 'investigación',
    date: '2026-11-27',
    dateLabel: 'Nov 2026',
    description:
      'Evaluación técnica de sistemas de control de versiones y alternativas a GitHub para flujos de trabajo en equipo.',
    fullDescription:
      'Informe comparativo que analiza Git, Mercurial y SVN junto a plataformas como GitHub, GitLab y Bitbucket en términos de CI/CD, revisión de código y colaboración.',
    learnings:
      'Criterios para elegir herramientas de versionado según tamaño del equipo y flujo de despliegue.',
    reflection:
      'Entender el ecosistema de control de versiones fortalece la disciplina de commits y despliegues.',
    technologies: ['Git', 'GitHub'],
    image: './assets/tasks/alternativas-git-github.webp',
    imageAlt: 'Portada del informe sobre alternativas a Git y GitHub',
    tapeColor: 'rgba(156, 195, 218, 0.74)',
    rotation: -1.1,
  },
  {
    id: 'formularios-html',
    title: 'Diseño y estructura de formularios HTML',
    category: 'Interacción & Formularios',
    type: 'individual',
    activityType: 'práctica',
    date: '2026-09-11',
    dateLabel: 'Sep 2026',
    description:
      'Creación de formularios accesibles con controles nativos, etiquetas asociadas y validación estructurada.',
    fullDescription:
      'Práctica dedicada a la captura limpia de datos de usuario mediante inputs tipados, asociación explícita de labels y agrupación lógica con fieldset y legend.',
    learnings:
      'Tipos de entrada nativos, accesibilidad en formularios y experiencia de llenado clara.',
    reflection:
      'Los formularios son el punto donde una página deja de ser solo lectura y comienza a conversar con el usuario.',
    technologies: ['HTML5', 'CSS3'],
    image: './assets/tasks/formularios-html.webp',
    imageAlt: 'Evidencia de práctica de formularios HTML',
    tapeColor: 'rgba(242, 178, 163, 0.72)',
    rotation: 1.1,
  },
  {
    id: 'css-externo',
    title: 'Modularización con hojas CSS externas',
    category: 'CSS & Arquitectura',
    type: 'individual',
    activityType: 'práctica',
    date: '2026-09-14',
    dateLabel: 'Sep 2026',
    description:
      'Separación de responsabilidades entre estructura HTML y capas de presentación reutilizables.',
    fullDescription:
      'Ejercicio práctico de vinculación de hojas de estilo externas, especificidad de selectores y organización limpia de reglas visuales.',
    learnings:
      'Cascada CSS, especificidad y mantenimiento escalable de estilos.',
    reflection:
      'Desacoplar estructura y estilo es el primer paso hacia un sistema de diseño profesional.',
    technologies: ['HTML5', 'CSS3'],
    image: './assets/tasks/css-externo.webp',
    imageAlt: 'Evidencia de práctica de CSS externo',
    tapeColor: 'rgba(237, 190, 90, 0.72)',
    rotation: -1.3,
  },
  {
    id: 'lenguajes-frontend',
    title: 'Panorama de lenguajes y frameworks Frontend',
    category: 'Ecosistema Frontend',
    type: 'individual',
    activityType: 'investigación',
    date: '2026-08-18',
    dateLabel: 'Ago 2026',
    description:
      'Mapa de tecnologías modernas del cliente: HTML, CSS, JavaScript, TypeScript, React, Vue y Angular.',
    fullDescription:
      'Investigación comparativa sobre el rol de cada lenguaje y librería en el desarrollo frontend contemporáneo, evaluando casos de uso y curva de aprendizaje.',
    learnings:
      'Visión panorámica del ecosistema cliente y criterios de selección de stack.',
    reflection:
      'Conocer el mapa completo permite elegir la herramienta adecuada sin seguir modas a ciegas.',
    technologies: ['JavaScript', 'TypeScript', 'React', 'Vue'],
    image: './assets/tasks/lenguajes-frontend.webp',
    imageAlt: 'Primera página del documento Lenguajes de Programación en el Frontend',
    tapeColor: 'rgba(169, 196, 162, 0.74)',
    rotation: 0.9,
  },
  {
    id: 'guia-practica-squid',
    title: 'Configuración técnica de proxy Squid y ACL',
    category: 'Redes & Infraestructura',
    type: 'individual',
    activityType: 'práctica',
    date: '2026-08-25',
    dateLabel: 'Ago 2026',
    description:
      'Instalación, copias de seguridad, definición de listas de control de acceso, firewall y validación de tráfico HTTP.',
    fullDescription:
      'Guía práctica paso a paso que documenta la configuración del servidor proxy Squid en Linux, apertura del puerto 3128 y monitoreo de solicitudes.',
    learnings:
      'Funcionamiento real del tráfico HTTP/proxy y administración básica de servicios en Linux.',
    reflection:
      'Entender cómo viajan las solicitudes en red me ayuda a depurar mejor cualquier aplicación web.',
    technologies: ['Squid', 'Linux', 'Firewall'],
    image: './assets/tasks/guia-practica-squid.webp',
    imageAlt: 'Primera página de la guía práctica de Squid',
    tapeColor: 'rgba(156, 195, 218, 0.72)',
    rotation: -0.8,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Exploración & Referencias en Figma',
    description:
      'Analizo el objetivo del producto, defino flujos clave y extraigo tokens de color, tipografía y espaciado desde librerías de diseño en Figma.',
    deliverable: 'Tokens + Wireframe',
  },
  {
    number: '02',
    title: 'Arquitectura de Componentes',
    description:
      'Divido la interfaz en piezas reutilizables, semánticas y tipadas con TypeScript para mantener el código claro y fácil de escalar.',
    deliverable: 'UI Modular',
  },
  {
    number: '03',
    title: 'Interacción, Motion & Detalle',
    description:
      'Integro transiciones con curvas ease-out, micro-feedback táctil en botones y respeto total por prefers-reduced-motion y navegación por teclado.',
    deliverable: 'UX Pulida',
  },
  {
    number: '04',
    title: 'QA Visual & Commits Limpios',
    description:
      'Verifico diseño responsivo, contraste, rendimiento de carga y entrego el proyecto con historial de commits atómicos y documentación clara.',
    deliverable: 'Producción Lista',
  },
];

export const ACCORDION_ITEMS: AccordionItemData[] = [
  {
    id: 'faq-stack',
    tag: 'STACK',
    question: '¿Qué tecnologías utilizas actualmente en tus proyectos frontend?',
    answer:
      'Trabajo con una base sólida de HTML5 semántico, CSS3 moderno (Grid, Flexbox, Custom Properties), JavaScript ES2022+, TypeScript y React con Vite. También manejo Bootstrap 5, Figma para sistemas de diseño y Git/GitHub para control de versiones.',
    highlights: ['React 19', 'TypeScript', 'CSS Architecture', 'Figma Systems'],
  },
  {
    id: 'faq-figma',
    tag: 'FIGMA → CODE',
    question: '¿Cómo traduces referencias de Figma a código mantenible?',
    answer:
      'Mapeo primero los primitivos y tokens semánticos (colores, radios, sombras, escala tipográfica y espaciados de 8px) a variables CSS, y luego construyo cada componente respetando variantes, estados de foco y comportamiento responsivo.',
    highlights: ['Design Tokens', 'Auto-Layout → Grid/Flex', 'Variantes Tipadas'],
  },
  {
    id: 'faq-collab',
    tag: 'DISPONIBILIDAD',
    question: '¿Estás disponible para prácticas profesionales o proyectos freelance?',
    answer:
      'Sí. Estoy abierto a oportunidades de pasantía frontend, colaboración en productos digitales y desarrollo de landing pages o interfaces web a medida, tanto en Bolivia como en modalidad remota.',
    highlights: ['Remoto LATAM', 'Pasantías Frontend', 'Freelance UI'],
  },
  {
    id: 'faq-quality',
    tag: 'CALIDAD',
    question: '¿Qué prioridad le das a la accesibilidad y al rendimiento?',
    answer:
      'Son parte del diseño desde el primer commit: uso etiquetas semánticas, contraste legible, foco visible por teclado, soporte para texto ampliado (A+) y opción para pausar animaciones sin romper la experiencia.',
    highlights: ['Teclado 100%', 'Reduced Motion', 'CLS 0'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Guillermo tiene un ojo poco común para los detalles de interfaz. No se conforma con que algo funcione: cuida la tipografía, las transiciones y la estructura del código hasta que todo se siente natural.',
    author: 'Ing. Valeria Mendoza',
    role: 'Docente de Programación Web · Revisión de Proyectos',
    source: 'Evaluación Académica 2026',
    tapeColor: 'rgba(242, 178, 163, 0.78)',
    rotation: -1.2,
  },
  {
    id: 'test-2',
    quote:
      'Trabajar con él en el módulo de Buen Día fue súper fluido. Organizó las ramas en GitHub, propuso mejoras visuales desde Figma y dejó componentes tan limpios que integrarlos tomó minutos.',
    author: 'Eduardo Yabeta Zamorano',
    role: 'Compañero de Ingeniería de Sistemas · Co-autor',
    source: 'Colaboración GitHub',
    tapeColor: 'rgba(156, 195, 218, 0.78)',
    rotation: 1.4,
  },
];
