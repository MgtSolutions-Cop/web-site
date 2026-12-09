'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  LuArrowDown,
  LuArrowUpRight,
  LuBriefcase,
  LuBuilding2,
  LuCheck,
  LuChevronDown,
  LuClipboardCheck,
  LuCpu,
  LuExternalLink,
  LuFileSearch,
  LuFileText,
  LuGraduationCap,
  LuLayers,
  LuLibrary,
  LuMessageCircle,
  LuShieldCheck,
} from 'react-icons/lu';
import Iridescence from '@/components/Iridescence';
import styles from './gestion.module.css';

interface InstrumentItem {
  code: string;
  fullName: string;
  category: string;
  whatItSolves: string;
  agnRequirement: string;
  whenNeeded: string;
  deliverable: string;
}

const SERVICES = [
  {
    icon: LuFileSearch,
    pillar: '01 · Instrumentos & Diagnóstico',
    image: '/gestion/diagnostico.jpg',
    imageAlt: 'Consultoría y diagnóstico integral de gestión documental',
    title: 'Consultoría y Diagnóstico Integral',
    description:
      'Evaluamos el estado real de tus depósitos, procesos y nivel de cumplimiento ante la Ley 594 de 2000. Acompañamos Comités Internos de Archivo con criterio técnico.',
    deliverables: [
      'Informe técnico de diagnóstico y brechas',
      'Hoja de ruta por fases y prioridades',
      'Actas y soporte al Comité de Archivo',
    ],
  },
  {
    icon: LuLibrary,
    pillar: '02 · Archivo Físico',
    image: '/gestion/organizacion.jpg',
    imageAlt: 'Organización de archivos físicos y fondos acumulados',
    title: 'Organización de Archivos y Fondos',
    description:
      'Intervenimos archivos de gestión, centrales y fondos acumulados. Aplicamos clasificación, ordenación, depuración, foliación y rotulación bajo norma técnica.',
    deliverables: [
      'Cajas y carpetas rotuladas bajo norma AGN',
      'Formato Único de Inventario (FUID)',
      'Preparación de transferencias primarias y secundarias',
    ],
  },
  {
    icon: LuShieldCheck,
    pillar: '02 · Archivo Físico',
    image: '/gestion/conservacion.jpg',
    imageAlt: 'Conservación preventiva y custodia técnica de archivos',
    title: 'Conservación y Custodia Preventiva',
    description:
      'Identificamos riesgos físicos, biológicos y ambientales en depósitos. Diseñamos estrategias preventivas para proteger la memoria institucional a largo plazo.',
    deliverables: [
      'Diagnóstico de riesgos y condiciones ambientales',
      'Protocolos de limpieza y saneamiento',
      'Adecuación técnica de mobiliario y depósitos',
    ],
  },
  {
    icon: LuCpu,
    pillar: '03 · Digitalización',
    image: '/gestion/digitalizacion.jpg',
    imageAlt: 'Gestión electrónica y digitalización certificada con OCR',
    title: 'Gestión Electrónica y Digitalización',
    description:
      'Llevamos tu archivo físico a entornos digitales consultables en segundos. Digitalización certificada con OCR, metadatos y puente directo hacia sistemas electrónicos.',
    deliverables: [
      'Expedientes digitales PDF/A con OCR',
      'Indexación estructurada por metadatos',
      'Integración opcional con Prometeo y firma electrónica',
    ],
  },
  {
    icon: LuGraduationCap,
    pillar: 'Cultura Archivística',
    image: '/gestion/capacitacion.jpg',
    imageAlt: 'Capacitación práctica al talento humano en gestión documental',
    title: 'Capacitación al Talento Humano',
    description:
      'De nada sirve ordenar el archivo si el día a día vuelve a desordenarlo. Formamos a tu equipo con talleres prácticos enfocados en su operación real.',
    deliverables: [
      'Talleres prácticos de aplicación de TRD y foliación',
      'Buenas prácticas de Ventanilla Única y radicación',
      'Guías rápidas operativas para cada dependencia',
    ],
  },
  {
    icon: LuClipboardCheck,
    pillar: 'Control & Cumplimiento',
    image: '/gestion/auditoria.jpg',
    imageAlt: 'Auditoría interna y preparación ante entes de control',
    title: 'Auditoría y Respuesta a Entes de Control',
    description:
      'Preparamos a tu entidad para visitas de inspección, auditorías internas y requerimientos oficiales, reduciendo hallazgos y planes de mejoramiento críticos.',
    deliverables: [
      'Simulacros y auditorías internas de archivo',
      'Informes ejecutivos de cumplimiento normativo',
      'Acompañamiento técnico ante requerimientos',
    ],
  },
];

