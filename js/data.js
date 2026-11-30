/* Datos base. Edita este archivo para cambiar monitores, líneas, formatos o ideas. */
window.UIFCE = {
  areas: ["Sin definir", "Desarrollo de Software", "Estrategias Tecnológicas", "Apoyos Académicos", "Cursos Libres", "Virtualización", "Gestión del Conocimiento"],

  // Monitores tomados del repositorio MejoraTuPerfilUIFCE (nombre y LinkedIn).
  monitors: [
    { id: "m10", name: "Laura Angélica Cárdenas Cely", area: "Sin definir", link: "https://www.linkedin.com/in/ang%C3%A9lica-c%C3%A1rdenas-657a692b4/" },
    { id: "m11", name: "Juan David Delgado Moreno", area: "Sin definir", link: "https://www.linkedin.com/in/juan-david-delgado-moreno-701b20412/" },
    { id: "m12", name: "Paula Sofia Bocarejo Alberto", area: "Sin definir", link: "https://www.linkedin.com/in/paula-sofia-bocarejo-alberto" },
    { id: "m13", name: "Angel Stiven Gutierrez Diaz", area: "Sin definir", link: "https://www.linkedin.com/in/angel-stiven-gutierrez-diaz" },
    { id: "m14", name: "Jean Carlos Baquero Garcia", area: "Sin definir", link: "https://www.linkedin.com/in/jean-carlos-baquero-garcia-a048a33a8" },
    { id: "m15", name: "Diego Alejandro Garnica Mamanché", area: "Sin definir", link: "https://www.linkedin.com/in/alejandro-garnica-125a86309" },
    { id: "m16", name: "María Fernanda Celis Mora", area: "Sin definir", link: "https://www.linkedin.com/in/mar%C3%ADa-fernanda-celis-mora-673b44291/" },
    { id: "m18", name: "Diego Fernando Mellizo Pedraza", area: "Sin definir", link: "https://www.linkedin.com/in/diego-fernando-mellizo-pedraza-5083782b3" },
    { id: "m19", name: "Nicolas Daniel Ramirez Camargo", area: "Sin definir", link: "https://www.linkedin.com/in/nicol%C3%A1s-daniel-ram%C3%ADrez-camargo-353836432" },
    { id: "m20", name: "Jeferson David Anzola Grajales", area: "Sin definir", link: "https://www.linkedin.com/in/jeferson-david-anzola-grajales-b55aa4375" },
    { id: "m23", name: "Joel Santiago Rodríguez Guzmán", area: "Sin definir", link: "https://www.linkedin.com/in/joel-santiago-rodriguez-guzman-2b9892432/" },
    { id: "m24", name: "Keller Joseph Guzmán Ariza", area: "Desarrollo de Software", link: "https://www.linkedin.com/in/keller-guzm%C3%A1n-365526366" },
  ],

  links: {
    inscripcion: "https://forms.gle/dj4WrGdUgBkbqDRr7",
    apoyo: "https://forms.gle/RLfbg7KAtprvs5PY9",
    cursosInfo: "https://fce.unal.edu.co/cursos-libres-uifce/",
    contacto: "uniic_bog@unal.edu.co"
  },

  // Servicios de la unidad en los que se enfoca el contenido.
  services: [
    { id: "apoyo", name: "Apoyo académico (software)", audience: "profesores y administrativos de la FCE" },
    { id: "curso", name: "Curso libre", audience: "estudiantes de la FCE" },
    { id: "participar", name: "Cómo participar", audience: "comunidad de la FCE" },
    { id: "general", name: "General UIFCE", audience: "comunidad de la FCE" }
  ],

  // Líneas de contenido: formatos cortos para TikTok / Reels / Shorts.
  types: [
    { id: "sabias", name: "¿Sabías que ofrecemos…?", icon: "?",
      desc: "TikTok de 20–40 s que presenta un curso libre o apoyo académico y por qué importa en la FCE.",
      formats: ["TikTok / Reel vertical 9:16 (20–40 s)", "Carrusel (3–6 láminas)", "Foto + dato"] },
    { id: "hacks", name: "Hack express", icon: "⌘",
      desc: "Un truco de 15–30 s de un software del catálogo; termina invitando al curso o apoyo.",
      formats: ["TikTok / Reel vertical 9:16 (15–30 s)", "Carrusel de trucos", "Infografía"] },
    { id: "tutorial", name: "Mini tutorial", icon: "▶",
      desc: "Paso a paso corto de una herramienta: el adelanto de lo que se ve en el curso.",
      formats: ["TikTok / Reel vertical 9:16 (45–60 s)", "Serie de 3 partes", "Screencast narrado"] },
    { id: "convocatoria", name: "Cómo participar", icon: "➜",
      desc: "Cómo inscribirte a un curso libre o solicitar un apoyo, paso a paso y sin fechas.",
      formats: ["TikTok / Reel vertical 9:16 (15–30 s)", "Historia / Story", "Afiche / flyer", "Carrusel (3–6 láminas)"] },
    { id: "curiosidades", name: "Curiosidades UIFCE", icon: "✦",
      desc: "Quién enseña qué, la mascota Uifcito y tras bambalinas del equipo.",
      formats: ["TikTok / Reel vertical 9:16 (20–40 s)", "Entrevista a monitor", "Foto + dato"] }
  ],

  statuses: [
    { id: "idea", name: "Idea" },
    { id: "guion", name: "Guion" },
    { id: "grabacion", name: "Producción" },
    { id: "edicion", name: "Edición" },
    { id: "publicado", name: "Publicado" }
  ],

  // Piezas atemporales sobre cómo participar (sin fechas ni lanzamientos).
  howto: [
    { id: "inscribirse", name: "Cómo inscribirte a un curso libre", note: "Se diligencia el formulario de inscripción de la UIFCE; los cursos van de nivel inicial a avanzado y puedes tomar cualquiera si cumples su prerrequisito." },
    { id: "solicitar", name: "Cómo solicitar un apoyo académico", note: "Profesores y administrativos de la FCE eligen la herramienta, diligencian el formulario, agendan fecha y espacio, y esperan la comunicación de la UIFCE." },
    { id: "rutas", name: "Rutas de cursos libres por área", note: "El mapa de rutas organiza los cursos por área, nivel y prerrequisito: no hace falta seguir toda la ruta." },
    { id: "certificado", name: "Tu certificado de curso libre en LinkedIn", note: "Con tu correo institucional ingresas al aplicativo de cursos libres, consultas los cursos que has tomado y emites tu certificado para compartirlo en LinkedIn." }
  ],

  // Cursos libres (mapa de rutas). monitor = quien dictó el curso (sugerencia de presentador).
  courseAreas: ["Análisis de Datos y BI", "Programación y Ciencia de Datos", "Sistemas Empresariales y Contables", "Base de Datos", "Software Estadísticos e Investigación", "Herramientas Académicas"],
  courseWhy: {
    "Análisis de Datos y BI": "En la FCE casi todas las materias de costos, finanzas y estadística trabajan con datos; saber analizarlos y presentarlos se nota en tu hoja de vida.",
    "Programación y Ciencia de Datos": "Python y R son los lenguajes más usados en economía y ciencia de datos, y preparan para la econometría y el análisis de datos.",
    "Sistemas Empresariales y Contables": "Administración y contaduría se llevan a la práctica en software contable y ERP; practicarlo antes de graduarte te acerca al mundo laboral.",
    "Base de Datos": "Manejar bases de datos y SQL permite extraer y ordenar la información que sustenta las decisiones de la FCE.",
    "Software Estadísticos e Investigación": "Investigar y analizar información con software estadístico y cualitativo fortalece trabajos, monografías y tesis.",
    "Herramientas Académicas": "Producir y citar documentos académicos con orden ahorra tiempo en cada trabajo de la carrera."
  },
  courses: [
    { name: "Excel Básico", area: "Análisis de Datos y BI", level: "Inicial", prereq: "Ninguno", monitor: "m23",
      desc: "Domina las fórmulas, tablas y gráficos que vas a usar en tus trabajos de costos, finanzas y estadística. Es la base para analizar datos con seguridad desde el primer semestre." },
    { name: "Excel Intermedio", area: "Análisis de Datos y BI", level: "Intermedio", prereq: "Excel Básico Virtualizado", monitor: "m23" },
    { name: "Excel Complementario a Finanzas", area: "Análisis de Datos y BI", level: "Intermedio" },
    { name: "Inteligencia de Negocios Básicos", area: "Análisis de Datos y BI", level: "Intermedio" },
    { name: "Introducción a Power BI", area: "Análisis de Datos y BI", level: "Avanzado", prereq: "Excel Intermedio Virtualizado", monitor: "m12" },
    { name: "Power BI Avanzado", area: "Análisis de Datos y BI", level: "Avanzado", prereq: "Inteligencia de Negocios Básico ó Introducción a Power BI (hay prueba para validar)", monitor: "m13",
      desc: "Convierte datos en tableros interactivos que cuentan una historia y apoyan decisiones de negocio. Una habilidad que se nota en tu hoja de vida y en tu perfil profesional." },
    { name: "Excel Macros", area: "Análisis de Datos y BI", level: "Avanzado", prereq: "Excel Intermedio Virtualizado", monitor: "m16" },
    { name: "Tableau y Looker Studio", area: "Análisis de Datos y BI", level: "Avanzado" },
    { name: "Introducción a la Lógica de Programación", area: "Programación y Ciencia de Datos", level: "Inicial" },
    { name: "Introducción a la Programación en Python y R", area: "Programación y Ciencia de Datos", level: "Intermedio", prereq: "Ninguno",
      desc: "Aprende a programar desde cero con los dos lenguajes más usados en economía y ciencia de datos. Automatiza cálculos y prepárate para la econometría y el análisis de datos." },
    { name: "R Estadístico", area: "Programación y Ciencia de Datos", level: "Intermedio" },
    { name: "Análisis de Datos en Python", area: "Programación y Ciencia de Datos", level: "Intermedio", prereq: "Introducción a la Programación ó a Lógica", monitor: "m20" },
    { name: "Análisis y Manipulación de Datos con Tidyverse en R", area: "Programación y Ciencia de Datos", level: "Intermedio" },
    { name: "Marketing en R", area: "Programación y Ciencia de Datos", level: "Intermedio" },
    { name: "Machine Learning en R", area: "Programación y Ciencia de Datos", level: "Avanzado" },
    { name: "Machine Learning en Python", area: "Programación y Ciencia de Datos", level: "Avanzado" },
    { name: "Econometría en Python", area: "Programación y Ciencia de Datos", level: "Avanzado", prereq: "Introducción a la Programación ó a Lógica, y estar cursando ó haber cursado Econometría I", monitor: "m10" },
    { name: "Econometría en R", area: "Programación y Ciencia de Datos", level: "Avanzado" },
    { name: "Odoo", area: "Sistemas Empresariales y Contables", level: "Inicial" },
    { name: "Siigo", area: "Sistemas Empresariales y Contables", level: "Intermedio", prereq: "Contabilidad de Inversión y Financiación", monitor: "m14" },
    { name: "Integración de Áreas de Negocio en Odoo", area: "Sistemas Empresariales y Contables", level: "Intermedio" },
    { name: "World Office", area: "Sistemas Empresariales y Contables", level: "Intermedio" },
    { name: "Alegra Contable", area: "Sistemas Empresariales y Contables", level: "Intermedio" },
    { name: "SAP", area: "Sistemas Empresariales y Contables", level: "Inicial", prereq: "Ninguno", monitor: "m19" },
    { name: "Introducción a Gestión de Base de Datos con Access", area: "Base de Datos", level: "Intermedio" },
    { name: "Introducción a Bases de Datos en PostgreSQL", area: "Base de Datos", level: "Intermedio", prereq: "Ninguno", monitor: "m11" },
    { name: "Access Avanzado", area: "Base de Datos", level: "Avanzado" },
    { name: "PSPP", area: "Software Estadísticos e Investigación", level: "Inicial" },
    { name: "STATA", area: "Software Estadísticos e Investigación", level: "Intermedio" },
    { name: "Análisis de Información Cualitativa con NVivo", area: "Software Estadísticos e Investigación", level: "Intermedio" },
    { name: "Herramientas Básicas para la Productividad Académica", area: "Herramientas Académicas", level: "Inicial" },
    { name: "Edición de Documentos en LaTeX", area: "Herramientas Académicas", level: "Intermedio" }
  ],

  // Asignaciones sugeridas: un tema por monitor, con guion para memorizar. Se cargan si el tablero está vacío.
  seed: [
  {
    "monitorId": "m23",
    "service": "curso",
    "topic": "Excel Básico",
    "type": "sabias",
    "format": "TikTok / Reel vertical 9:16 (20–40 s)",
    "title": "¿Sabías que en la UIFCE ofrecemos un curso libre de Excel Básico?",
    "hook": "¿Sabías que en la UIFCE ofrecemos un curso libre de Excel Básico?",
    "notes": "Aprendes las fórmulas, tablas y gráficos que vas a usar en tus trabajos de costos, finanzas y estadística.",
    "why": "Es la base para analizar datos con seguridad desde el primer semestre, sea cual sea tu carrera en la Facultad de Ciencias Económicas.",
    "cta": "No necesitas ningún prerrequisito. Inscríbete en el formulario de cursos libres de la UIFCE.",
    "due": "",
    "status": "guion"
  },
  {
    "monitorId": "m16",
    "service": "apoyo",
    "topic": "Google Workspace",
    "type": "sabias",
    "format": "TikTok / Reel vertical 9:16 (20–40 s)",
    "title": "¿Sabías que en la UIFCE ofrecemos apoyo académico en Google Workspace?",
    "hook": "¿Sabías que en la UIFCE ofrecemos apoyo académico en Google Workspace?",
    "notes": "Es el conjunto de herramientas de Google: Gmail, Calendar, Keep, Meet, Formularios, Hojas de cálculo, Documentos y Tasks.",
    "why": "Facilita la vida universitaria al familiarizarte con todo lo que Google tiene para ofrecer.",
    "cta": "Profesores y administrativos de la FCE pueden solicitarlo en el formulario de Apoyos Académicos, con dos semanas de anticipación.",
    "due": "",
    "status": "guion"
  },
  {
    "monitorId": "m13",
    "service": "curso",
    "topic": "Power BI Avanzado",
    "type": "sabias",
    "format": "TikTok / Reel vertical 9:16 (20–40 s)",
    "title": "¿Sabías que en la UIFCE ofrecemos un curso libre de Power BI Avanzado?",
    "hook": "¿Sabías que en la UIFCE ofrecemos un curso libre de Power BI Avanzado?",
    "notes": "Convierte datos en tableros interactivos que cuentan una historia y apoyan decisiones de negocio.",
    "why": "Es una habilidad que se nota en tu hoja de vida y en tu perfil profesional.",
    "cta": "Si ya viste Inteligencia de Negocios Básico o Introducción a Power BI, inscríbete en el formulario de cursos libres; si no, puedes hacer una prueba para validar el prerrequisito.",
    "due": "",
    "status": "guion"
  },
  {
    "monitorId": "m12",
    "service": "apoyo",
    "topic": "Moodle",
    "type": "sabias",
    "format": "TikTok / Reel vertical 9:16 (20–40 s)",
    "title": "¿Sabías que en la UIFCE ofrecemos apoyo académico en Moodle?",
    "hook": "¿Sabías que en la UIFCE ofrecemos apoyo académico en Moodle?",
    "notes": "Moodle es el sistema de gestión de aprendizaje que usa la universidad para administrar cursos, tareas, foros y evaluaciones. Hay capacitación para profesores y para estudiantes.",
    "why": "Te familiariza con la página donde está todo el material académico de las distintas materias y cursos.",
    "cta": "Profesores y administrativos de la FCE pueden solicitarlo en el formulario de Apoyos Académicos, con dos semanas de anticipación.",
    "due": "",
    "status": "guion"
  },
  {
    "monitorId": "m10",
    "service": "apoyo",
    "topic": "STATA",
    "type": "sabias",
    "format": "TikTok / Reel vertical 9:16 (20–40 s)",
    "title": "¿Sabías que en la UIFCE ofrecemos apoyo académico en STATA?",
    "hook": "¿Sabías que en la UIFCE ofrecemos apoyo académico en STATA?",
    "notes": "STATA es un entorno estadístico especializado en ciencias sociales, con sintaxis simplificada para econometría, series temporales y análisis de encuestas. Vemos regresiones, evaluación de impacto y gráficos.",
    "why": "Fortalece tus habilidades en software estadístico y te ayuda a repasar los conceptos vistos en clase.",
    "cta": "Profesores y administrativos de la FCE pueden solicitarlo en el formulario de Apoyos Académicos, con dos semanas de anticipación.",
    "due": "",
    "status": "guion"
  },
  {
    "monitorId": "m24",
    "service": "curso",
    "topic": "Introducción a la Programación en Python y R",
    "type": "sabias",
    "format": "TikTok / Reel vertical 9:16 (20–40 s)",
    "title": "¿Sabías que en la UIFCE ofrecemos un curso libre de Introducción a la Programación en Python y R?",
    "hook": "¿Sabías que en la UIFCE ofrecemos un curso libre de Introducción a la Programación en Python y R?",
    "notes": "Aprendes a programar desde cero con los dos lenguajes más usados en economía y ciencia de datos.",
    "why": "Automatizas cálculos y te preparas para la econometría y el análisis de datos.",
    "cta": "No necesitas ningún prerrequisito. Inscríbete en el formulario de cursos libres de la UIFCE.",
    "due": "",
    "status": "guion"
  },
  {
    "monitorId": "m14",
    "service": "curso",
    "topic": "Siigo",
    "type": "sabias",
    "format": "TikTok / Reel vertical 9:16 (20–40 s)",
    "title": "Tu hoja de vida necesita Siigo antes de que te gradúes.",
    "hook": "Tu hoja de vida necesita Siigo antes de que te gradúes. Y en la UIFCE ofrecemos un curso libre para que lo aprendas.",
    "notes": "Siigo es un software contable y ERP amigable: aprendes fundamentos de facturación, reporting financiero y flujos de trabajo.",
    "why": "Administración y contaduría se llevan a la práctica en software contable; practicarlo antes de graduarte te acerca al mundo laboral.",
    "cta": "Necesitas haber visto Contabilidad de Inversión y Financiación. Inscríbete en el formulario de cursos libres de la UIFCE.",
    "due": "",
    "status": "guion"
  },
  {
    "monitorId": "m19",
    "service": "curso",
    "topic": "SAP",
    "type": "sabias",
    "format": "TikTok / Reel vertical 9:16 (20–40 s)",
    "title": "¿Sabías que en la UIFCE ofrecemos un curso libre de SAP?",
    "hook": "¿Sabías que en la UIFCE ofrecemos un curso libre de SAP?",
    "notes": "SAP es la solución ERP líder para entender la gestión integral de un negocio: exploras módulos como finanzas, logística y recursos humanos.",
    "why": "Complementa los conceptos de ERP y te prepara en el manejo de software de gestión de procesos empresariales.",
    "cta": "No necesitas ningún prerrequisito. Inscríbete en el formulario de cursos libres de la UIFCE.",
    "due": "",
    "status": "guion"
  },
  {
    "monitorId": "m20",
    "service": "apoyo",
    "topic": "Tableau",
    "type": "sabias",
    "format": "TikTok / Reel vertical 9:16 (20–40 s)",
    "title": "¿Sabías que en la UIFCE ofrecemos apoyo académico en Tableau?",
    "hook": "¿Sabías que en la UIFCE ofrecemos apoyo académico en Tableau?",
    "notes": "Tableau es una herramienta líder de inteligencia de negocios para crear dashboards intuitivos arrastrando y soltando; ideal para contar historias con datos.",
    "why": "Fortalece tus habilidades en el manejo de datos, para tomar decisiones rápidas y certeras con business intelligence.",
    "cta": "Profesores y administrativos de la FCE pueden solicitarlo en el formulario de Apoyos Académicos, con dos semanas de anticipación.",
    "due": "",
    "status": "guion"
  },
  {
    "monitorId": "m11",
    "service": "curso",
    "topic": "Introducción a Bases de Datos en PostgreSQL",
    "type": "sabias",
    "format": "TikTok / Reel vertical 9:16 (20–40 s)",
    "title": "¿Sabías que en la UIFCE ofrecemos un curso libre de Introducción a Bases de Datos en PostgreSQL?",
    "hook": "¿Sabías que en la UIFCE ofrecemos un curso libre de Introducción a Bases de Datos en PostgreSQL?",
    "notes": "PostgreSQL es un sistema de bases de datos relacionales avanzado y escalable, que soporta consultas complejas.",
    "why": "Manejar bases de datos y SQL te permite extraer y ordenar la información en la que se apoyan las decisiones.",
    "cta": "No necesitas ningún prerrequisito. Inscríbete en el formulario de cursos libres de la UIFCE.",
    "due": "",
    "status": "guion"
  },
  {
    "monitorId": "m18",
    "service": "apoyo",
    "topic": "Inteligencia Artificial (IA)",
    "type": "sabias",
    "format": "TikTok / Reel vertical 9:16 (20–40 s)",
    "title": "¿Sabías que en la UIFCE ofrecemos apoyo académico en Inteligencia Artificial?",
    "hook": "¿Sabías que en la UIFCE ofrecemos apoyo académico en Inteligencia Artificial?",
    "notes": "Capacitamos en el buen uso de las distintas inteligencias artificiales: ingeniería de prompts y ética en el uso de agentes de IA.",
    "why": "Facilita tareas del día a día que pueden resolverse con IA, promoviendo un uso responsable de estas en la educación.",
    "cta": "Profesores y administrativos de la FCE pueden solicitarlo en el formulario de Apoyos Académicos, con dos semanas de anticipación.",
    "due": "",
    "status": "guion"
  }
]
};
