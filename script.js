/* =============================================
   DIPLOMATURA NI v2 — JAVASCRIPT PRINCIPAL
   ============================================= */

// ===== DATOS: MÓDULOS Y TALLERES =====
const modalData = {

  // ── MÓDULOS ──────────────────────────────────
  modulo1: {
    type: 'modulo',
    stripe: 'linear-gradient(90deg, #FF9671, #FFD93D)',
    tag: 'Módulo I · 30 horas',
    title: 'Organizaciones Creativas',
    responsables: 'Lic. Esp. Fanny Llobell · Lic. Esp. Marisa Sánchez',
    horas: '30 horas cátedra',
    desc: 'El módulo aborda la organización, institución y gestión educativa desde la innovación como fuerza del cambio. Se analizan las características de las organizaciones e instituciones creativas y se trabajan enfoques creativos para la gestión organizacional e institucional.',
    contenidos: [
      'Innovación educativa como fuerza del cambio institucional',
      'Características de las organizaciones e instituciones creativas',
      'Enfoques creativos para la gestión organizacional',
      'Metodologías activas, modelos de pensamiento y resolución de problemas',
      'Estrategias creativas para la gestión educativa'
    ]
  },

  modulo2: {
    type: 'modulo',
    stripe: 'linear-gradient(90deg, #6BCB77, #00C9A7)',
    tag: 'Módulo II · 30 horas',
    title: 'Desarrollo Integral de la Infancia',
    responsables: 'Médico Lautaro Sinesi · Dr. Marcelo García',
    horas: '30 horas cátedra',
    desc: 'Módulo centrado en la interrelación entre crecimiento, maduración y neurociencia del desarrollo. Se identifican hitos y riesgos perinatales o nutricionales mediante escalas de desarrollo, y se generan experiencias significativas centradas en derechos y necesidades de las infancias.',
    contenidos: [
      'Análisis neurocientífico de emociones, atención y creatividad',
      'Contraste de paradigmas psicológicos para una fundamentación integradora',
      'Funciones ejecutivas y experiencias de aprendizaje como ejes de autorregulación',
      'Desarrollo motor y corporeidad basados en motricidad libre y seguridad afectiva',
      'Corporeidad en la ESI como territorio de derechos y construcción de identidad',
      'Lenguaje y alteraciones en vínculo con pensamiento y comunicación',
      'Visibilidad del pensamiento y educar para la comprensión',
      'Desarrollo personal y social como construcción de identidad y ciudadanía'
    ]
  },

  modulo3: {
    type: 'modulo',
    stripe: 'linear-gradient(90deg, #4D96FF, #845EC2)',
    tag: 'Módulo III · 30 horas',
    title: 'Proyecto Educativo Innovador',
    responsables: 'Lic. Esp. Fanny Llobell · Prof. Lic. Vanina Calabretto',
    horas: '30 horas cátedra',
    desc: 'El proyecto educativo institucional desde un paradigma comunicacional-cognitivo-contextual, con liderazgo distribuido. Se trabajan los fundamentos de la innovación y el cambio desde diferentes enfoques de la enseñanza y el curriculum.',
    contenidos: [
      'Innovación y justicia curricular: estructura y arquitectura curricular',
      'Liderazgo distribuido en la gestión del proyecto educativo',
      'La investigación-acción como soporte para la innovación',
      'Narrativas de los alumnos y voces de los docentes como fuente del curriculum',
      'El desarrollo del pensamiento y el juego como dispositivo fundamental',
      'Diseño de un proyecto educativo de sala o aula con impacto institucional',
      'La planificación didáctica: variables para identificar buenas prácticas',
      'La práctica innovadora en diferentes contextos'
    ]
  },

  evaluacion: {
    type: 'modulo',
    stripe: 'linear-gradient(90deg, #845EC2, #FF6B6B)',
    tag: 'Evaluación Final · 25 horas',
    title: 'Presentación de Proyectos Educativos Innovadores',
    responsables: 'Comité Académico de la Diplomatura',
    horas: '25 horas',
    desc: 'La instancia de evaluación final consiste en la presentación en formato póster de propuestas educativas innovadoras que respondan a brindar soluciones a la realidad del contexto institucional, social y comunitario de cada participante.',
    contenidos: [
      'Diseño y elaboración de propuesta educativa innovadora situada',
      'Presentación en formato póster académico',
      'Fundamentación teórica y práctica de la propuesta',
      'Articulación con el contexto institucional y comunitario',
      'Evaluación por el Comité Académico de la Diplomatura'
    ]
  },

  // ── TALLERES ──────────────────────────────────
  taller1: {
    type: 'taller',
    stripe: 'linear-gradient(90deg, #FF9671, #FFD93D)',
    tag: 'Taller 1 · Módulo I · 10 horas',
    title: 'Escenarios de Arte para el Juego en la Infancia',
    subtitle: 'Otras formas de habitar el espacio en las infancias',
    responsables: 'Mgtr. Carolina Eva Martínez',
    horas: '10 horas cátedra',
    desc: 'Aproximación teórico-práctica al diseño de escenarios artísticos para el juego en la infancia, entendiendo el espacio escolar como territorio pedagógico, estético y relacional.',
    contenidos: [
      'Tipologías de espacios para el juego simbólico',
      'Criterios para la selección y disposición de materiales que potencien la imaginación',
      'Noción de "textura lúdica" como herramienta conceptual',
      'El espacio como dispositivo sensible y promotor de experiencias de creación colectiva',
      'Nuevas formas de habitar lo escolar desde una perspectiva artística y situada'
    ]
  },

  taller2: {
    type: 'taller',
    stripe: 'linear-gradient(90deg, #6BCB77, #00C9A7)',
    tag: 'Taller 2 · Módulo II · 10 horas',
    title: 'Desarrollo Infantil',
    subtitle: 'Nuevos enfoques en la atención y protección de la primera infancia',
    responsables: 'Prof. Lic. Vanina Calabretto',
    horas: '10 horas cátedra',
    desc: 'Desarrollo en el marco de nuevos enfoques: protección y atención en el caso de institucionalización del niño a partir de los 45 días. La corporeidad adulta que acompaña a la corporeidad del infante.',
    contenidos: [
      'Protección y atención en la institucionalización desde los 45 días',
      'La corporeidad adulta que acompaña la corporeidad del infante',
      'El juego como centralidad, derecho y construcción de la subjetividad',
      'Desarrollo de empatía en la primera infancia',
      'Inicio de la cooperación en la alianza Jardín-Familia'
    ]
  },

  taller3: {
    type: 'taller',
    stripe: 'linear-gradient(90deg, #6BCB77, #00C9A7)',
    tag: 'Taller 3 · Módulo II · 15 horas',
    title: 'Educación Sexual Integral (ESI)',
    subtitle: 'La sexualidad como dimensión constitutiva de la persona',
    responsables: 'Prof. Antonella Santoni · Prof. Esp. Lourdes Correa · Prof. Antonella Castro',
    horas: '15 horas cátedra',
    desc: 'La educación sexual, concepto, información y salud sexual, normativas vigentes. La sexualidad según expresa la Ley de Educación Sexual Integral N° 26.150: como una de las dimensiones constitutivas de la persona, relevante para su despliegue y bienestar durante toda la vida.',
    contenidos: [
      'La sexualidad como dimensión constitutiva de la persona: aspectos biológicos, psicológicos, socioculturales, afectivos y éticos',
      'Normativas vigentes: Ley ESI N° 26.150',
      'Intervención: prevención y conductas protectoras',
      'Desarrollo de estrategias en el aula para la prevención del abuso y la violencia en la infancia',
      'Estrategias innovadoras desde el aula para el nivel inicial'
    ]
  },

  taller4: {
    type: 'taller',
    stripe: 'linear-gradient(90deg, #6BCB77, #00C9A7)',
    tag: 'Taller 4 · Módulo II · 20 horas',
    title: 'Desarrollo del Lenguaje y Alteraciones',
    subtitle: 'Adquisición lingüística, observación y diseño de propuestas',
    responsables: 'Prof. Doctoranda Vanesa Seno · Lic. Esp. Claudia Gantus',
    horas: '20 horas cátedra',
    desc: 'Identificación de las etapas clave en la adquisición fonológica, léxico-semántica y morfosintáctica entre los 45 días y los 5 años. Análisis del rol del docente y la interacción entre pares en la construcción del sistema lingüístico.',
    contenidos: [
      'Etapas de adquisición fonológica, léxico-semántica y morfosintáctica (45 días – 5 años)',
      'Herramientas de observación: grillas y protocolos de observación del lenguaje en sala',
      'Diseño de propuestas y materiales didácticos para oralidad y escritura',
      'Lectura dialógica y escritura colaborativa para distintas salas',
      'Narrativa infantil: relatos de experiencias personales y ficcionales',
      'Detección temprana: signos de alerta y protocolos de acompañamiento',
      'Proyectos para la Alfabetización familiar'
    ]
  },

  taller5: {
    type: 'taller',
    stripe: 'linear-gradient(90deg, #4D96FF, #845EC2)',
    tag: 'Taller 5 · Módulo III · 30 horas',
    title: 'Innovación Pedagógica y Cultura Digital en la Educación Inicial',
    subtitle: 'Los nuevos modos de comunicación y su impacto en las prácticas educativas',
    responsables: 'Lic. Mariela Zanichelli · Prof. Carolina Gómez',
    horas: '30 horas cátedra',
    desc: 'Un taller renovado para 2026 que posiciona al docente como diseñador de ecologías de aprendizaje en la era de la inteligencia artificial, con foco en la primera infancia.',
    contenidos: [
      'Infancias y cultura digital: ecologías de medios, pantallas y experiencias digitales cotidianas',
      'Alfabetización digital crítica y multialfabetizaciones: lenguajes contemporáneos y ciudadanía digital',
      'Juego, creatividad y producción digital: ABJ, gamificación y narrativas digitales',
      'Pensamiento computacional, programación y robótica: propuestas lúdicas con y sin pantallas',
      'Inteligencia artificial y nuevas mediaciones pedagógicas: diseño de propuestas educativas',
      'Rol docente, familias y comunidades de aprendizaje en la cultura digital'
    ]
  }
};