const INSTRUMENTS: InstrumentItem[] = [
  {
    code: 'TRD',
    fullName: 'Tablas de Retención Documental',
    category: 'Ciclo vital activo',
    whatItSolves:
      'Define cuánto tiempo debe conservarse cada serie documental en oficina y archivo central, y cuál es su disposición final (conservación total, eliminación o selección).',
    agnRequirement:
      'Obligatorias para entidades públicas y privadas con funciones públicas según la Ley 594 de 2000 y acuerdos vigentes del AGN.',
    whenNeeded:
      'Cuando la entidad nunca las ha aprobado, sufrió cambios en su estructura orgánica o necesita convalidación ante el ente territorial.',
    deliverable:
      'Cuadro de Clasificación (CCD), tablas completas, memoria descriptiva y acompañamiento a convalidación.',
  },
  {
    code: 'TVD',
    fullName: 'Tablas de Valoración Documental',
    category: 'Fondos acumulados',
    whatItSolves:
      'Permite intervenir, organizar y depurar legalmente documentos de vigencias pasadas que se acumularon sin control, liberando espacio físico sin cometer destrucción ilegal.',
    agnRequirement:
      'Único mecanismo legal autorizado por el AGN para eliminar o transferir documentación histórica o de estructuras orgánicas anteriores.',
    whenNeeded:
      'Cuando existen bodegas o depósitos llenos de cajas sin inventario ni criterio claro de qué puede eliminarse.',
    deliverable:
      'Historia institucional, diagnóstico del fondo acumulado, TVD estructurada y plan de transferencias.',
  },
  {
    code: 'PGD',
    fullName: 'Programa de Gestión Documental',
    category: 'Hoja de ruta operativa',
    whatItSolves:
      'Estandariza todos los procesos desde que nace un documento (planeación, producción, trámite, organización, transferencia y disposición final).',
    agnRequirement:
      'Instrumento estratégico exigido por el Decreto 1080 de 2015 y evaluado directamente en mediciones de desempeño institucional como FURAG.',
    whenNeeded:
      'Cuando cada dependencia maneja sus archivos con criterios distintos y faltan políticas claras de radicación y archivo.',
    deliverable:
      'Documento PGD a la medida, cronograma de implementación y formatos estandarizados.',
  },
  {
    code: 'PINAR',
    fullName: 'Plan Institucional de Archivos',
    category: 'Planeación estratégica',
    whatItSolves:
      'Alinea las metas de gestión documental con el plan estratégico y el presupuesto anual de la entidad a corto, mediano y largo plazo.',
    agnRequirement:
      'Instrumento de planeación obligatoria para demostrar continuidad y mejora en auditorías de control interno y entes de vigilancia.',
    whenNeeded:
      'Al formular presupuestos anuales, planes de mejoramiento o estructurar proyectos de modernización documental.',
    deliverable:
      'Mapa de riesgos archivísticos, matriz de proyectos priorizados e indicadores de seguimiento.',
  },
  {
    code: 'SIC',
    fullName: 'Sistema Integrado de Conservación',
    category: 'Protección física y digital',
    whatItSolves:
      'Establece controles ambientales, sanitarios, de almacenamiento y preservación digital para evitar deterioro biológico, humedad o pérdida de soportes.',
    agnRequirement:
      'Requerido por el AGN (Acuerdo 006 de 2014) combinando el Plan de Conservación Documental y el Plan de Preservación Digital a Largo Plazo.',
    whenNeeded:
      'Cuando los depósitos presentan humedad, plagas, hacinamiento o cuando la entidad migra a expedientes electrónicos.',
    deliverable:
      'Diagnóstico de depósitos, protocolos de saneamiento y lineamientos de preservación digital.',
  },
  {
    code: 'MGDA',
    fullName: 'Modelo de Gestión Documental y Administración de Archivos',
    category: 'Madurez institucional',
    whatItSolves:
      'Evalúa el nivel real de madurez archivística de la organización en cinco componentes (estratégico, administración, procesos, tecnológico y cultural).',
    agnRequirement:
      'Marco oficial del AGN para medir avances reales, cerrar brechas de cumplimiento y sustentar mejoras en índices institucionales.',
    whenNeeded:
      'Antes de iniciar una intervención grande o cuando la alta dirección necesita una radiografía ejecutiva de cumplimiento.',
    deliverable:
      'Matriz de autodiagnóstico calificada, mapa de brechas y hoja de ruta priorizada.',
  },
];

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico en Sitio o Virtual',
    subtitle: 'Fase independiente de arranque',
    description:
      'Levantamos volumen documental, estado de conservación, brechas normativas y riesgos reales de forma presencial o remota para entregarte un plan y presupuesto exactos.',
  },
  {
    step: '02',
    title: 'Instrumentos Archivísticos',
    subtitle: 'Marco normativo y planeación',
    description:
      'Elaboramos o actualizamos TRD, TVD, PGD o PINAR alineados con tu estructura orgánica actual y los lineamientos vigentes del AGN.',
  },
  {
    step: '03',
    title: 'Archivo Físico & Digitalización',
    subtitle: 'Ejecución técnica controlada',
    description:
      'Ejecutamos organización física, foliación, inventarios FUID y digitalización certificada con OCR y control de calidad por lote, sin paralizar tus oficinas.',
  },
  {
    step: '04',
    title: 'Entrega, Formación & Continuidad',
    subtitle: 'Sostenibilidad física o digital',
    description:
      'Entregamos actas, inventarios verificables y capacitamos a tu equipo. Si la entidad busca dar el salto digital, conectamos todo directamente a Prometeo.',
  },
];

