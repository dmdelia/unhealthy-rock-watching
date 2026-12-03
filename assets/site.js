(() => {
  const root = document.documentElement;
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');

  const preferredLanguages = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || 'en'];
  const isGerman = preferredLanguages.some((language) => String(language).toLowerCase().startsWith('de'));
  let preference = null;
  try { preference = localStorage.getItem('astrea-language'); } catch (_) { /* storage unavailable */ }
  const lang = preference === 'de' || preference === 'en' ? preference : (isGerman ? 'de' : 'en');
  root.lang = lang;

  const translations = {
    en: {
      jo_figure_note: 'Schematic representation of periodic transit signatures. No observational data.',
      nav_projects: 'Systems',
      nav_about: 'Program',
      menu: 'MENU',
      open_nav: 'Open navigation',
      hero_title: 'Spaceflight.<br>In the making.',
      hero_lead: 'A solo space program based in Germany. Flight hardware and astrophysics software, built by one person.',
      explore: 'Explore systems',
      ic_desc: 'Autonomous stratospheric reentry vehicle hardware testbed for guidance, navigation, control and recovery.',
      compute: 'Compute',
      control: 'Control',
      recovery: 'Recovery',
      project_details: 'System details',
      jo_desc: 'A headless exoplanet discovery and validation pipeline built around relative photometry, BLS period searches and automated false-positive checks.',
      data: 'Data',
      method: 'Method',
      output: 'Output',
      roadmap_title: 'From the bench to 40 kilometres',
      arch: 'Architecture and bench',
      drops: 'Drop tests',
      strato: 'Stratosphere',
      pinnacle: 'High altitude',
      phase0copy: 'Flight software, planned sensor fusion and data pipeline. Hardware integration is not yet verified.',
      phase1copy: 'Controlled drops to test flight states, grid fins and recovery.',
      phase2copy: 'Targeting up to about 35 km with the full science payload.',
      phase3copy: 'Targeting about 40 km, in extremely thin atmosphere.',
      why_title: 'Why do this?',
      whycopy: 'ASTREA started as a way to build something real, document the engineering journey and create a body of serious technical work for the next stages of my education. The long-term direction is aerospace engineering and, eventually, the possibility of applying to the European Space Agency.',
      cool: 'And, honestly: because building rockets and hunting exoplanets is fucking cool. XD',
      join_discord: 'Join Discord',
      about_program: 'About the program',
      copyright: '© 2026 ASTREA Solo Space Program',
      ic_index: 'Autonomous flight hardware for guidance, navigation, control, recovery and scientific payload experiments.',
      jo_index: 'Automated exoplanet discovery and validation using space telescope photometry and signal-processing methods.',
      contact_title: 'Technical exchange.',
      contact_copy: 'Questions about ICARUS-RLV and JOANUS, technical feedback and contacts in research and teaching are welcome.',
      contact_independent: 'ASTREA SSP is an independently developed project. There is currently no institutional partnership.',
      about_title: 'One person.<br>One program.',
      about_lead: 'ASTREA Solo Space Program is a single-person aerospace technology and astrophysics research program based in Germany.',
      approach_title: 'Hardware, software and analysis belong to the same system.',
      approach_copy: 'The program focuses on building and testing complete technical loops rather than isolated demonstrations: embedded flight software connects to sensors and actuators; scientific payloads create data; analysis pipelines turn that data into measurable results.',
      program_reason_title: 'A program built to keep going.',
      program_reason_copy: 'ASTREA is meant to grow through systems, experiments, software, failures and iterations. The goal is not to present a finished space mission. The goal is to develop the capability to design, build, test and understand increasingly complex systems over time.',
      cool2: 'And yes: because it is fucking cool.',
      measure: 'MEASURE',
      measure_copy: 'Instrument the system and preserve useful telemetry.',
      verify: 'VERIFY',
      verify_copy: 'Use controlled tests and independent validation wherever possible.',
      iterate: 'ITERATE',
      iterate_copy: 'Use every test to reduce uncertainty in the next design cycle.',
      current_title: 'Current development',
      current_copy: 'ICARUS-RLV is at the architecture and prototype design stage, with bench validation and controlled drop tests planned. JOANUS continues pipeline modularization, validation and data-processing development.',
      view_all: 'All systems',
      close_loop: 'Close the loop',
      ic_long: 'ICARUS is designed as an end-to-end avionics and flight-control testbed. The architecture combines deterministic embedded software on ESP32/FreeRTOS with active attitude and aerodynamic control, telemetry and a return-to-launch concept.',
      avionics: 'AVIONICS',
      avionics_copy: 'Deterministic task scheduling, sensor fusion and hardware interrupt paths.',
      gnc: 'GNC',
      gnc_copy: 'Active control architecture combining RCS and aerodynamic grid-fin actuation.',
      science: 'SCIENCE',
      science_copy: 'Radiation, astrobiology and optical payload concepts create measurable mission data.',
      search_validate: 'Search first.<br>Then check.',
      jo_long: 'JOANUS processes public space-telescope photometry with a relative-first approach, searches for periodic transit signatures and exports structured candidate telemetry for further validation.',
      photometry: 'PHOTOMETRY',
      photometry_copy: 'Relative measurements keep the search focused on observable transit depth and periodicity.',
      search: 'SEARCH',
      search_copy: 'Box Least Squares identifies candidate periods across batches of targets.',
      validate: 'VALIDATE',
      validate_copy: 'Odd/even and secondary-event checks help reject common false positives.',
      illustration: 'Illustration',
      m1_link: 'View avionics',
      ic_short: 'Testbed for attitude control and recovery in the stratosphere. Status: concept and prototype, not yet flight-tested.',
      jo_short: 'Searches TESS and Kepler data for exoplanet transits. In development, no confirmed discovery yet.',
      now: 'Current',
      planned: 'Planned',
      long_term: 'Long term',
      research_link: 'Research and education',
      source: 'View source code',
      fit_test: 'Cardboard and fit test'
    },
    de: {
      jo_figure_note: 'Schematische Darstellung periodischer Transit-Signale. Keine echten Messdaten.',
      nav_projects: 'Systeme',
      nav_about: 'Programm',
      menu: 'MENÜ',
      open_nav: 'Navigation öffnen',
      hero_title: 'Raumfahrt.<br>Im Aufbau.',
      hero_lead: 'Ein Solo-Raumfahrtprogramm aus Deutschland. Flughardware und Astrophysik-Software, gebaut von einer Person.',
      explore: 'Systeme ansehen',
      ic_desc: 'Autonomer stratosphärischer Wiedereintritts-Testträger für Führung, Navigation, Regelung und Bergung.',
      compute: 'Rechner',
      control: 'Regelung',
      recovery: 'Bergung',
      project_details: 'Systemdetails',
      jo_desc: 'Eine automatisierte Pipeline zur Entdeckung und Validierung von Exoplaneten auf Basis relativer Photometrie, BLS-Periodensuchen und automatisierter False-Positive-Prüfungen.',
      data: 'Daten',
      method: 'Methode',
      output: 'Ausgabe',
      roadmap_title: 'Vom Labortisch auf 40 Kilometer',
      arch: 'Architektur und Bench',
      drops: 'Falltests',
      strato: 'Stratosphäre',
      pinnacle: 'Höhenflug',
      phase0copy: 'Flugsoftware, geplante Sensorfusion und Datenpipeline. Die Hardwareintegration ist noch nicht nachgewiesen.',
      phase1copy: 'Kontrollierte Abwürfe zur Prüfung von Flugzuständen, Grid Fins und Bergung.',
      phase2copy: 'Zielbereich bis etwa 35 km mit vollständiger wissenschaftlicher Nutzlast.',
      phase3copy: 'Zielbereich etwa 40 km, in extrem dünner Atmosphäre.',
      why_title: 'Warum das Ganze?',
      whycopy: 'ASTREA entstand, um etwas Reales zu bauen, den technischen Weg zu dokumentieren und über die nächsten Stationen meines Bildungswegs hinweg ernsthafte technische Arbeit aufzubauen. Die langfristige Richtung ist Raumfahrttechnik und irgendwann vielleicht eine Bewerbung bei der European Space Agency.',
      cool: 'Und ganz ehrlich: weil Raketen bauen und Exoplaneten jagen fucking geil ist. XD',
      join_discord: 'Discord beitreten',
      about_program: 'Über das Programm',
      copyright: '© 2026 ASTREA Solo Space Program',
      ic_index: 'Autonome Flughardware für Führung, Navigation, Regelung, Bergung und wissenschaftliche Nutzlast-Experimente.',
      jo_index: 'Automatisierte Exoplanetensuche und Validierung mit Weltraumteleskop-Photometrie und Signalverarbeitung.',
      contact_title: 'Fachlicher Austausch.',
      contact_copy: 'Fragen zur Entwicklung von ICARUS-RLV und JOANUS, technische Rückmeldungen und Kontakte zu Forschung und Lehre sind willkommen.',
      contact_independent: 'ASTREA SSP ist derzeit ein unabhängig betriebenes Entwicklungsprojekt. Eine institutionelle Partnerschaft besteht nicht.',
      about_title: 'Eine Person.<br>Ein Programm.',
      about_lead: 'Das ASTREA Solo Space Program ist ein von einer Person entwickeltes Forschungsprogramm für Raumfahrttechnologie und Astrophysik in Deutschland.',
      approach_title: 'Hardware, Software und Analyse gehören zum selben System.',
      approach_copy: 'Der Fokus liegt auf dem Bau und Test vollständiger technischer Kreisläufe statt isolierter Demonstrationen: Eingebettete Flugsoftware verbindet Sensoren und Aktoren; wissenschaftliche Nutzlasten erzeugen Daten; Analysepipelines verwandeln diese Daten in messbare Ergebnisse.',
      program_reason_title: 'Ein Programm, das weiterwachsen soll.',
      program_reason_copy: 'ASTREA soll durch Systeme, Experimente, Software, Fehlschläge und Iterationen wachsen. Das Ziel ist nicht, eine fertige Raumfahrtmission darzustellen. Das Ziel ist, über die Zeit die Fähigkeit aufzubauen, immer komplexere Systeme zu entwerfen, zu bauen, zu testen und zu verstehen.',
      cool2: 'Und ja: weil es fucking geil ist.',
      measure: 'MESSEN',
      measure_copy: 'Das System instrumentieren und verwertbare Telemetrie erhalten.',
      verify: 'VERIFIZIEREN',
      verify_copy: 'Wo möglich kontrollierte Tests und unabhängige Validierung einsetzen.',
      iterate: 'ITERIEREN',
      iterate_copy: 'Jeden Test nutzen, um die Unsicherheit im nächsten Entwicklungszyklus zu reduzieren.',
      current_title: 'Aktuelle Entwicklung',
      current_copy: 'ICARUS-RLV befindet sich in der Architektur- und Prototypenentwicklung. Bench-Validierung und kontrollierte Falltests sind geplant. JOANUS wird bei Modularisierung, Validierung und Datenverarbeitung weiterentwickelt.',
      view_all: 'Alle Systeme',
      close_loop: 'Den Regelkreis schließen',
      ic_long: 'ICARUS ist als Ende-zu-Ende-Testträger für Avionik und Flugregelung ausgelegt. Die Architektur verbindet deterministische Embedded-Software auf ESP32/FreeRTOS mit aktiver Lage- und Aerodynamikregelung, Telemetrie und einem Return-to-Launch-Konzept.',
      avionics: 'AVIONIK',
      avionics_copy: 'Deterministisches Task-Scheduling, Sensorfusion und Hardware-Interrupt-Pfade.',
      gnc: 'GNC',
      gnc_copy: 'Aktive Regelungsarchitektur aus RCS und aerodynamischer Grid-Fin-Steuerung.',
      science: 'WISSENSCHAFT',
      science_copy: 'Strahlungs-, Astrobiologie- und optische Nutzlasten erzeugen messbare Missionsdaten.',
      search_validate: 'Erst suchen.<br>Dann prüfen.',
      jo_long: 'JOANUS verarbeitet öffentliche Photometriedaten von Weltraumteleskopen mit einem Relative-First-Ansatz, sucht nach periodischen Transitsignaturen und exportiert strukturierte Kandidaten-Telemetrie zur weiteren Validierung.',
      photometry: 'PHOTOMETRIE',
      photometry_copy: 'Relative Messungen konzentrieren die Suche auf beobachtbare Transit-Tiefe und Periodizität.',
      search: 'SUCHE',
      search_copy: 'Box Least Squares identifiziert Kandidatenperioden über viele Targets hinweg.',
      validate: 'VALIDIERUNG',
      validate_copy: 'Odd/Even- und Sekundärereignis-Prüfungen helfen dabei, typische False Positives auszusortieren.',
      illustration: 'Illustration',
      m1_link: 'Avionik ansehen',
      ic_short: 'Testträger für Lageregelung und Bergung in der Stratosphäre. Stand: Konzept und Prototyp, noch nicht flugerprobt.',
      jo_short: 'Sucht in TESS- und Kepler-Daten nach Transits von Exoplaneten. In Entwicklung, noch keine bestätigte Entdeckung.',
      now: 'Aktuell',
      planned: 'Geplant',
      long_term: 'Langfristig',
      research_link: 'Forschung und Lehre',
      source: 'Quellcode ansehen',
      fit_test: 'Karton- und Fit-Test'
    }
  };

  // Manual language choice applies to this origin; no tracking is performed.
  const header = document.querySelector('.site-header');
  if (header) {
    const switcher = document.createElement('div');
    switcher.className = 'as-language-switch';
    switcher.setAttribute('role', 'group');
    switcher.setAttribute('aria-label', lang === 'de' ? 'Sprache wählen' : 'Select language');
    for (const code of ['de', 'en']) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = code.toUpperCase();
      button.lang = code;
      button.setAttribute('aria-pressed', String(lang === code));
      button.setAttribute('aria-label', code === 'de' ? 'Deutsch' : 'English');
      button.addEventListener('click', () => {
        try { localStorage.setItem('astrea-language', code); } catch (_) { /* storage unavailable */ }
        document.documentElement.lang = code;
        window.location.reload();
      });
      switcher.appendChild(button);
    }
    header.appendChild(switcher);
  }
  if (lang === 'en' && document.querySelector('.footer') && !document.querySelector('.as-language-note')) {
    const note = document.createElement('p');
    note.className = 'as-language-note';
    note.innerHTML = 'ASTREA currently publishes mainly in German. International visitors are welcome. <a href="https://discord.gg/NRd868Dkj2" target="_blank" rel="noopener noreferrer">Join our Discord community ↗</a>';
    document.querySelector('.footer').append(note);
  }

  // Keyboard users can bypass the shared header on every ASTREA page.
  const mainLandmark = document.querySelector('main');
  if (mainLandmark) {
    mainLandmark.id ||= 'main-content';
    mainLandmark.setAttribute('tabindex','-1');
    const skip = document.createElement('a');
    skip.className = 'as-skip-link';
    skip.href = '#main-content';
    skip.textContent = lang === 'de' ? 'Zum Inhalt springen' : 'Skip to content';
    document.body.prepend(skip);
  }

  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  const titles = {
    privacy: ['Privacy Policy | ASTREA SSP', 'Datenschutzerklärung | ASTREA SSP'],
    impressum: ['Legal Notice | ASTREA SSP', 'Impressum | ASTREA SSP'],
    support: ['Support ASTREA SSP | Hardware & Memberships', 'ASTREA SSP unterstützen | Hardware & Mitgliedschaft'],
    'support-hardware': ['Support ASTREA Hardware | ASTREA SSP', 'Hardware für ASTREA unterstützen | ASTREA SSP'],
    'support-member': ['ASTREA Membership | ASTREA SSP', 'ASTREA Mitgliedschaft | ASTREA SSP'],
    index: ['ASTREA SSP | Independent Space Program', 'ASTREA SSP | Unabhängiges Raumfahrtprogramm'],
    projects: ['Projects & Systems | ASTREA SSP', 'Projekte & Systeme | ASTREA SSP'],
    about: ['About ASTREA SSP | Independent Space Program', 'Über ASTREA SSP | Unabhängiges Raumfahrtprogramm'],
    research: ['Research and Technical Exchange | ASTREA SSP', 'Forschung und fachlicher Austausch | ASTREA SSP'],
    icarus: ['ICARUS-RLV | ASTREA SSP', 'ICARUS-RLV | Flugregelung und Avionik | ASTREA SSP'],
    joanus: ['JOANUS | ASTREA SSP', 'JOANUS | Exoplanetensuche und Datenanalyse | ASTREA SSP']
  };
  const page = document.body.dataset.page;
  if (titles[page]) document.title = titles[page][lang === 'de' ? 1 : 0];

  navToggle?.setAttribute('aria-label', t.open_nav);
  navToggle?.addEventListener('click', () => {
    const open = nav?.classList.toggle('is-open');
    header?.classList.toggle('is-menu', Boolean(open));
    navToggle.setAttribute('aria-expanded', String(Boolean(open)));
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav?.classList.remove('is-open');
    header?.classList.remove('is-menu');
    navToggle?.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav?.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      header?.classList.remove('is-menu');
      navToggle?.setAttribute('aria-expanded','false');
      navToggle?.focus();
    }
  });

  // Header is transparent over imagery and turns solid once the page scrolls.
  const solid = () => header?.classList.toggle('is-solid', window.scrollY > 24);
  window.addEventListener('scroll', solid, { passive: true });
  solid();
})();
