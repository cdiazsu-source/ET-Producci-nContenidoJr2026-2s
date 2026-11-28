/* Datos base. Edita este archivo para cambiar monitores, líneas, formatos o ideas. */
window.UIFCE = {
  areas: ["Sin definir", "Coordinación", "Desarrollo de Software", "Estrategias Tecnológicas", "Apoyos Académicos", "Cursos Libres", "Virtualización", "Gestión del Conocimiento"],

  // Monitores tomados del repositorio MejoraTuPerfilUIFCE (nombre y LinkedIn).
  monitors: [
    { id: "m01", name: "Lina Fernanda Sanabria Muñoz", area: "Coordinación", link: "https://www.linkedin.com/in/lina-fernanda-sanabria-munoz-97ab9b2a4" },
    { id: "m02", name: "David Santiago Parra Herrera", area: "Coordinación", link: "https://www.linkedin.com/in/santiago-parra-herrera-08b277341/" },
    { id: "m03", name: "Brayan Santiago Maldonado Aparicio", area: "Desarrollo de Software", link: "https://www.linkedin.com/in/brayan-maldonado-549336276" },
    { id: "m04", name: "Sebastian Stiff Quiroga Rios", area: "Sin definir", link: "https://www.linkedin.com/in/sebastian-stiff-quiroga-rios-546aa5430/" },
    { id: "m05", name: "Ángela Lucía Fierro Aponte", area: "Sin definir", link: "https://www.linkedin.com/in/angela-lucia-fierro-aponte-992548386" },
    { id: "m06", name: "Diego Fernando López Abril", area: "Sin definir", link: "https://www.linkedin.com/in/diegoloabril/" },
    { id: "m07", name: "Cesar Steven Diaz Suarez", area: "Estrategias Tecnológicas", link: "https://www.linkedin.com/in/cesar-steven-diaz-suarez-744b82250/" },
    { id: "m08", name: "Juan Esteban Laguna Beltrán", area: "Sin definir", link: "https://www.linkedin.com/in/juan-esteban-laguna-beltr%C3%A1n-312b4829a" },
    { id: "m09", name: "Yony Sebastian Chaparro Mesa", area: "Sin definir", link: "https://www.linkedin.com/in/yony-sebastian-chaparro-mesa-7a69b8215/" },
    { id: "m10", name: "Laura Angélica Cárdenas Cely", area: "Sin definir", link: "https://www.linkedin.com/in/ang%C3%A9lica-c%C3%A1rdenas-657a692b4/" },
    { id: "m11", name: "Juan David Delgado Moreno", area: "Sin definir", link: "https://www.linkedin.com/in/juan-david-delgado-moreno-701b20412/" },
    { id: "m12", name: "Paula Sofia Bocarejo Alberto", area: "Sin definir", link: "https://www.linkedin.com/in/paula-sofia-bocarejo-alberto" },
    { id: "m13", name: "Angel Stiven Gutierrez Diaz", area: "Sin definir", link: "https://www.linkedin.com/in/angel-stiven-gutierrez-diaz" },
    { id: "m14", name: "Jean Carlos Baquero Garcia", area: "Sin definir", link: "https://www.linkedin.com/in/jean-carlos-baquero-garcia-a048a33a8" },
    { id: "m15", name: "Diego Alejandro Garnica Mamanché", area: "Sin definir", link: "https://www.linkedin.com/in/alejandro-garnica-125a86309" },
    { id: "m16", name: "María Fernanda Celis Mora", area: "Sin definir", link: "https://www.linkedin.com/in/mar%C3%ADa-fernanda-celis-mora-673b44291/" },
    { id: "m17", name: "Camilo Alejandro Lagos Malaver", area: "Sin definir", link: "https://www.linkedin.com/in/camilo-alejandro-lagos-malaver" },
    { id: "m18", name: "Diego Fernando Mellizo Pedraza", area: "Sin definir", link: "https://www.linkedin.com/in/diego-fernando-mellizo-pedraza-5083782b3" },
    { id: "m19", name: "Nicolas Daniel Ramirez Camargo", area: "Sin definir", link: "https://www.linkedin.com/in/nicol%C3%A1s-daniel-ram%C3%ADrez-camargo-353836432" },
    { id: "m20", name: "Jeferson David Anzola Grajales", area: "Sin definir", link: "https://www.linkedin.com/in/jeferson-david-anzola-grajales-b55aa4375" },
    { id: "m21", name: "Angel David Ruiz Barbosa", area: "Sin definir", link: "https://www.linkedin.com/in/angel-ruiz-96314a192/" },
    { id: "m22", name: "Deivid Farid Ardila Herrera", area: "Sin definir", link: "https://www.linkedin.com/in/faridardila/" },
    { id: "m23", name: "Joel Santiago Rodríguez Guzmán", area: "Sin definir", link: "https://www.linkedin.com/in/joel-santiago-rodriguez-guzman-2b9892432/" },
    { id: "m24", name: "Keller Joseph Guzmán Ariza", area: "Sin definir", link: "https://www.linkedin.com/in/keller-guzm%C3%A1n-365526366" }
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
    { id: "sabias", name: "¿Sabías que damos…?", icon: "?",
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
    { name: "Introducción a la Programación en Python y R", area: "Programación y Ciencia de Datos", level: "Intermedio", prereq: "Ninguno", monitor: "m09",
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
  ]
};