const SECTORS = [
  {
    icon: LuBuilding2,
    title: 'Entidades Públicas',
    description:
      'Alcaldías, personerías, secretarías y entidades territoriales que requieren cumplir Ley 594, fortalecer indicadores FURAG y responder sin hallazgos a entes de control.',
  },
  {
    icon: LuGraduationCap,
    title: 'Instituciones Educativas',
    description:
      'Colegios, escuelas normales y universidades con alto volumen de historias académicas, actas de grado, pagaduría y contratos que deben conservarse íntegros.',
  },
  {
    icon: LuBriefcase,
    title: 'Sector Privado',
    description:
      'Empresas con alta carga contractual, laboral, contable o regulatoria que necesitan trazabilidad inmediata, reducción de costos de bodegaje y respaldo probatorio.',
  },
];

const FAQS = [
  {
    question: '¿Podemos contratar primero solo el diagnóstico antes de una intervención completa?',
    answer:
      'Sí. Estructuramos nuestros proyectos separando la Fase 1 (Diagnóstico Técnico, en sitio o virtual) de la Fase 2 (Intervención / Implementación). Así tu entidad conoce el volumen exacto, el riesgo real y el presupuesto cerrado antes de comprometer la intervención total.',
  },
  {
    question: '¿Cómo garantizan la confidencialidad y seguridad de documentos sensibles?',
    answer:
      'Operamos bajo estricto cumplimiento de la Ley 1581 de 2012 y el Decreto 1377 de 2013 (Protección de Datos Personales y Habeas Data), la Ley 1712 de 2014 (reserva de información clasificada y pública) y la Ley 594 de 2000. Firmamos acuerdos de confidencialidad (NDA), levantamos actas de entrega y custodia por unidad intervenida y priorizamos la intervención en sitio para evitar traslados innecesarios.',
  },
  {
    question: '¿Intervienen archivos antiguos, desordenados o en mal estado físico?',
    answer:
      'Sí. Atendemos fondos acumulados desde cero: limpieza mecánica, retiro de material metálico, clasificación por dependencias y vigencias, valoración documental (TVD) e inventario FUID listo para auditoría.',
  },
  {
    question: '¿Es obligatorio adquirir el software Prometeo si solo necesito organizar el archivo físico?',
    answer:
      'No es obligatorio. Puedes contratar únicamente consultoría archivística, instrumentos o intervención física. La ventaja es que dejamos tus inventarios y metadatos estructurados para que, si más adelante decides digitalizar o implementar Prometeo, la transición sea inmediata y sin reprocesos.',
  },
];

