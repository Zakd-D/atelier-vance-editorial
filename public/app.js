(() => {
  const TREATMENTS = {
    odontologia: {
      EN: [
        'Invisible Orthodontics',
        'Aesthetic Dentistry (Veneers & Whitening)',
        'Digital Smile Design (DSD)',
        'Professional Prophylaxis'
      ],
      ES: [
        'Ortodoncia Invisible',
        'Estética Dental (Carillas & Blanqueamiento)',
        'Diseño de Sonrisa Digital (DSD)',
        'Profilaxis Profesional'
      ],
      DE: [
        'Unsichtbare Kieferorthopädie',
        'Zahnästhetik (Veneers & Bleaching)',
        'Digital Smile Design (DSD)',
        'Professionelle Prophylaxe'
      ],
      IT: [
        'Ortodonzia Invisibile',
        'Estetica Dentale (Faccette & Sbiancamento)',
        'Digital Smile Design (DSD)',
        'Profilassi Professionale'
      ]
    },
    medicina_estetica: {
      EN: [
        'Orofacial Harmonization',
        'Light & Laser Therapy',
        'Collagen Biostimulation',
        'Regenerative Medicine (PRP)'
      ],
      ES: [
        'Armonización Orofacial',
        'Terapia de Luz y Láser',
        'Bioestimulación de Colágeno',
        'Medicina Regenerativa (PRP)'
      ],
      DE: [
        'Orofazio-Ästhetische Harmonisierung',
        'Licht- & Lasertherapie',
        'Kollagen-Biostimulation',
        'Regenerative Medizin (PRP)'
      ],
      IT: [
        'Armonizzazione Orofacciale',
        'Terapia della Luce e Laser',
        'Biostimolazione del Collagene',
        'Medicina Rigenerativa (PRP)'
      ]
    }
  };

  const I18N = {
    EN: {
      skip: 'Skip to content',
      lang_other: 'Other',
      nav_dentistry: 'Dentistry',
      nav_aesthetics: 'Aesthetic Medicine',
      nav_about: 'About',
      nav_booking: 'Booking',
      nav_contact: 'Contact',
      nav_cta: 'Book',
      hero_eyebrow: '00 / SWISS REGENERATIVE MEDICINE & AESTHETIC DENTISTRY',
      hero_title_html: 'Regenerate,<br /><em>Harmonize</em> &amp;<br />Revitalize.',
      hero_lead:
        'Boutique clinical practice in Altstetten, Zürich. Two distinct disciplines delivered with Swiss precision, clinical rigor, and quietly transformative aesthetics.',
      unit_dentistry: 'Aesthetic Dentistry',
      unit_dentistry_sub: 'Invisible aligners · Veneers · DSD',
      unit_aesthetics: 'Aesthetic Medicine & Laser',
      unit_aesthetics_sub: 'Harmonization · Laser · Biostimulation · PRP',
      hero_cta: 'Book consultation',
      hero_note: 'Consultations in English, German, Spanish & Italian',
      val_1_title: 'Science',
      val_1_desc: 'Protocols grounded in clinical evidence and digital diagnostics.',
      val_2_title: 'Precision',
      val_2_desc: 'Millimeter-accurate planning tailored to individual anatomy.',
      val_3_title: 'Regeneration',
      val_3_desc: 'Biological tissue stimulation respecting natural equilibrium.',
      val_4_title: 'Harmony',
      val_4_desc: 'Subtle, proportionate outcomes free of artificial excess.',
      val_5_title: 'Excellence',
      val_5_desc: 'Swiss standards of safety, privacy, and continuity of care.',
      dent_eyebrow: 'UNIT I / DEDICATED SPACE',
      dent_title_html: 'Aesthetic <em>Dentistry</em>',
      dent_intro:
        'A clinical space dedicated exclusively to dental health, function, and architecture. Every case is digitally planned before intervention, prioritizing conservation and natural aesthetics.',
      dent_t1_title: 'Invisible Orthodontics',
      dent_t1_desc: '3D-planned transparent aligners designed to correct alignment and bite with complete discretion.',
      dent_t2_title: 'Aesthetic Dentistry',
      dent_t2_desc: 'Ultra-thin ceramic veneers and precision clinical whitening with Swiss biomaterials.',
      dent_t3_title: 'Digital Smile Design (DSD)',
      dent_t3_desc: 'Facial and dental digital simulation with mockups to validate proportions before treatment.',
      dent_t4_title: 'Professional Prophylaxis',
      dent_t4_desc: 'Guided biofilm therapy and gentle preventive periodontal maintenance.',
      dent_cta: 'Book dental consultation →',
      aes_eyebrow: 'UNIT II / DEDICATED SPACE',
      aes_title_html: 'Aesthetic Medicine <em>&amp; Laser</em>',
      aes_intro:
        'Regenerative medical discipline focused on skin quality, cellular biostimulation, and orofacial balance — completely separated from the dental practice.',
      aes_t1_title: 'Orofacial Harmonization',
      aes_t1_desc: 'High-purity injectables guided by anatomical precision to restore natural structure and vitality.',
      aes_t2_title: 'Light & Laser Therapy',
      aes_t2_desc: 'Advanced photonic platforms for texture, luminosity, pigmentation, and controlled dermal renewal.',
      aes_t3_title: 'Collagen Biostimulation',
      aes_t3_desc: 'Progressive activation of endogenous collagen for lasting firmness without artificial volume.',
      aes_t4_title: 'Regenerative Medicine (PRP)',
      aes_t4_desc: 'Autologous platelet-rich plasma for cellular revitalization and tissue quality.',
      aes_cta: 'Book aesthetic consultation →',
      about_eyebrow: '03 / CLINICAL DIRECTION',
      about_title_html: 'Dr. Elena <em>Vance</em>',
      about_p1:
        'Dental surgeon and regenerative aesthetic medicine specialist with international clinical experience across Spain and Switzerland. Her practice in Altstetten combines applied research, photonic technology, and an editorial sensibility toward facial and dental harmony.',
      about_p2:
        'Every patient receives an unhurried, discreet diagnosis in their preferred language under strict Swiss safety and medical confidentiality standards (FADP).',
      cred_1_k: 'Location',
      cred_2_k: 'Background',
      cred_2_v: 'Clinical Doctorate · Spain & Switzerland',
      cred_3_k: 'Languages',
      book_eyebrow: '04 / ONLINE BOOKING',
      book_title_html: 'Reserve in <em>four steps</em>',
      book_intro:
        'Select your clinical unit, treatment, and real-time availability. Your reservation is stored securely in our clinical database.',
      step_1: 'Select clinical unit',
      step_2: 'Select treatment',
      step_3: 'Date & available time',
      step_4: 'Patient details',
      label_treatment: 'Treatment',
      label_specialist: 'Specialist',
      label_date: 'Date',
      label_time: 'Available slots (CET / Zürich)',
      label_name: 'Full name',
      label_email: 'Email address',
      label_phone: 'Phone / WhatsApp (optional)',
      label_notes: 'Brief clinical notes (optional)',
      label_consent:
        'I consent to the confidential processing of my data to manage this appointment in accordance with the Swiss Federal Act on Data Protection (FADP).',
      label_consent_short: 'I accept the privacy notice in accordance with Swiss FADP.',
      btn_confirm_booking: 'Confirm reservation',
      contact_eyebrow: '05 / DIRECT CONTACT',
      contact_title_html: 'Inquire with <em>discretion</em>',
      contact_intro:
        'For preliminary questions, international patient coordination, or press inquiries, write directly to the atelier.',
      contact_addr_k: 'Clinic',
      contact_hours_k: 'Hours',
      contact_hours_v: 'Monday to Friday · 09:00 – 18:00 CET',
      label_specialty: 'Area of interest',
      opt_general: 'General inquiry',
      label_message: 'Message',
      btn_send_lead: 'Send inquiry',
      footer_sig: 'Exclusive. Personalized. Unforgettable.',
      err_treatment: 'Please select a treatment.',
      err_date: 'Please select a valid date.',
      err_name: 'Please enter your full name.',
      err_email: 'Please enter a valid email address.',
      err_consent: 'You must accept the privacy policy.',
      err_message: 'Please write a brief inquiry.',
      msg_select_slot: 'Please select an available time slot.',
      msg_booking_ok: 'Appointment confirmed. Reference code:',
      msg_lead_ok: 'Inquiry received. We will respond shortly.'
    },
    ES: {
      skip: 'Saltar al contenido',
      lang_other: 'Otros',
      nav_dentistry: 'Odontología',
      nav_aesthetics: 'Medicina Estética',
      nav_about: 'Sobre Mí',
      nav_booking: 'Agenda',
      nav_contact: 'Contacto',
      nav_cta: 'Reservar',
      hero_eyebrow: '00 / SWISS REGENERATIVE MEDICINE & AESTHETIC DENTISTRY',
      hero_title_html: 'Regenerar,<br /><em>Armonizar</em> &amp;<br />Revitalizar.',
      hero_lead:
        'Práctica clínica boutique en Alstetten, Zürich. Dos disciplinas independientes con precisión suiza, rigor científico y un enfoque silenciosamente transformador.',
      unit_dentistry: 'Odontología Estética',
      unit_dentistry_sub: 'Ortodoncia invisible · Carillas · DSD',
      unit_aesthetics: 'Medicina Estética & Láser',
      unit_aesthetics_sub: 'Armonización · Láser · Bioestimulación · PRP',
      hero_cta: 'Reservar valoración',
      hero_note: 'Atención en Alemán, Español e Italiano',
      val_1_title: 'Ciencia',
      val_1_desc: 'Protocolos respaldados por evidencia clínica y diagnóstico digital.',
      val_2_title: 'Precisión',
      val_2_desc: 'Planificación milimétrica adaptada a la anatomía individual.',
      val_3_title: 'Regeneración',
      val_3_desc: 'Estimulación biológica de tejidos respetando su equilibrio natural.',
      val_4_title: 'Armonía',
      val_4_desc: 'Resultados sutiles, proporcionados y libres de artificio.',
      val_5_title: 'Excelencia',
      val_5_desc: 'Estándares suizos de seguridad, privacidad y seguimiento.',
      dent_eyebrow: 'UNIDAD I / ESPACIO EXCLUSIVO',
      dent_title_html: 'Odontología <em>Estética</em>',
      dent_intro:
        'Un entorno dedicado exclusivamente a la salud, función y arquitectura dental. Cada tratamiento se diseña digitalmente antes de intervenir, priorizando conservación y naturalidad.',
      dent_t1_title: 'Ortodoncia Invisible',
      dent_t1_desc: 'Alineadores transparentes planificados en 3D para corregir mordida y alineación con máxima discreción.',
      dent_t2_title: 'Estética Dental',
      dent_t2_desc: 'Carillas cerámicas ultrafinas y blanqueamiento clínico de precisión con biomateriales suizos.',
      dent_t3_title: 'Diseño de Sonrisa Digital (DSD)',
      dent_t3_desc: 'Simulación facial y dental previa mediante mockups para validar proporciones antes del tratamiento.',
      dent_t4_title: 'Profilaxis Profesional',
      dent_t4_desc: 'Higiene guiada de biofilm y mantenimiento periodontal preventivo sin sensibilidad.',
      dent_cta: 'Reservar valoración odontológica →',
      aes_eyebrow: 'UNIDAD II / ESPACIO EXCLUSIVO',
      aes_title_html: 'Medicina Estética <em>&amp; Láser</em>',
      aes_intro:
        'Disciplina médica regenerativa enfocada en calidad cutánea, bioestimulación celular y equilibrio orofacial. Espacio completamente independiente de la práctica odontológica.',
      aes_t1_title: 'Armonización Orofacial',
      aes_t1_desc: 'Inyectables de alta pureza aplicados con criterio anatómico para restaurar soporte y frescura natural.',
      aes_t2_title: 'Terapia de Luz y Láser',
      aes_t2_desc: 'Plataformas fotónicas avanzadas para textura, luminosidad, discromías y renovación dérmica controlada.',
      aes_t3_title: 'Bioestimulación de Colágeno',
      aes_t3_desc: 'Activación progresiva de colágeno endógeno para firmeza duradera sin volúmenes artificiales.',
      aes_t4_title: 'Medicina Regenerativa (PRP)',
      aes_t4_desc: 'Plasma rico en plaquetas autólogo para revitalización celular, cicatrización y calidad tisular.',
      aes_cta: 'Reservar valoración estética →',
      about_eyebrow: '03 / DIRECCIÓN CLÍNICA',
      about_title_html: 'Dra. Elena <em>Vance</em>',
      about_p1:
        'Médica odontóloga y especialista en medicina estética regenerativa con trayectoria clínica internacional entre España y Suiza. Su práctica en Alstetten integra investigación aplicada, tecnología fotónica y una mirada curatorial sobre la estética facial y dental.',
      about_p2:
        'Cada paciente recibe un diagnóstico sereno y sin prisas, en su propio idioma, bajo estrictos protocolos suizos de seguridad y confidencialidad médica (LPD).',
      cred_1_k: 'Ubicación',
      cred_2_k: 'Trayectoria',
      cred_2_v: 'Doctorado clínico · España & Suiza',
      cred_3_k: 'Idiomas',
      book_eyebrow: '04 / AGENDA EN LÍNEA',
      book_title_html: 'Reserva en <em>cuatro pasos</em>',
      book_intro:
        'Seleccione su unidad clínica, tratamiento y horario disponible en tiempo real. La reserva se registra directamente en nuestra base de datos segura.',
      step_1: 'Seleccione la unidad clínica',
      step_2: 'Seleccione el tratamiento',
      step_3: 'Fecha y horario disponible',
      step_4: 'Datos del paciente',
      label_treatment: 'Tratamiento',
      label_specialist: 'Especialista',
      label_date: 'Fecha',
      label_time: 'Horarios (CET / Zürich)',
      label_name: 'Nombre completo',
      label_email: 'Correo electrónico',
      label_phone: 'Teléfono / WhatsApp (opcional)',
      label_notes: 'Notas clínicas breves (opcional)',
      label_consent:
        'Acepto el tratamiento confidencial de mis datos para gestionar esta cita conforme a la Ley Federal Suiza de Protección de Datos (LPD).',
      label_consent_short: 'Acepto el aviso de privacidad conforme a la LPD Suiza.',
      btn_confirm_booking: 'Confirmar reserva',
      contact_eyebrow: '05 / CONTACTO DIRECTO',
      contact_title_html: 'Conversemos con <em>discreción</em>',
      contact_intro:
        'Para consultas previas, coordinación de pacientes internacionales o solicitudes de prensa, escriba directamente al estudio.',
      contact_addr_k: 'Clínica',
      contact_hours_k: 'Horarios',
      contact_hours_v: 'Lunes a Viernes · 09:00 – 18:00 CET',
      label_specialty: 'Área de interés',
      opt_general: 'Consulta general',
      label_message: 'Mensaje',
      btn_send_lead: 'Enviar consulta',
      footer_sig: 'Exclusivas. Personalizadas. Inolvidables.',
      err_treatment: 'Seleccione un tratamiento.',
      err_date: 'Seleccione una fecha válida.',
      err_name: 'Ingrese su nombre completo.',
      err_email: 'Ingrese un correo electrónico válido.',
      err_consent: 'Debe aceptar la política de privacidad.',
      err_message: 'Escriba brevemente su consulta.',
      msg_select_slot: 'Seleccione un horario disponible.',
      msg_booking_ok: 'Reserva confirmada. Código de referencia:',
      msg_lead_ok: 'Consulta registrada correctamente. Responderemos a la brevedad.'
    },
    DE: {
      skip: 'Zum Inhalt springen',
      lang_other: 'Weitere',
      nav_dentistry: 'Zahnästhetik',
      nav_aesthetics: 'Ästhetische Medizin',
      nav_about: 'Über Mich',
      nav_booking: 'Termin',
      nav_contact: 'Kontakt',
      nav_cta: 'Termin buchen',
      hero_eyebrow: '00 / SWISS REGENERATIVE MEDICINE & AESTHETIC DENTISTRY',
      hero_title_html: 'Regenerieren,<br /><em>Harmonisieren</em> &amp;<br />Revitalisieren.',
      hero_lead:
        'Boutique-Praxis in Zürich-Altstetten. Zwei klar getrennte Fachbereiche mit Schweizer Präzision, wissenschaftlicher Evidenz und ruhiger, nachhaltiger Ästhetik.',
      unit_dentistry: 'Ästhetische Zahnmedizin',
      unit_dentistry_sub: 'Unsichtbare Aligner · Veneers · DSD',
      unit_aesthetics: 'Ästhetische Medizin & Laser',
      unit_aesthetics_sub: 'Harmonisierung · Laser · Biostimulation · PRP',
      hero_cta: 'Erstberatung buchen',
      hero_note: 'Beratung auf Deutsch, Spanisch & Italienisch',
      val_1_title: 'Wissenschaft',
      val_1_desc: 'Evidenzbasierte Protokolle und digitale Diagnostik.',
      val_2_title: 'Präzision',
      val_2_desc: 'Millimetergenaue Planung für Ihre individuelle Anatomie.',
      val_3_title: 'Regeneration',
      val_3_desc: 'Biologische Gewebestimulation im Einklang mit der Natur.',
      val_4_title: 'Harmonie',
      val_4_desc: 'Subtile, proportionierte Ergebnisse ohne Künstlichkeit.',
      val_5_title: 'Exzellenz',
      val_5_desc: 'Schweizer Standards für Sicherheit und Datenschutz (nDSG).',
      dent_eyebrow: 'FACHBEREICH I / EIGENER RAUM',
      dent_title_html: 'Ästhetische <em>Zahnmedizin</em>',
      dent_intro:
        'Ein eigener klinischer Bereich ausschließlich für Zahngesundheit, Funktion und dentale Architektur. Jede Behandlung wird vorab digital geplant.',
      dent_t1_title: 'Unsichtbare Kieferorthopädie',
      dent_t1_desc: '3D-geplante transparente Aligner für diskrete und präzise Zahnkorrekturen.',
      dent_t2_title: 'Zahnästhetik',
      dent_t2_desc: 'Hauchdünne Keramik-Veneers und schonendes klinisches Bleaching.',
      dent_t3_title: 'Digital Smile Design (DSD)',
      dent_t3_desc: 'Digitale Simulation und Mockups zur Vorschau vor Beginn der Behandlung.',
      dent_t4_title: 'Professionelle Prophylaxe',
      dent_t4_desc: 'Geführte Biofilm-Therapie und schmerzfreie präventive Pflege.',
      dent_cta: 'Zahnästhetik-Beratung buchen →',
      aes_eyebrow: 'FACHBEREICH II / EIGENER RAUM',
      aes_title_html: 'Ästhetische Medizin <em>&amp; Laser</em>',
      aes_intro:
        'Regenerative ästhetische Medizin mit Fokus auf Hautqualität, Biostimulation und Gesichtsharmonie — vollständig getrennt von der Zahnmedizin.',
      aes_t1_title: 'Orofazio-Ästhetische Harmonisierung',
      aes_t1_desc: 'Hochreine Präparate nach anatomischen Kriterien für natürliche Frische.',
      aes_t2_title: 'Licht- & Lasertherapie',
      aes_t2_desc: 'Moderne Photonik für Hautstruktur, Ausstrahlung und gezielte Regeneration.',
      aes_t3_title: 'Kollagen-Biostimulation',
      aes_t3_desc: 'Aktivierung der körpereigenen Kollagensynthese für langfristige Spannkraft.',
      aes_t4_title: 'Regenerative Medizin (PRP)',
      aes_t4_desc: 'Autologes plättchenreiches Plasma zur zellulären Revitalisierung.',
      aes_cta: 'Ästhetik-Beratung buchen →',
      about_eyebrow: '03 / KLINISCHE LEITUNG',
      about_title_html: 'Dr. Elena <em>Vance</em>',
      about_p1:
        'Fachzahnärztin und Spezialistin für regenerative ästhetische Medizin mit internationaler Erfahrung in Spanien und der Schweiz.',
      about_p2:
        'Jeder Patient erhält eine ruhige, persönliche Diagnostik in seiner Sprache nach strengen Schweizer Sicherheits- und Datenschutzstandards (nDSG).',
      cred_1_k: 'Standort',
      cred_2_k: 'Werdegang',
      cred_2_v: 'Klinische Promotion · Spanien & Schweiz',
      cred_3_k: 'Sprachen',
      book_eyebrow: '04 / ONLINE-TERMINVERGABE',
      book_title_html: 'Termin in <em>vier Schritten</em>',
      book_intro:
        'Wählen Sie Fachbereich, Behandlung und freien Termin in Echtzeit. Ihre Buchung wird direkt sicher gespeichert.',
      step_1: 'Fachbereich wählen',
      step_2: 'Behandlung wählen',
      step_3: 'Datum & Uhrzeit',
      step_4: 'Patientendaten',
      label_treatment: 'Behandlung',
      label_specialist: 'Spezialistin',
      label_date: 'Datum',
      label_time: 'Verfügbare Zeiten (CET / Zürich)',
      label_name: 'Vollständiger Name',
      label_email: 'E-Mail-Adresse',
      label_phone: 'Telefon / WhatsApp (optional)',
      label_notes: 'Kurze klinische Notiz (optional)',
      label_consent:
        'Ich stimme der vertraulichen Verarbeitung meiner Daten gemäß dem Schweizer Datenschutzgesetz (nDSG) zu.',
      label_consent_short: 'Ich akzeptiere die Datenschutzerklärung gemäß nDSG.',
      btn_confirm_booking: 'Termin bestätigen',
      contact_eyebrow: '05 / DIREKTKONTAKT',
      contact_title_html: 'Diskrete <em>Beratung</em>',
      contact_intro:
        'Für Vorabfragen oder internationale Terminvereinbarungen schreiben Sie uns direkt.',
      contact_addr_k: 'Praxis',
      contact_hours_k: 'Öffnungszeiten',
      contact_hours_v: 'Montag bis Freitag · 09:00 – 18:00 CET',
      label_specialty: 'Interessensbereich',
      opt_general: 'Allgemeine Anfrage',
      label_message: 'Nachricht',
      btn_send_lead: 'Anfrage senden',
      footer_sig: 'Exklusiv. Persönlich. Unvergesslich.',
      err_treatment: 'Bitte wählen Sie eine Behandlung.',
      err_date: 'Bitte wählen Sie ein gültiges Datum.',
      err_name: 'Bitte geben Sie Ihren Namen ein.',
      err_email: 'Bitte geben Sie eine gültige E-Mail ein.',
      err_consent: 'Bitte akzeptieren Sie die Datenschutzerklärung.',
      err_message: 'Bitte beschreiben Sie kurz Ihr Anliegen.',
      msg_select_slot: 'Bitte wählen Sie eine Uhrzeit.',
      msg_booking_ok: 'Termin bestätigt. Referenzcode:',
      msg_lead_ok: 'Anfrage erfolgreich übermittelt. Wir melden uns in Kürze.'
    },
    IT: {
      skip: 'Vai al contenuto',
      lang_other: 'Altre',
      nav_dentistry: 'Odontoiatria',
      nav_aesthetics: 'Medicina Estetica',
      nav_about: 'Chi Sono',
      nav_booking: 'Agenda',
      nav_contact: 'Contatti',
      nav_cta: 'Prenota',
      hero_eyebrow: '00 / SWISS REGENERATIVE MEDICINE & AESTHETIC DENTISTRY',
      hero_title_html: 'Rigenerare,<br /><em>Armonizzare</em> &amp;<br />Rivitalizzare.',
      hero_lead:
        'Studio clinico boutique a Zurigo Altstetten. Due discipline separate con precisione svizzera, rigore scientifico ed estetica naturale.',
      unit_dentistry: 'Odontoiatria Estetica',
      unit_dentistry_sub: 'Ortodonzia invisibile · Faccette · DSD',
      unit_aesthetics: 'Medicina Estetica & Laser',
      unit_aesthetics_sub: 'Armonizzazione · Laser · Biostimolazione · PRP',
      hero_cta: 'Prenota valutazione',
      hero_note: 'Consulenze in Tedesco, Spagnolo e Italiano',
      val_1_title: 'Scienza',
      val_1_desc: 'Protocolli basati su evidenze cliniche e diagnostica digitale.',
      val_2_title: 'Precisione',
      val_2_desc: 'Pianificazione millimetrica su misura della tua anatomia.',
      val_3_title: 'Rigenerazione',
      val_3_desc: 'Stimolazione biologica nel rispetto dell’equilibrio naturale.',
      val_4_title: 'Armonia',
      val_4_desc: 'Risultati sottili, proporzionati e privi di eccessi.',
      val_5_title: 'Eccellenza',
      val_5_desc: 'Standard svizzeri di sicurezza e riservatezza (LPD).',
      dent_eyebrow: 'UNITÀ I / SPAZIO DEDICATO',
      dent_title_html: 'Odontoiatria <em>Estetica</em>',
      dent_intro:
        'Uno spazio dedicato esclusivamente alla salute, funzione e architettura del sorriso, progettato digitalmente prima di ogni intervento.',
      dent_t1_title: 'Ortodonzia Invisibile',
      dent_t1_desc: 'Allineatori trasparenti progettati in 3D per correggere il sorriso con discrezione.',
      dent_t2_title: 'Estetica Dentale',
      dent_t2_desc: 'Faccette in ceramica ultrasottili e sbiancamento clinico di precisione.',
      dent_t3_title: 'Digital Smile Design (DSD)',
      dent_t3_desc: 'Simulazione digitale e mockup per verificare le proporzioni in anticipo.',
      dent_t4_title: 'Profilassi Professionale',
      dent_t4_desc: 'Igiene guidata del biofilm e prevenzione parodontale delicata.',
      dent_cta: 'Prenota valutazione odontoiatrica →',
      aes_eyebrow: 'UNITÀ II / SPAZIO DEDICATO',
      aes_title_html: 'Medicina Estetica <em>&amp; Laser</em>',
      aes_intro:
        'Medicina rigenerativa dedicata alla qualità cutanea, alla biostimolazione e all’equilibrio del viso, completamente separata dall’area dentale.',
      aes_t1_title: 'Armonizzazione Orofacciale',
      aes_t1_desc: 'Trattamenti iniettivi ad alta purezza per un aspetto fresco e naturale.',
      aes_t2_title: 'Terapia della Luce e Laser',
      aes_t2_desc: 'Tecnologie fotoniche avanzate per texture, luminosità e rinnovamento dermico.',
      aes_t3_title: 'Biostimolazione del Collagene',
      aes_t3_desc: 'Attivazione progressiva del collagene endogeno per tonicità duratura.',
      aes_t4_title: 'Medicina Rigenerativa (PRP)',
      aes_t4_desc: 'Plasma ricco di piastrine autologo per la rivitalizzazione cellulare.',
      aes_cta: 'Prenota valutazione estetica →',
      about_eyebrow: '03 / DIREZIONE CLINICA',
      about_title_html: 'Dott.ssa Elena <em>Vance</em>',
      about_p1:
        'Odontoiatra e specialista in medicina estetica rigenerativa con percorso clinico internazionale tra Spagna e Svizzera.',
      about_p2:
        'Ogni paziente riceve una valutazione serena nella propria lingua secondo rigorosi protocolli svizzeri di privacy (LPD).',
      cred_1_k: 'Sede',
      cred_2_k: 'Percorso',
      cred_2_v: 'Dottorato clinico · Spagna & Svizzera',
      cred_3_k: 'Lingue',
      book_eyebrow: '04 / AGENDA ONLINE',
      book_title_html: 'Prenota in <em>quattro passi</em>',
      book_intro:
        'Seleziona unità clinica, trattamento e fascia oraria in tempo reale.',
      step_1: 'Seleziona l’unità clinica',
      step_2: 'Seleziona il trattamento',
      step_3: 'Data e orario disponibile',
      step_4: 'Dati del paziente',
      label_treatment: 'Trattamento',
      label_specialist: 'Specialista',
      label_date: 'Data',
      label_time: 'Orari disponibili (CET / Zurigo)',
      label_name: 'Nome e cognome',
      label_email: 'Indirizzo email',
      label_phone: 'Telefono / WhatsApp (opzionale)',
      label_notes: 'Brevi note cliniche (opzionale)',
      label_consent:
        'Acconsento al trattamento riservato dei miei dati ai sensi della Legge federale svizzera sulla protezione dei dati (LPD).',
      label_consent_short: 'Accetto l’informativa sulla privacy secondo la LPD svizzera.',
      btn_confirm_booking: 'Conferma prenotazione',
      contact_eyebrow: '05 / CONTATTO DIRETTO',
      contact_title_html: 'Parliamone con <em>discrezione</em>',
      contact_intro:
        'Per domande preliminari o coordinamento pazienti internazionali, scrivi direttamente allo studio.',
      contact_addr_k: 'Studio',
      contact_hours_k: 'Orari',
      contact_hours_v: 'Lunedì – Venerdì · 09:00 – 18:00 CET',
      label_specialty: 'Area di interesse',
      opt_general: 'Richiesta generale',
      label_message: 'Messaggio',
      btn_send_lead: 'Invia richiesta',
      footer_sig: 'Esclusive. Personalizzate. Indimenticabili.',
      err_treatment: 'Seleziona un trattamento.',
      err_date: 'Seleziona una data valida.',
      err_name: 'Inserisci nome e cognome.',
      err_email: 'Inserisci un indirizzo email valido.',
      err_consent: 'Devi accettare l’informativa sulla privacy.',
      err_message: 'Scrivi brevemente la tua richiesta.',
      msg_select_slot: 'Seleziona un orario disponibile.',
      msg_booking_ok: 'Prenotazione confermata. Codice di riferimento:',
      msg_lead_ok: 'Richiesta registrata correttamente. Risponderemo al più presto.'
    }
  };

  let currentLang = 'EN';

  // --- Accessible Error Announcement synced with :user-invalid (Modern Web Guidance) ---
  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);

  let announceTimer;
  let announcedField;
  const flagged = new WeakSet();
  const announced = new WeakSet();

  function linkError(el, shown) {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  }

  function announceError(el) {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${el.labels[0].textContent.trim()}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + error.textContent.trim();
    }, 500);
  }

  function syncAria(el, shouldAnnounce = false) {
    if (!el.matches?.('input, select, textarea')) return;
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const invalid = supportsUserInvalid
      ? el.matches(':user-invalid')
      : el.classList.contains('user-invalid-fallback');

    if (invalid) {
      if (shouldAnnounce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  }

  document.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));
  document.addEventListener('blur', (e) => syncAria(e.target, true), true);
  document.addEventListener('input', (e) => {
    if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
  });
  document.addEventListener('change', (e) => syncAria(e.target, true), true);
  document.addEventListener(
    'invalid',
    (e) => {
      announced.add(e.target);
      syncAria(e.target);
    },
    true
  );

  // --- Language Switcher ---
  const langMenu = document.getElementById('lang-menu');

  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : 'EN';
    document.documentElement.lang = currentLang.toLowerCase();
    const dict = I18N[currentLang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (!dict[key]) return;
      if (key.endsWith('_html')) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (langMenu) {
      langMenu.removeAttribute('open');
    }

    populateTreatments();
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  document.addEventListener('click', (e) => {
    if (langMenu && langMenu.hasAttribute('open') && !langMenu.contains(e.target)) {
      langMenu.removeAttribute('open');
    }
  });

  // --- 4-Step Booking Logic ---
  const bookingForm = document.getElementById('booking-form');
  const treatmentSelect = document.getElementById('booking-treatment');
  const dateInput = document.getElementById('booking-date');
  const timeInput = document.getElementById('booking-time');
  const slotsGrid = document.getElementById('slots-grid');
  const bookingFeedback = document.getElementById('booking-feedback');

  function getSelectedUnit() {
    return bookingForm.querySelector('input[name="unit"]:checked')?.value || 'odontologia';
  }

  function populateTreatments() {
    const unit = getSelectedUnit();
    const items = TREATMENTS[unit][currentLang] || TREATMENTS[unit].EN;
    treatmentSelect.innerHTML = '';
    items.forEach((name) => {
      const opt = document.createElement('option');
      opt.value = name;
      opt.textContent = name;
      treatmentSelect.appendChild(opt);
    });
  }

  function getDefaultDate() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    if (d.getDay() === 6) d.setDate(d.getDate() + 2);
    return d.toISOString().slice(0, 10);
  }

  async function loadAvailability() {
    const unit = getSelectedUnit();
    const date = dateInput.value;
    if (!date) return;

    timeInput.value = '';
    slotsGrid.innerHTML = '<span class="hero-note">...</span>';

    try {
      const res = await fetch(`/api/availability?unit=${encodeURIComponent(unit)}&date=${encodeURIComponent(date)}`);
      const data = await res.json();
      slotsGrid.innerHTML = '';

      (data.slots || []).forEach((slot) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'slot-btn';
        btn.textContent = slot.time;
        btn.disabled = !slot.available;
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', 'false');

        btn.addEventListener('click', () => {
          slotsGrid.querySelectorAll('.slot-btn').forEach((b) => {
            b.classList.remove('is-selected');
            b.setAttribute('aria-checked', 'false');
          });
          btn.classList.add('is-selected');
          btn.setAttribute('aria-checked', 'true');
          timeInput.value = slot.time;
        });

        slotsGrid.appendChild(btn);
      });
    } catch (_err) {
      slotsGrid.innerHTML = '<span class="error-msg" style="display:block">Error cargando horarios.</span>';
    }
  }

  bookingForm.querySelectorAll('input[name="unit"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      populateTreatments();
      loadAvailability();
    });
  });

  dateInput.min = new Date().toISOString().slice(0, 10);
  dateInput.value = getDefaultDate();
  dateInput.addEventListener('change', loadAvailability);

  document.querySelectorAll('.preselect-unit').forEach((btn) => {
    btn.addEventListener('click', () => {
      const unit = btn.dataset.unit;
      const radio = bookingForm.querySelector(`input[name="unit"][value="${unit}"]`);
      if (radio) {
        radio.checked = true;
        populateTreatments();
        loadAvailability();
      }
      document.getElementById('agenda').scrollIntoView({ behavior: 'smooth' });
    });
  });

  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    bookingFeedback.textContent = '';
    bookingFeedback.className = 'form-feedback';

    const dict = I18N[currentLang];
    if (!bookingForm.checkValidity()) {
      const firstInvalid = bookingForm.querySelector(':invalid');
      if (firstInvalid) {
        firstInvalid.classList.add('user-invalid-fallback');
        syncAria(firstInvalid);
        firstInvalid.focus();
      }
      return;
    }

    if (!timeInput.value) {
      bookingFeedback.textContent = dict.msg_select_slot;
      bookingFeedback.classList.add('is-err');
      return;
    }

    const submitBtn = document.getElementById('booking-submit');
    submitBtn.disabled = true;

    try {
      const payload = {
        unit: getSelectedUnit(),
        treatment: treatmentSelect.value,
        specialist: document.getElementById('booking-specialist').value,
        appointment_date: dateInput.value,
        appointment_time: timeInput.value,
        patient_name: document.getElementById('patient-name').value.trim(),
        patient_email: document.getElementById('patient-email').value.trim(),
        patient_phone: document.getElementById('patient-phone').value.trim(),
        notes: document.getElementById('patient-notes').value.trim(),
        language: currentLang,
        privacy_consent: document.getElementById('booking-consent').checked
      };

      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (!res.ok) {
        bookingFeedback.textContent = data.error || 'Error al registrar la reserva.';
        bookingFeedback.classList.add('is-err');
        return;
      }

      bookingFeedback.textContent = `${dict.msg_booking_ok} ${data.appointment.reference_code} (${data.appointment.appointment_date} · ${data.appointment.appointment_time})`;
      bookingFeedback.classList.add('is-ok');
      bookingForm.reset();
      dateInput.value = getDefaultDate();
      populateTreatments();
      loadAvailability();
    } catch (_err) {
      bookingFeedback.textContent = 'Error de conexión con el servidor.';
      bookingFeedback.classList.add('is-err');
    } finally {
      submitBtn.disabled = false;
    }
  });

  // --- Contact Lead Form ---
  const contactForm = document.getElementById('contact-form');
  const leadFeedback = document.getElementById('lead-feedback');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    leadFeedback.textContent = '';
    leadFeedback.className = 'form-feedback';

    const dict = I18N[currentLang];
    if (!contactForm.checkValidity()) {
      const firstInvalid = contactForm.querySelector(':invalid');
      if (firstInvalid) {
        firstInvalid.classList.add('user-invalid-fallback');
        syncAria(firstInvalid);
        firstInvalid.focus();
      }
      return;
    }

    const submitBtn = document.getElementById('lead-submit');
    submitBtn.disabled = true;

    try {
      const payload = {
        full_name: document.getElementById('lead-name').value.trim(),
        email: document.getElementById('lead-email').value.trim(),
        specialty: document.getElementById('lead-specialty').value,
        message: document.getElementById('lead-message').value.trim(),
        language: currentLang,
        privacy_consent: document.getElementById('lead-consent').checked
      };

      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (!res.ok) {
        leadFeedback.textContent = data.error || 'Error al enviar la consulta.';
        leadFeedback.classList.add('is-err');
        return;
      }

      leadFeedback.textContent = dict.msg_lead_ok;
      leadFeedback.classList.add('is-ok');
      contactForm.reset();
    } catch (_err) {
      leadFeedback.textContent = 'Error de conexión con el servidor.';
      leadFeedback.classList.add('is-err');
    } finally {
      submitBtn.disabled = false;
    }
  });

  // Init (English primary)
  applyLanguage('EN');
  loadAvailability();
})();