// ===== DATOS: DOCENTES =====
const teachersData = {
  fanny: {
    name: 'Lic. Esp. Fanny Llobell',
    role: 'Directora de la Diplomatura',
    taller: 'Dirección general · Módulo III: Proyecto Educativo Innovador',
    photo: 'images/fanny.png',
    initials: null,
    bio: 'Profesora de Educación Inicial, Licenciada en Gestión Institucional y Curricular con orientación en el Lenguaje, y Especialista en Desarrollo Infantil Temprano (UNCuyo). Profesora Adjunta de Didáctica de la Educación Inicial I y II en el Profesorado Universitario de Educación Inicial (FED, UNCuyo). Directora de los Institutos de Educación Integral de las Primeras Infancias y del Instituto Universitario de Investigaciones de Psicomotricidad. Representante de UNCuyo ante la Red Universitaria de Educación Infantil (REDUEI). Directora de la Diplomatura desde 2025.'
  },
  marcelo: {
    name: 'Dr. Marcelo Roberto García',
    role: 'Co-Director de la Diplomatura',
    taller: 'Co-dirección general · Módulo II: Desarrollo Integral de la Infancia',
    photo: 'images/marcelogarcia.png',
    initials: null,
    bio: 'Doctor en Educación, Licenciado en Psicomotricidad Educativa y Profesor de Educación Física. Especialista Superior en Jardines Maternales. Co-director de la Diplomatura de Posgrado en Innovación de Prácticas Educativas en el Nivel Inicial. Integra el equipo de investigación en psicomotricidad y prácticas educativas en la primera infancia.'
  },
  marisa: {
    name: 'Lic. Marisa Sánchez',
    role: 'Docente Módulo I',
    taller: 'Módulo I: Organizaciones Creativas',
    photo: 'images/marisasanchez.png',
    initials: null,
    bio: 'Licenciada y Profesora en Ciencias Psicopedagógicas (UCA Mendoza) y Especialista Universitaria en Informática Educativa (UNED, España). Con 38 años de antigüedad en la docencia en Nivel Secundario y Terciario. Miembro del Equipo Técnico-Pedagógico de la Dirección de Educación Inicial (DGE, 2016-2024). Capacitadora en Alfabetización Inicial, Programa Aprender Conectados Nivel Inicial y diseño de propuestas pedagógicas provinciales. Formación en Mindfulness, Compasión y Ciencias Contemplativas (2024-2025, aval Universidad de Zaragoza).'
  },
  caromartinez: {
    name: 'Mgtr. Carolina Eva Martínez',
    role: 'Docente Taller 1',
    taller: 'Módulo I · Taller 1: Escenarios de Arte para el Juego en la Infancia',
    photo: 'images/caromartinez.png',
    initials: null,
    bio: 'Profesora y Licenciada en Artes Plásticas (FAD, UNCuyo), Especialista en Docencia Universitaria y Magíster en Arte Latinoamericano (UNCuyo). Doctoranda en el Doctorado en Artes de la Universidad Nacional de las Artes (UNA, Buenos Aires). Profesora Titular de Artes Visuales en la FED (UNCuyo) y Directora de Posgrado de la misma facultad. Dirige la Diplomatura en Imágenes y Educación en la contemporaneidad. Su trabajo académico se centra en arte contemporáneo y educación, arte y memoria, estudios visuales, educación artística latinoamericana y experiencias artísticas vinculadas al juego y la creación en la infancia.'
  },
  vanina: {
    name: 'Prof. Vanina Calabretto',
    role: 'Docente Taller 2 · Módulo III · Evaluación',
    taller: 'Módulo II · Taller 2: Desarrollo Infantil · Módulo III · Comité de evaluación',
    photo: 'images/vanina.png',
    initials: null,
    bio: 'Profesora de Nivel Inicial con trayectoria en gestión educativa, formación docente y educación en primeras infancias. Subdirectora de Educación de la Municipalidad de Las Heras y Jefa de Trabajos Prácticos en las cátedras Didáctica de la Educación Inicial I y II (FED, UNCuyo). Ha estado a cargo durante varios años de los jardines maternales y Centros de Apoyo Escolar del municipio. Participa en proyectos de investigación vinculados a las prácticas educativas en la primera infancia y la expresividad motriz. Tesista de la Licenciatura en Psicomotricidad.'
  },
  antonella: {
    name: 'Prof. Antonella Santoni',
    role: 'Docente Taller 3 · ESI',
    taller: 'Módulo II · Taller 3: Educación Sexual Integral',
    photo: 'images/antonella.png',
    initials: null,
    bio: 'Profesora universitaria de Educación Inicial, egresada de la UNCuyo. Diplomada en Educación Sexual Integral. Su relación con la ESI comenzó en el año 2014 al formar parte de un proyecto de investigación que la tenía como protagonista. Actualmente se desempeña laboralmente en el Nivel Inicial (sala de 4 años) y en el Nivel Superior dictando la Práctica Profesional Docente en la Facultad de Educación (UNCuyo).'
  },
  antocastro: {
    name: 'Prof. Antonella Castro',
    role: 'Tutora de Comunicación',
    taller: 'Diplomatura · Tutora del Área de Comunicación',
    photo: 'images/antocastro.png',
    initials: null,
    bio: 'Profesora Universitaria de Educación Inicial (UNCuyo, 2025). Diplomada en Educación Sexual Integral y en Inclusión. Docente en CEPI J-020 “Amiguitos”. Miembro titular de la Comisión Directiva del Instituto de Educación Integral de las Primeras Infancias (FED, UNCuyo). Profesional en el Área de Educación en Afectividad, Sexualidad y Convivencia de la Dirección de Acompañamiento Escolar (DAE, DGE). Tutora del Área de Comunicación de la Diplomatura.'
  },
  lourdes: {
    name: 'Prof. Esp. Lourdes Correa',
    role: 'Docente Taller 3 · ESI',
    taller: 'Módulo II · Taller 3: Educación Sexual Integral',
    photo: 'images/lourdes.png',
    photoClass: 'lourdes-modal',
    initials: null,
    bio: 'Profesora Universitaria en Educación Inicial, Especialista en Docencia Universitaria y Diplomada en Educación Sexual Integral. Profesora Adscrita en la cátedra "Educación Sexual Integral" del Profesorado Universitario de Educación Inicial en la Facultad de Educación (UNCuyo), dispuesta en 4° año de la carrera. Docente de sala de 5 años en Jardín de Infantes Exclusivo. Referente de ESI y de "Escuela Promotora de Salud" (Organización Panamericana de la Salud / Organización Mundial de la Salud).'
  },
  lautaro: {
    name: 'Médico Lautaro Sinesi',
    role: 'Docente Módulo II',
    taller: 'Módulo II: Desarrollo Integral de la Infancia',
    photo: 'images/lautaro.png',
    initials: null,
    bio: 'Médico general con formación en pediatría y desarrollo infantil. Docente universitario en el área de salud y educación. Integra el equipo del Módulo II de la Diplomatura, aportando la perspectiva médica y neurocientífica al desarrollo integral de la primera infancia, con énfasis en la identificación de hitos y riesgos perinatales y nutricionales.'
  },
  vanesa: {
    name: 'Prof. Doctoranda Vanesa Seno',
    role: 'Docente Taller 4',
    taller: 'Módulo II · Taller 4: Desarrollo del Lenguaje y Alteraciones',
    photo: 'images/vanesaseno.png',
    initials: null,
    bio: 'Profesora Universitaria en Lengua y Literatura. Diplomada en Docencia para el Nivel Superior. Especialista en Escritura y Literatura. Especialista en Desarrollo Infantil Temprano. Doctoranda en Lingüística. Su trabajo se centra en la adquisición del lenguaje, la narrativa infantil y el diseño de propuestas didácticas para la oralidad y la escritura en la primera infancia.'
  },
  claudia: {
    name: 'Lic. Esp. Claudia Gantus',
    role: 'Docente Taller 4',
    taller: 'Módulo II · Taller 4: Desarrollo del Lenguaje y Alteraciones',
    photo: 'images/claudiag.png',
    initials: null,
    bio: 'Profesora de Enseñanza Primaria y Preescolar. Licenciada en Educación Inicial (UNSE). Especialista en Desarrollo Infantil Temprano (UNC). Integra el equipo del Taller 4 aportando su experiencia en la detección temprana de alteraciones del lenguaje y el diseño de estrategias de acompañamiento desde la institución educativa.'
  },
  mariela: {
    name: 'Prof. Esp. Mariela Zanichelli',
    role: 'Docente Taller 5 · TIC',
    taller: 'Módulo III · Taller 5: Innovación Pedagógica y Cultura Digital',
    photo: 'images/mariela.png',
    initials: null,
    bio: 'Profesora en Diseño Industrial. Especialista en Docencia Universitaria, en Pedagogía de la Formación y en Entornos Virtuales de Aprendizaje. Actualización en Educación Tecnológica con Foco en Programación. Con más de 28 años de antigüedad en el dictado de Tecnología, Educación Tecnológica y Didáctica de la Tecnología en Profesorados de Educación Inicial y Primaria en Instituciones de Nivel Superior. Web Master y Tutora Virtual en distintas instituciones. Miembro del Equipo Técnico Pedagógico de las Direcciones de Nivel Inicial y Centros Educativos de Primera Infancia.'
  },
  carogomez: {
    name: 'Prof. Esp. Carolina Gómez',
    role: 'Docente Taller 5 · TIC',
    taller: 'Módulo III · Taller 5: Innovación Pedagógica y Cultura Digital',
    photo: 'images/carogomez.png',
    initials: null,
    bio: 'Profesora en Ciencias de la Educación. Especialista en Educación y Nuevas Tecnologías. Diplomada en Cultura Digital. Docente de nivel superior dedicada a la formación docente, postítulos y posgrados relacionados con la Tecnología Educativa. Investiga en Proyectos SIIP relacionados con entornos y escenarios virtuales de enseñanza y aprendizaje en el ámbito universitario. Asesora Pedagógica y Coordinadora del equipo pedagógico de diseño y producción de escenarios virtuales de aprendizaje. Autora de materiales didácticos.'
  }
};

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== MENÚ MOBILE =====
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== ACTIVE NAV LINK =====
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 130) current = s.id;
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