export default function GestionDocumentalView() {
  const [selectedInstrumentCode, setSelectedInstrumentCode] = useState<string>(INSTRUMENTS[0].code);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const pageRef = useRef<HTMLElement>(null);

  const activeInstrument =
    INSTRUMENTS.find((item) => item.code === selectedInstrumentCode) ?? INSTRUMENTS[0];

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  // Animación elegante y discreta al entrar cada bloque en pantalla
  useEffect(() => {
    const container = pageRef.current;
    if (!container) return;

    const elements = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!elements.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.setAttribute('data-visible', 'true'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main ref={pageRef} className={styles.pageWrapper}>
      {/* =========================================================
          BLOQUE 1: HERO TARJETA GLASS CON DOBLE CTA
         ========================================================= */}
      <section className={styles.heroSection} aria-labelledby="gd-hero-title">
        <div className={`${styles.heroCard} ${styles.reveal}`} data-reveal="true">
          <div className={styles.heroGlowPrimary} aria-hidden="true" />
          <div className={styles.heroGlowSecondary} aria-hidden="true" />

          <div className={styles.heroInner}>
            <div className={styles.heroLeft}>
              <div className={styles.badgeRow}>
                <span className={styles.eyebrowPill}>01 — GESTIÓN DOCUMENTAL INTEGRAL</span>
                <span className={styles.normativePill}>
                  <span className={styles.liveDot} aria-hidden="true" />
                  Ley 594 · Estándares AGN
                </span>
              </div>

              <h1 id="gd-hero-title" className={styles.heroTitle}>
                Blindaje jurídico y orden real para el{' '}
                <span>archivo de tu entidad.</span>
              </h1>

              <p className={styles.heroSubtitle}>
                Unimos exigencia archivística con ingeniería de software. Llevamos tus
                instrumentos normativos, fondos físicos y procesos electrónicos desde el
                caos operativo hasta el cumplimiento total ante el AGN y entes de control.
              </p>

              <div className={styles.heroActions}>
                <Link href="/?service=documental#contacto" className={styles.primaryCta}>
                  Solicitar Diagnóstico
                  <LuArrowUpRight size={18} className={styles.ctaArrow} aria-hidden="true" />
                </Link>

                <a href="#metodologia" className={styles.secondaryCta}>
                  Ver metodología
                  <LuArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <aside className={styles.heroMetricsCard} aria-label="Enfoque clave">
              <span className={styles.metricsLabel}>Qué protegemos en tu operación</span>
              <ul className={styles.metricsList}>
                <li>
                  <strong>1. Instrumentos Normativos</strong>
                  <span>Alineación técnica con Ley General de Archivos, TRD, TVD, PGD y FURAG.</span>
                </li>
                <li>
                  <strong>2. Archivo Físico Controlado</strong>
                  <span>Inventarios FUID verificables, foliación técnica y trazabilidad real.</span>
                </li>
                <li>
                  <strong>3. Digitalización Certificada</strong>
                  <span>Expedientes PDF/A con OCR, metadatos y preservación a largo plazo.</span>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* =========================================================
          BLOQUE 2: DIFERENCIADOR CON HOVER INTERACTIVO (FOCUS MODE)
         ========================================================= */}
      <section
        className={`${styles.sectionBlock} ${styles.reveal}`}
        data-reveal="true"
        aria-labelledby="puente-hibrido-title"
      >
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>NUESTRO DIFERENCIADOR</span>
          <h2 id="puente-hibrido-title" className={styles.sectionTitle}>
            No solo ordenamos papel: construimos un <span>ecosistema auditable.</span>
          </h2>
          <p className={styles.sectionIntro}>
            La mayoría de proveedores o solo intervienen archivos físicos o solo instalan
            software sin criterio archivístico. En MGD Bitforge integramos ambas disciplinas
            bajo una misma metodología.
          </p>
        </div>

        <div className={styles.hybridGrid}>
          {/* Tarjeta 1: Blindaje Normativo */}
          <article className={`${styles.hybridCard} ${styles.hybridAccentCard}`}>
            <div className={styles.hybridIconLight}>
              <LuShieldCheck size={24} aria-hidden="true" />
            </div>
            <span className={styles.hybridKickerLight}>PILAR LEGAL Y TÉCNICO</span>
            <h3 className={styles.hybridTitleLight}>Blindaje Normativo AGN</h3>
            <p className={styles.hybridTextLight}>
              Cada intervención, rotulación, instrumento y acta se ejecuta con sustento
              jurídico para responder con solvencia ante visitas de entes de control,
              Contraloría, Procuraduría y auditorías internas.
            </p>
            <ul className={styles.hybridBulletsLight}>
              <li>
                <LuCheck size={16} aria-hidden="true" />
                Alineación directa con acuerdos vigentes del Archivo General de la Nación
              </li>
              <li>
                <LuCheck size={16} aria-hidden="true" />
                Evidencia técnica para fortalecer resultados en indicadores institucionales
              </li>
            </ul>
          </article>

          {/* Tarjeta 2: Archivo Híbrido (Sin mención a Prometeo) */}
          <article className={`${styles.hybridCard} ${styles.hybridGlassCard}`}>
            <div className={styles.hybridIconRed}>
              <LuLayers size={24} aria-hidden="true" />
            </div>
            <span className={styles.hybridKickerRed}>PILAR OPERATIVO Y TECNOLÓGICO</span>
            <h3 className={styles.hybridTitleDark}>Archivo Híbrido Sin Fricción</h3>
            <p className={styles.hybridTextDark}>
              Diseñamos la coexistencia ordenada entre tu expediente físico y tu repositorio
              digital. Lo que organizamos en estantería queda codificado para consultarse en
              segundos desde la nube.
            </p>
            <ul className={styles.hybridBulletsDark}>
              <li>
                <LuCheck size={16} className={styles.checkRed} aria-hidden="true" />
                Misma codificación entre rótulos físicos, FUID y carpetas digitales
              </li>
              <li>
                <LuCheck size={16} className={styles.checkRed} aria-hidden="true" />
                Transición progresiva a Cero Papel sin frenar la operación diaria
              </li>
            </ul>
          </article>
        </div>
      </section>

      {/* =========================================================
          BLOQUE 3: PORTAFOLIO ESPECIALIZADO (ARRIBA + CON IMÁGENES)
         ========================================================= */}
      <section
        className={`${styles.sectionBlock} ${styles.reveal}`}
        data-reveal="true"
        aria-labelledby="portafolio-title"
      >
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>PORTAFOLIO ESPECIALIZADO</span>
          <h2 id="portafolio-title" className={styles.sectionTitle}>
            Líneas de servicio y <span>entregables verificables.</span>
          </h2>
          <p className={styles.sectionIntro}>
            Cubrimos el ciclo completo: desde los instrumentos archivísticos y la
            intervención del archivo físico hasta la digitalización certificada, con metas
            medibles y actas de avance.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className={styles.serviceCard}>
                {/* Imagen de cabecera por tarjeta (coloca tus fotos en /public/gestion/) */}
                <div className={styles.serviceMedia}>
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className={styles.serviceImg}
                    loading="lazy"
                  />
                  <div className={styles.serviceMediaOverlay} aria-hidden="true" />
                  <span className={styles.servicePillarBadge}>{service.pillar}</span>
                  <div className={styles.serviceFloatingIcon} aria-hidden="true">
                    <Icon size={20} />
                  </div>
                </div>

                <div className={styles.serviceBody}>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDesc}>{service.description}</p>

                  <div className={styles.serviceDeliverables}>
                    <span className={styles.deliverablesHeading}>Entregables concretos</span>
                    <ul>
                      {service.deliverables.map((deliv) => (
                        <li key={deliv}>
                          <LuCheck size={14} className={styles.checkRed} aria-hidden="true" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          BLOQUE 4: 01 — INSTRUMENTOS ARCHIVÍSTICOS INTERACTIVOS
         ========================================================= */}
      <section
        className={`${styles.sectionBlock} ${styles.reveal}`}
        data-reveal="true"
        aria-labelledby="instrumentos-title"
      >
        <div className={styles.glassPanel}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>01 · MARCO NORMATIVO APLICADO</span>
            <h2 id="instrumentos-title" className={styles.sectionTitle}>
              Instrumentos Archivísticos <span>explicados sin rodeos.</span>
            </h2>
            <p className={styles.sectionIntro}>
              Selecciona cada sigla para conocer qué problema resuelve en tu entidad, qué
              exige la normativa y qué entregamos al finalizar.
            </p>
          </div>

          <div className={styles.instrumentsLayout}>
            <div
              className={styles.instrumentsSelector}
              role="tablist"
              aria-label="Instrumentos archivísticos"
            >
              {INSTRUMENTS.map((item) => {
                const isSelected = item.code === activeInstrument.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedInstrumentCode(item.code)}
                    className={`${styles.instrumentBtn} ${
                      isSelected ? styles.instrumentBtnActive : ''
                    }`}
                  >
                    <span className={styles.instrumentCode}>{item.code}</span>
                    <span className={styles.instrumentMiniName}>{item.fullName}</span>
                  </button>
                );
              })}
            </div>

            <div
              key={activeInstrument.code}
              className={styles.instrumentDetailCard}
              role="tabpanel"
            >
              <div className={styles.instrumentDetailTop}>
                <span className={styles.instrumentBigCode}>{activeInstrument.code}</span>
                <span className={styles.instrumentCategory}>{activeInstrument.category}</span>
              </div>

              <h3 className={styles.instrumentDetailTitle}>{activeInstrument.fullName}</h3>

              <div className={styles.instrumentInfoGrid}>
                <div className={styles.infoBox}>
                  <span className={styles.infoLabel}>Qué problema resuelve</span>
                  <p>{activeInstrument.whatItSolves}</p>
                </div>

                <div className={styles.infoBox}>
                  <span className={styles.infoLabel}>Respaldo normativo AGN</span>
                  <p>{activeInstrument.agnRequirement}</p>
                </div>

                <div className={styles.infoBox}>
                  <span className={styles.infoLabel}>Cuándo lo necesita tu entidad</span>
                  <p>{activeInstrument.whenNeeded}</p>
                </div>

                <div className={styles.infoBoxHighlight}>
                  <span className={styles.infoLabelHighlight}>
                    <LuFileText size={14} aria-hidden="true" />
                    Qué te entregamos
                  </span>
                  <p>{activeInstrument.deliverable}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          BLOQUE 5: CÓMO TRABAJAMOS (1. DIAGNÓSTICO → 2. INSTRUMENTOS → 3. FÍSICO & DIGITAL → 4. ENTREGA)
         ========================================================= */}
      <section
        id="metodologia"
        className={`${styles.sectionBlock} ${styles.reveal}`}
        data-reveal="true"
        aria-labelledby="metodologia-title"
      >
        <div className={styles.glassPanel}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>CÓMO TRABAJAMOS EN CAMPO</span>
            <h2 id="metodologia-title" className={styles.sectionTitle}>
              Una ruta clara en <span>4 fases controladas.</span>
            </h2>
            <p className={styles.sectionIntro}>
              Separamos el diagnóstico inicial de la intervención para darte visibilidad
              total de alcance, tiempos y presupuesto antes de iniciar cualquier movimiento
              documental.
            </p>
          </div>

          <div className={styles.timelineGrid}>
            {METHODOLOGY_STEPS.map((item) => (
              <article key={item.step} className={styles.stepCard}>
                <div className={styles.stepTop}>
                  <span className={styles.stepNumber}>{item.step}</span>
                  <span className={styles.stepConnector} aria-hidden="true" />
                </div>
                <span className={styles.stepSubtitle}>{item.subtitle}</span>
                <h3 className={styles.stepTitle}>{item.title}</h3>
                <p className={styles.stepDesc}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          BLOQUE 6: SECTORES + PREGUNTAS CLAVE (PERFECTAMENTE ALINEADOS)
         ========================================================= */}
      <section
        className={`${styles.sectionBlock} ${styles.reveal}`}
        data-reveal="true"
        aria-labelledby="sectores-faq-title"
      >
        <div className={styles.alignedSplitGrid}>
          {/* Encabezado Izquierdo */}
          <div className={styles.splitHeaderLeft}>
            <span className={styles.sectionTag}>EXPERIENCIA APLICADA</span>
            <h2 id="sectores-faq-title" className={styles.splitHeading}>
              Soluciones ajustadas a tu <span>realidad institucional.</span>
            </h2>
          </div>

          {/* Encabezado Derecho (misma escala y línea base) */}
          <div className={styles.splitHeaderRight}>
            <span className={styles.sectionTag}>PREGUNTAS CLAVE</span>
            <h2 className={styles.splitHeading}>
              Lo que suelen validar <span>antes de contratar.</span>
            </h2>
          </div>

          {/* Cuerpo Izquierdo: Sectores */}
          <div className={styles.splitBodyLeft}>
            {SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <article key={sector.title} className={styles.sectorCard}>
                  <div className={styles.sectorIconBox}>
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className={styles.sectorTitle}>{sector.title}</h3>
                    <p className={styles.sectorDesc}>{sector.description}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Cuerpo Derecho: FAQ Acordeón */}
          <div className={styles.splitBodyRight}>
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.question}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
                >
                  <button
                    type="button"
                    className={styles.faqTrigger}
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(index)}
                  >
                    <span>{faq.question}</span>
                    <LuChevronDown
                      size={18}
                      className={`${styles.faqChevron} ${
                        isOpen ? styles.faqChevronOpen : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div className={`${styles.faqCollapse} ${isOpen ? styles.faqCollapseOpen : ''}`}>
                    <div className={styles.faqAnswerInner}>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

{/* =========================================================
    BLOQUE 7: CTA FINAL DIVIDIDO (IZQ GLASS CLARO | DER REACT BITS)
   ========================================================= */}
        <section
        className={`${styles.ctaSection} ${styles.reveal}`}
        data-reveal="true"
        aria-labelledby="gd-cta-title"
        >
        <div className={styles.ctaCard}>
            {/* MITAD IZQUIERDA: ESTÉTICA GLASS CLARA */}
            <div className={styles.ctaLeftPane}>
            <div className={styles.ctaGlassGlow} aria-hidden="true" />
            <div className={styles.ctaLeftContent}>
                <h2 id="gd-cta-title" className={styles.ctaTitle}>
                Pon en orden el archivo de tu entidad con{' '}
                <span>respaldo técnico y legal.</span>
                </h2>
            </div>
            </div>

            {/* MITAD DERECHA: FONDO REACT BITS + TEXTO Y BOTONES */}
            <div className={styles.ctaRightPane}>
            <div className={styles.ctaBgClip} aria-hidden="true">
                <Iridescence
                primaryColor="#7c1d27"
                secondaryColor="#240508"
                colorBalance={0.44}
                speed={0.45}
                amplitude={0.07}
                mouseReact={true}
                />
                <div className={styles.ctaOverlay} />
            </div>

            <div className={styles.ctaRightContent}>
                <p className={styles.ctaDesc}>
                Agenda una <strong>evaluación inicial de 20 minutos sin costo</strong>.
                Revisamos tu estado actual, definimos los instrumentos prioritarios y te
                entregamos una propuesta estructurada por fases.
                </p>

                <div className={styles.ctaButtonsRow}>
                <Link href="/?service=documental#contacto" className={styles.ctaPrimaryBtn}>
                    Solicitar Diagnóstico
                    <LuArrowUpRight size={18} aria-hidden="true" />
                </Link>

                <a
                    href="https://brochure.mgdbitforge.cloud/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ctaSecondaryBtn}
                >
                    Ver Brochure Corporativo
                    <LuExternalLink size={16} aria-hidden="true" />
                </a>

                <a
                    href="https://wa.me/573133842428?text=Hola%20MGD%20Bitforge%2C%20quisiera%20agendar%20la%20evaluaci%C3%B3n%20inicial%20de%2020%20minutos%20en%20Gesti%C3%B3n%20Documental."
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ctaGhostBtn}
                >
                    <LuMessageCircle size={16} aria-hidden="true" />
                    WhatsApp Directo
                </a>
                </div>
            </div>
            </div>
        </div>
        </section>
    </main>
  );
}