// ===== MODAL =====
const overlay      = document.getElementById('modalOverlay');
const modalBox     = document.getElementById('modalBox');
const modalClose   = document.getElementById('modalClose');
const modalContent = document.getElementById('modalContent');

function openModal(html) {
  modalContent.innerHTML = html;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  modalBox.scrollTop = 0;
}
function closeModal() {
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}
modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ===== RENDER MODAL: MÓDULO / TALLER =====
function renderModuloModal(d) {
  const contenidosHTML = d.contenidos.map(c => `<li>${c}</li>`).join('');
  return `
    <div class="modal-mod-stripe" style="background:${d.stripe}"></div>
    <div class="modal-mod-header">
      <div class="modal-mod-tag">${d.tag}</div>
      <h2>${d.title}</h2>
      ${d.subtitle ? `<p style="color:var(--gray);font-size:0.9rem;margin-top:0.3rem">${d.subtitle}</p>` : ''}
      <div class="modal-mod-meta">
        <span class="modal-meta-chip">👩‍🏫 ${d.responsables}</span>
        <span class="modal-meta-chip">⏱️ ${d.horas}</span>
      </div>
    </div>
    <div class="modal-section">
      <div class="modal-section-label">Descripción</div>
      <p>${d.desc}</p>
    </div>
    <div class="modal-section">
      <div class="modal-section-label">Contenidos</div>
      <ul>${contenidosHTML}</ul>
    </div>
  `;
}

// ===== RENDER MODAL: DOCENTE =====
function renderTeacherModal(t) {
  const extraClass = t.photoClass ? ` ${t.photoClass}` : '';
  const photoHTML = t.photo
    ? `<img class="modal-teacher-photo${extraClass}" src="${t.photo}" alt="${t.name}" />`
    : `<div class="modal-teacher-initials">${t.initials}</div>`;
  return `
    <div class="modal-teacher-header">
      ${photoHTML}
      <div class="modal-teacher-title">
        <h2>${t.name}</h2>
        <p class="modal-teacher-role">${t.role}</p>
      </div>
    </div>
    <div class="modal-section">
      <div class="modal-section-label">Módulo / Taller</div>
      <p>${t.taller}</p>
    </div>
    <div class="modal-section">
      <div class="modal-section-label">Trayectoria</div>
      <p>${t.bio}</p>
    </div>
  `;
}

// ===== CLICK: MÓDULOS Y TALLERES =====
document.querySelectorAll('[data-modal]').forEach(el => {
  el.addEventListener('click', () => {
    const key = el.dataset.modal;
    const d   = modalData[key];
    if (!d) return;
    openModal(renderModuloModal(d));
  });
});

// ===== CLICK: DOCENTES =====
document.querySelectorAll('[data-teacher]').forEach(card => {
  card.addEventListener('click', () => {
    const key = card.dataset.teacher;
    const t   = teachersData[key];
    if (!t) return;
    openModal(renderTeacherModal(t));
  });
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal');
const observer  = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 70);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
revealEls.forEach(el => observer.observe(el));
