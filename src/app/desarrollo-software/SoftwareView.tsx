'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  LuArrowDown,
  LuArrowUpRight,
  LuBriefcase,
  LuBuilding2,
  LuCheck,
  LuChevronDown,
  LuCloudCog,
  LuCode,
  LuExternalLink,
  LuFileText,
  LuFlame,
  LuLayers,
  LuMessageCircle,
  LuRocket,
  LuShare2,
  LuShieldCheck,
  LuSmartphone,
  LuStore,
  LuWorkflow,
  LuX,
} from 'react-icons/lu';
import { TbBrandNextjs, TbBrandReact, TbBrandTypescript } from 'react-icons/tb';
import { FaNodeJs } from 'react-icons/fa';
import { SiPostgresql, SiSupabase } from 'react-icons/si';
import Iridescence from '@/components/Iridescence';
import OrbitImages from '@/componentsReact/OrbitImages';
import ShapeWaves from '@/componentsReact/ShapeWaves';
import BuildAnimation from './BuildAnimation';
import g from '../gestion-documental/gestion.module.css';
import s from './software.module.css';

/* =========================================================
   CONTENIDO
   ========================================================= */

const TECHS = [
  { icon: TbBrandNextjs, name: 'Next.js' },
  { icon: TbBrandReact, name: 'React' },
  { icon: TbBrandTypescript, name: 'TypeScript' },
  { icon: FaNodeJs, name: 'Node.js' },
  { icon: SiPostgresql, name: 'PostgreSQL' },
  { icon: SiSupabase, name: 'Supabase' },
  { icon: LuShare2, name: 'n8n' },
];

const STATS = [
  { value: '100%', label: 'Código a la medida' },
  { value: 'Cloud', label: 'Arquitectura nativa' },
  { value: '2–3 sem', label: 'Entre entregas funcionales' },
  { value: '24/7', label: 'Disponibilidad' },
];

const SERVICES = [
  {
    icon: LuCode,
    pillar: '01 · A la medida',
    tag: '<SistemaInterno />',
    title: 'Software a la Medida',
    description:
      'Plataformas internas, portales y sistemas corporativos diseñados sobre tu proceso real. Sin plantillas genéricas ni licencias que no usas.',
    deliverables: [
      'Código fuente y documentación técnica',
      'Panel administrativo con roles y permisos',
      'Manual de usuario y capacitación',
    ],
  },
  {
    icon: LuCloudCog,
    pillar: '02 · Producto SaaS',
    tag: 'saas.launch()',
    title: 'Desarrollo de Productos SaaS',
    description:
      'Llevamos tu idea a un producto multiusuario listo para vender: suscripciones, onboarding y métricas. Lo hacemos igual con nuestros propios productos.',
    deliverables: [
      'MVP publicado en la nube',
      'Arquitectura multi-tenant escalable',
      'Tablero de métricas de uso',
    ],
  },
  {
    icon: LuLayers,
    pillar: '03 · Integración',
    tag: 'POST /api/sync',
    title: 'Integraciones & APIs',
    description:
      'Hacemos que tus sistemas conversen: ERP, CRM, facturación electrónica, pasarelas de pago, WhatsApp y servicios del Estado.',
    deliverables: [
      'APIs REST documentadas',
      'Sincronización con sistemas existentes',
      'Monitoreo y alertas de errores',
    ],
  },
  {
    icon: LuWorkflow,
    pillar: '04 · Automatización',
    tag: 'on("radicado")',
    title: 'Automatización de Procesos',
    description:
      'Flujos con n8n y robots de software que eliminan digitación, correos manuales y reprocesos. Tu equipo se concentra en lo que aporta valor.',
    deliverables: [
      'Mapa del proceso actual y optimizado',
      'Flujos automáticos en producción',
      'Reporte de horas ahorradas',
    ],
  },
  {
    icon: LuSmartphone,
    pillar: '05 · Móvil',
    tag: 'App.android | ios',
    title: 'Apps Móviles y Web Apps',
    description:
      'Extensiones de tus sistemas para trabajo en campo: captura de fotos, firmas, geolocalización y modo sin conexión. Android, iOS y web.',
    deliverables: [
      'App publicada o instalable (PWA)',
      'Sincronización con tu plataforma',
      'Soporte para trabajo sin internet',
    ],
  },
  {
    icon: LuShieldCheck,
    pillar: '06 · Continuidad',
    tag: 'uptime: 99.9%',
    title: 'Seguridad, Soporte & Evolución',
    description:
      'Buenas prácticas desde el diseño, copias de seguridad, monitoreo y un equipo que sigue a tu lado después de salir a producción.',
    deliverables: [
      'Copias de seguridad automáticas',
      'Acuerdo de nivel de servicio (SLA)',
      'Bolsa de horas para nuevas funciones',
    ],
  },
];

interface AreaItem {
  code: string;
  fullName: string;
  category: string;
  whatItSolves: string;
  stack: string;
  whenNeeded: string;
  deliverable: string;
}

const AREAS: AreaItem[] = [
  {
    code: 'UI',
    fullName: 'Interfaces web y experiencia de usuario',
    category: 'Frontend',
    whatItSolves:
      'Pantallas lentas, confusas o que solo funcionan en un navegador. Diseñamos interfaces rápidas que tu equipo aprende a usar en minutos.',
    stack: 'Next.js, React y TypeScript, con diseño adaptable a celular, tablet y escritorio y criterios de accesibilidad.',
    whenNeeded:
      'Cuando tus usuarios se quejan del sistema actual, cuando necesitas un portal para clientes o cuando el proceso todavía vive en Excel.',
    deliverable: 'Prototipo navegable validado contigo y la interfaz final publicada y documentada.',
  },
  {
    code: 'API',
    fullName: 'Backend, lógica de negocio y APIs',
    category: 'Backend',
    whatItSolves:
      'Reglas de negocio dispersas en hojas de cálculo y sistemas que no se comunican entre sí.',
    stack: 'Node.js y APIs REST con autenticación, roles, auditoría de acciones y pruebas automáticas.',
    whenNeeded:
      'Cuando varios sistemas deben compartir información o cuando una app móvil y una web deben usar los mismos datos.',
    deliverable: 'API documentada, con ambientes de pruebas y producción separados.',
  },
  {
    code: 'DB',
    fullName: 'Datos, reportes e indicadores',
    category: 'Datos',
    whatItSolves:
      'Información duplicada, reportes que se arman a mano cada mes y decisiones tomadas sin datos.',
    stack: 'PostgreSQL y Supabase con modelos de datos normalizados, tableros de indicadores y exportes.',
    whenNeeded:
      'Cuando la gerencia pide indicadores en tiempo real o cuando debes migrar datos de un sistema antiguo.',
    deliverable: 'Modelo de datos documentado, migración verificada y tablero de indicadores.',
  },
  {
    code: 'BOT',
    fullName: 'Automatización e inteligencia artificial',
    category: 'Automatización',
    whatItSolves:
      'Tareas repetitivas: digitación, copiar datos entre sistemas, enviar correos y clasificar documentos a mano.',
    stack: 'n8n, webhooks y modelos de IA para leer documentos, clasificar solicitudes y responder consultas frecuentes.',
    whenNeeded:
      'Cuando tu equipo pasa horas en tareas mecánicas o cuando los tiempos de respuesta al ciudadano o cliente se vencen.',
    deliverable: 'Flujos automáticos en producción con registro de cada ejecución y alertas.',
  },
  {
    code: 'OPS',
    fullName: 'Nube, despliegue y monitoreo',
    category: 'Infraestructura',
    whatItSolves:
      'Servidores caídos, actualizaciones que rompen el sistema y nadie que sepa cómo se publica.',
    stack: 'Despliegue automático en cada cambio, servidores en la nube, certificados HTTPS y monitoreo de disponibilidad.',
    whenNeeded:
      'Desde el primer día del proyecto: lo dejamos configurado para que publicar una mejora tome minutos.',
    deliverable: 'Pipeline de despliegue, ambientes separados y manual de operación.',
  },
  {
    code: 'SEC',
    fullName: 'Seguridad y protección de datos',
    category: 'Seguridad',
    whatItSolves:
      'Accesos sin control, contraseñas compartidas y riesgo de fuga de datos personales.',
    stack: 'Cifrado, roles y permisos, registro de auditoría y copias de seguridad, alineado con la Ley 1581 de 2012.',
    whenNeeded:
      'Siempre que el sistema maneje datos personales, financieros o información reservada de la entidad.',
    deliverable: 'Matriz de roles, política de copias de seguridad y bitácora de auditoría activa.',
  },
];

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Descubrimiento',
    subtitle: 'Antes de escribir código',
    description:
      'Entrevistamos a tu equipo, mapeamos el proceso actual y definimos qué problema resuelve el software, para quién y cómo mediremos el éxito.',
  },
  {
    step: '02',
    title: 'Diseño y Arquitectura',
    subtitle: 'Prototipo validado contigo',
    description:
      'Construimos un prototipo navegable y definimos la arquitectura. Validas pantallas y flujos antes del desarrollo, sin sorpresas a mitad del camino.',
  },
  {
    step: '03',
    title: 'Desarrollo Iterativo',
    subtitle: 'Entregas cada 2 a 3 semanas',
    description:
      'Trabajamos por ciclos cortos: ves funciones reales en un ambiente de pruebas y das retroalimentación continua. El alcance siempre es visible.',
  },
  {
    step: '04',
    title: 'Lanzamiento y Evolución',
    subtitle: 'Producción, formación y soporte',
    description:
      'Publicamos en la nube, migramos datos, capacitamos a tu equipo y seguimos con soporte, monitoreo y nuevas funciones según tu crecimiento.',
  },
];

const SECTORS = [
  {
    icon: LuBuilding2,
    title: 'Entidades Públicas',
    description:
      'Ventanillas únicas, radicación, PQRS y trámites en línea alineados con Gobierno Digital, con trazabilidad lista para entes de control.',
  },
  {
    icon: LuBriefcase,
    title: 'Empresas y Pymes',
    description:
      'Sistemas internos, portales de clientes, integraciones con facturación electrónica y automatizaciones que reducen la carga operativa.',
  },
  {
    icon: LuStore,
    title: 'Emprendimientos y Startups',
    description:
      'Del MVP al producto SaaS: validamos tu idea rápido, construimos con bases sólidas y te acompañamos a escalar.',
  },
];

const FAQS = [
  {
    question: '¿Cuánto cuesta y cuánto tarda un proyecto de software?',
    answer:
      'Depende del alcance, por eso arrancamos con un descubrimiento sin costo. Como referencia, un MVP o sistema interno acotado suele tomar entre 6 y 12 semanas. Recibes una propuesta con fases, tiempos y valor cerrado antes de comprometerte.',
  },
  {
    question: '¿El código y los datos son de mi empresa?',
    answer:
      'Sí. Al finalizar entregamos el código fuente, la documentación y los accesos a la infraestructura. Tus datos siempre son tuyos y puedes exportarlos cuando lo necesites.',
  },
  {
    question: '¿Pueden trabajar sobre un sistema que ya tenemos?',
    answer:
      'Sí. Auditamos el sistema actual y proponemos el camino más seguro: mejorarlo, integrarlo con nuevas piezas o migrarlo por etapas sin detener la operación.',
  },
  {
    question: '¿Qué pasa después de que el software sale a producción?',
    answer:
      'Ofrecemos planes de soporte con acuerdo de nivel de servicio (SLA), monitoreo, copias de seguridad y una bolsa de horas para nuevas funciones. No desaparecemos después de la entrega.',
  },
];

const COMPARE = [
  ['Interfaz de los años 90', 'Interfaz moderna que se aprende en minutos'],
  ['Instalación local y servidores propios', 'Nube nativa: acceso seguro desde cualquier lugar'],
  ['Actualizaciones lentas y costosas', 'Mejoras continuas sin reinstalar nada'],
  ['Reportes armados a mano', 'Indicadores y trazabilidad en tiempo real'],
];

const PROMETEO_MODULES = [
  'Radicación y ventanilla única',
  'Expedientes electrónicos',
  'TRD electrónicas',
  'Firma y flujos de aprobación',
  'PQRS con alertas de vencimiento',
  'Trazabilidad y auditoría',
];

/* =========================================================
   VISTA
   ========================================================= */

export default function SoftwareView() {
  const [selectedArea, setSelectedArea] = useState<string>(AREAS[0].code);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const pageRef = useRef<HTMLDivElement>(null);

  const activeArea = AREAS.find((a) => a.code === selectedArea) ?? AREAS[0];

  // Aparición suave de cada bloque al entrar en pantalla (igual que en Gestión Documental)
  useEffect(() => {
    const container = pageRef.current;
    if (!container) return;
    const elements = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]'));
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

  const marquee = [...TECHS, ...TECHS];

  return (
    <div ref={pageRef} className={g.pageWrapper}>
      {/* ===== BLOQUE 1: HERO ===== */}
      <section className={g.heroSection} aria-labelledby="sw-hero-title">
        <div className={`${g.heroCard} ${g.reveal}`} data-reveal="true">
          <div className={g.heroGlowPrimary} aria-hidden="true" />
          <div className={g.heroGlowSecondary} aria-hidden="true" />

          <div className={g.heroInner}>
            <div className={g.heroLeft}>
              <div className={g.badgeRow}>
                <span className={g.eyebrowPill}>02 — INGENIERÍA DE SOFTWARE</span>
                <span className={g.normativePill}>
                  <span className={g.liveDot} aria-hidden="true" />
                  Cloud · APIs · IA
                </span>
              </div>

              <h1 id="sw-hero-title" className={g.heroTitle}>
                Software a la medida que se vuelve el{' '}
                <span>motor digital de tu operación.</span>
              </h1>

              <p className={g.heroSubtitle}>
                Diseñamos, construimos y mantenemos plataformas web, productos SaaS, apps e
                integraciones. Entregas funcionales cada pocas semanas, código que es tuyo y
                un equipo que sigue a tu lado después del lanzamiento.
              </p>

              <div className={g.heroActions}>
                <Link href="/?service=software#contacto" className={g.primaryCta}>
                  Cotizar proyecto
                  <LuArrowUpRight size={18} className={g.ctaArrow} aria-hidden="true" />
                </Link>
                <a href="#prometeo" className={g.secondaryCta}>
                  Conocer Prometeo
                  <LuArrowDown size={16} aria-hidden="true" />
                </a>
              </div>

              <div className={s.heroMarquee}>
                <div className={s.marqueeTrack}>
                  {marquee.map((tech, i) => (
                    <div key={i} className={s.techItem} aria-hidden={i >= TECHS.length}>
                      <tech.icon className={s.techIcon} />
                      <span>{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside
              className={`${g.heroMetricsCard} ${g.heroShelfCard}`}
              aria-label="Así construimos tu producto"
            >
              <span className={g.metricsLabel}>Así construimos tu producto</span>
              <BuildAnimation />
            </aside>
          </div>
        </div>
      </section>

      {/* ===== FRANJA "</>" CON FONDO DE PUNTOS + CIFRAS ===== */}
      <section className={`${g.heroSection} ${g.reveal}`} data-reveal="true" aria-labelledby="sw-band-title">
        <div className={s.waveBand}>
          <div className={s.waveBg} aria-hidden="true">
            <ShapeWaves
              text="</>"
              fontFamily='"Century Gothic", system-ui, sans-serif'
              fontWeight={700}
              textSize={0.6}
              shapes="mixed"
              cellSize={10}
              dotSize={0.75}
              color="#9a9a9a"
              hoverColor="#5c1219"
              backgroundColor="#f4f4f4"
              speed={1}
              scale={1}
              contrast={1}
              brightness={0.4}
              flow={0}
              direction={0}
              fade={0.25}
              interactive={true}
              splashRadius={40}
              splashStrength={0.4}
              glow={0}
              intro={true}
              introDuration={1.6}
              paused={false}
            />
          </div>

          <div className={s.waveContent}>
            <span className={s.statusBadge}>
              <span className={s.blink}>_</span> Compilando soluciones
            </span>
            <h2 id="sw-band-title" className={s.waveTitle}>
              Si lo puedes imaginar, <span>lo podemos programar.</span>
            </h2>
            <p className={s.waveText}>
              No nos cerramos a la banda: plataformas, productos SaaS, integraciones y
              automatizaciones construidas sobre tu operación real.
            </p>

            <div className={s.statsGrid}>
              {STATS.map((st) => (
                <div key={st.label} className={s.statItem}>
                  <span className={s.statValue}>{st.value}</span>
                  <span className={s.statLabel}>{st.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Espacio libre donde se ve el "</>" de puntos (pasa el mouse para moverlo) */}
          <div className={s.waveStage} aria-hidden="true" />
        </div>
      </section>

      {/* ===== BLOQUE 2: DIFERENCIADOR ===== */}
      <section
        className={`${g.sectionBlock} ${g.reveal}`}
        data-reveal="true"
        aria-labelledby="sw-dif-title"
      >
        <div className={g.sectionHeader}>
          <span className={g.sectionTag}>NUESTRO DIFERENCIADOR</span>
          <h2 id="sw-dif-title" className={g.sectionTitle}>
            No vendemos horas de código: entregamos <span>software que se usa.</span>
          </h2>
          <p className={g.sectionIntro}>
            Muchos proyectos fallan porque el software no encaja con la operación real o
            queda abandonado después de la entrega. Nosotros unimos criterio de negocio,
            ingeniería sólida y acompañamiento continuo.
          </p>
        </div>

        <div className={g.hybridGrid}>
          <article className={`${g.hybridCard} ${g.hybridAccentCard}`}>
            <div className={g.hybridIconLight}>
              <LuRocket size={24} aria-hidden="true" />
            </div>
            <span className={g.hybridKickerLight}>PILAR DE PRODUCTO</span>
            <h3 className={g.hybridTitleLight}>Construimos como dueños de producto</h3>
            <p className={g.hybridTextLight}>
              Desarrollamos y operamos nuestro propio software en producción. Esa experiencia
              es la que aplicamos en tu proyecto: priorizar lo que genera valor y medir que
              realmente se use.
            </p>
            <ul className={g.hybridBulletsLight}>
              <li>
                <LuCheck size={16} aria-hidden="true" />
                Prototipo validado antes de invertir en desarrollo
              </li>
              <li>
                <LuCheck size={16} aria-hidden="true" />
                Indicadores de uso desde el primer lanzamiento
              </li>
            </ul>
          </article>

          <article className={`${g.hybridCard} ${g.hybridGlassCard}`}>
            <div className={g.hybridIconRed}>
              <LuShieldCheck size={24} aria-hidden="true" />
            </div>
            <span className={g.hybridKickerRed}>PILAR TÉCNICO</span>
            <h3 className={g.hybridTitleDark}>Ingeniería que no se vuelve deuda</h3>
            <p className={g.hybridTextDark}>
              Código tipado, pruebas, despliegue automático y documentación. Tu sistema puede
              crecer, cambiar de equipo o integrarse con otros sin reescribirlo desde cero.
            </p>
            <ul className={g.hybridBulletsDark}>
              <li>
                <LuCheck size={16} className={g.checkRed} aria-hidden="true" />
                Código fuente y documentación son de tu empresa
              </li>
              <li>
                <LuCheck size={16} className={g.checkRed} aria-hidden="true" />
                Publicar una mejora toma minutos, no semanas
              </li>
            </ul>
          </article>
        </div>
      </section>

      {/* ===== BLOQUE 3: PORTAFOLIO ===== */}
      <section
        id="servicios"
        className={`${g.sectionBlock} ${g.reveal}`}
        data-reveal="true"
        aria-labelledby="sw-portafolio-title"
      >
        <div className={g.sectionHeader}>
          <span className={g.sectionTag}>PORTAFOLIO DE INGENIERÍA</span>
          <h2 id="sw-portafolio-title" className={g.sectionTitle}>
            Líneas de servicio y <span>entregables concretos.</span>
          </h2>
          <p className={g.sectionIntro}>
            Desde un sistema interno hasta un producto SaaS completo. Cada línea tiene
            entregables claros para que sepas exactamente qué recibes.
          </p>
        </div>

        <div className={s.orbitWrap}>
          <OrbitImages
            images={SERVICES.map((sv) => ({ node: <sv.icon />, alt: sv.title }))}
            className={s.orbit}
            shape="ellipse"
            radiusX={340}
            radiusY={80}
            rotation={-8}
            duration={30}
            itemSize={90}
            itemRadius={22}
            depth={0.6}
            shadow={0.25}
            showPath
            pathColor="rgba(92, 18, 25, 0.25)"
            pathDash={6}
            centerContent={
              <div className={s.orbitCenter}>
                <span className={s.orbitCenterCode}>&lt;/&gt;</span>
                <span className={s.orbitCenterLabel}>MGD Bitforge</span>
              </div>
            }
          />
        </div>

        <div className={g.servicesGrid}>
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className={g.serviceCard}>
                <div className={`${g.serviceMedia} ${s.codeMedia}`}>
                  <div className={s.codeMediaGrid} aria-hidden="true" />
                  <code className={s.codeMediaTag} aria-hidden="true">
                    {service.tag}
                  </code>
                  <Icon className={s.codeMediaIcon} aria-hidden="true" />
                  <span className={g.servicePillarBadge}>{service.pillar}</span>
                  <div className={g.serviceFloatingIcon} aria-hidden="true">
                    <Icon size={20} />
                  </div>
                </div>

                <div className={g.serviceBody}>
                  <h3 className={g.serviceTitle}>{service.title}</h3>
                  <p className={g.serviceDesc}>{service.description}</p>
                  <div className={g.serviceDeliverables}>
                    <span className={g.deliverablesHeading}>Entregables concretos</span>
                    <ul>
                      {service.deliverables.map((d) => (
                        <li key={d}>
                          <LuCheck size={14} className={g.checkRed} aria-hidden="true" />
                          <span>{d}</span>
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

      {/* ===== BLOQUE 4: PROMETEO ===== */}
      <section
        id="prometeo"
        className={`${g.sectionBlock} ${g.reveal}`}
        data-reveal="true"
        aria-labelledby="prometeo-title"
      >
        <div className={s.prometeoCard}>
          <div className={s.prometeoGlow} aria-hidden="true" />
          <div className={s.prometeoLeft}>
            <span className={s.prometeoBadge}>PRODUCTO PROPIO · BUQUE INSIGNIA</span>
            <h2 id="prometeo-title" className={s.prometeoTitle}>
              <LuFlame className={s.fireIcon} aria-hidden="true" /> Prometeo
              <span className={s.versionText}>SGD v1.0</span>
            </h2>
            <p className={s.prometeoSubtitle}>La evolución de la gestión documental electrónica.</p>
            <p className={s.prometeoDesc}>
              Nuestro sistema de gestión documental, construido con la misma ingeniería que
              aplicamos en tus proyectos. Llega para competir con los sistemas tradicionales
              ofreciendo lo que ellos no tienen: <strong>velocidad, experiencia de usuario
              moderna y arquitectura cloud nativa.</strong>
            </p>

            <ul className={s.moduleList}>
              {PROMETEO_MODULES.map((m) => (
                <li key={m}>
                  <LuCheck aria-hidden="true" /> {m}
                </li>
              ))}
            </ul>

            <div className={s.prometeoActions}>
              <Link href="/?service=prometeo#contacto" className={s.prometeoPrimary}>
                Solicitar Demo <LuArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/gestion-documental" className={s.prometeoSecondary}>
                Ver consultoría documental
              </Link>
            </div>
          </div>

          <div className={s.compare} role="table" aria-label="Sistemas tradicionales frente a Prometeo">
            <div className={s.compareHead} role="row">
              <span role="columnheader">Sistemas tradicionales</span>
              <span role="columnheader">
                <LuFlame aria-hidden="true" /> Prometeo
              </span>
            </div>
            {COMPARE.map(([old, now]) => (
              <div key={old} className={s.compareRow} role="row">
                <span role="cell" className={s.compareOld}>
                  <LuX aria-hidden="true" /> {old}
                </span>
                <span role="cell" className={s.compareNew}>
                  <LuCheck aria-hidden="true" /> {now}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BLOQUE 5: CAPACIDADES INTERACTIVAS ===== */}
      <section
        className={`${g.sectionBlock} ${g.reveal}`}
        data-reveal="true"
        aria-labelledby="sw-areas-title"
      >
        <div className={g.glassPanel}>
          <div className={g.sectionHeader}>
            <span className={g.sectionTag}>CAPACIDADES TÉCNICAS</span>
            <h2 id="sw-areas-title" className={g.sectionTitle}>
              Cada pieza de tu sistema, <span>explicada sin tecnicismos.</span>
            </h2>
            <p className={g.sectionIntro}>
              Selecciona un área para ver qué problema resuelve, con qué la construimos y qué
              te entregamos al finalizar.
            </p>
          </div>

          <div className={g.instrumentsLayout}>
            <div className={g.instrumentsSelector} role="tablist" aria-label="Áreas técnicas">
              {AREAS.map((area) => {
                const isSelected = area.code === activeArea.code;
                return (
                  <button
                    key={area.code}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedArea(area.code)}
                    className={`${g.instrumentBtn} ${isSelected ? g.instrumentBtnActive : ''}`}
                  >
                    <span className={g.instrumentCode}>{area.code}</span>
                    <span className={g.instrumentMiniName}>{area.fullName}</span>
                  </button>
                );
              })}
            </div>

            <div key={activeArea.code} className={g.instrumentDetailCard} role="tabpanel">
              <div className={g.instrumentDetailTop}>
                <span className={g.instrumentBigCode}>{activeArea.code}</span>
                <span className={g.instrumentCategory}>{activeArea.category}</span>
              </div>
              <h3 className={g.instrumentDetailTitle}>{activeArea.fullName}</h3>
              <div className={g.instrumentInfoGrid}>
                <div className={g.infoBox}>
                  <span className={g.infoLabel}>Qué problema resuelve</span>
                  <p>{activeArea.whatItSolves}</p>
                </div>
                <div className={g.infoBox}>
                  <span className={g.infoLabel}>Con qué lo construimos</span>
                  <p>{activeArea.stack}</p>
                </div>
                <div className={g.infoBox}>
                  <span className={g.infoLabel}>Cuándo lo necesitas</span>
                  <p>{activeArea.whenNeeded}</p>
                </div>
                <div className={g.infoBoxHighlight}>
                  <span className={g.infoLabelHighlight}>
                    <LuFileText size={14} aria-hidden="true" />
                    Qué te entregamos
                  </span>
                  <p>{activeArea.deliverable}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BLOQUE 6: METODOLOGÍA ===== */}
      <section
        id="metodologia"
        className={`${g.sectionBlock} ${g.reveal}`}
        data-reveal="true"
        aria-labelledby="sw-metodologia-title"
      >
        <div className={g.glassPanel}>
          <div className={g.sectionHeader}>
            <span className={g.sectionTag}>CÓMO TRABAJAMOS</span>
            <h2 id="sw-metodologia-title" className={g.sectionTitle}>
              De la idea a producción en <span>4 fases visibles.</span>
            </h2>
            <p className={g.sectionIntro}>
              Separamos el descubrimiento del desarrollo para que conozcas alcance, tiempos y
              presupuesto antes de invertir, y veas avances reales durante todo el proyecto.
            </p>
          </div>

          <div className={g.timelineGrid}>
            {METHODOLOGY_STEPS.map((item) => (
              <article key={item.step} className={g.stepCard}>
                <div className={g.stepTop}>
                  <span className={g.stepNumber}>{item.step}</span>
                  <span className={g.stepConnector} aria-hidden="true" />
                </div>
                <span className={g.stepSubtitle}>{item.subtitle}</span>
                <h3 className={g.stepTitle}>{item.title}</h3>
                <p className={g.stepDesc}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BLOQUE 7: SECTORES + FAQ ===== */}
      <section
        className={`${g.sectionBlock} ${g.reveal}`}
        data-reveal="true"
        aria-labelledby="sw-sectores-title"
      >
        <div className={g.alignedSplitGrid}>
          <div className={g.splitHeaderLeft}>
            <span className={g.sectionTag}>PARA QUIÉN CONSTRUIMOS</span>
            <h2 id="sw-sectores-title" className={g.splitHeading}>
              Software pensado para <span>tu tipo de organización.</span>
            </h2>
          </div>
          <div className={g.splitHeaderRight}>
            <span className={g.sectionTag}>PREGUNTAS CLAVE</span>
            <h2 className={g.splitHeading}>
              Lo que suelen preguntar <span>antes de empezar.</span>
            </h2>
          </div>

          <div className={g.splitBodyLeft}>
            {SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <article key={sector.title} className={g.sectorCard}>
                  <div className={g.sectorIconBox}>
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className={g.sectorTitle}>{sector.title}</h3>
                    <p className={g.sectorDesc}>{sector.description}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className={g.splitBodyRight}>
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className={`${g.faqItem} ${isOpen ? g.faqItemOpen : ''}`}>
                  <button
                    type="button"
                    className={g.faqTrigger}
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex((prev) => (prev === index ? null : index))}
                  >
                    <span>{faq.question}</span>
                    <LuChevronDown
                      size={18}
                      className={`${g.faqChevron} ${isOpen ? g.faqChevronOpen : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                  <div className={`${g.faqCollapse} ${isOpen ? g.faqCollapseOpen : ''}`}>
                    <div className={g.faqAnswerInner}>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== BLOQUE 8: CTA FINAL ===== */}
      <section className={`${g.ctaSection} ${g.reveal}`} data-reveal="true" aria-labelledby="sw-cta-title">
        <div className={g.ctaCard}>
          <div className={g.ctaLeftPane}>
            <div className={g.ctaGlassGlow} aria-hidden="true" />
            <div className={g.ctaLeftContent}>
              <h2 id="sw-cta-title" className={g.ctaTitle}>
                ¿Tienes una idea o un proceso por digitalizar?{' '}
                <span>Construyámoslo juntos.</span>
              </h2>
            </div>
          </div>

          <div className={g.ctaRightPane}>
            <div className={g.ctaBgClip} aria-hidden="true">
              <Iridescence
                primaryColor="#7c1d27"
                secondaryColor="#240508"
                colorBalance={0.44}
                speed={0.45}
                amplitude={0.07}
                mouseReact={true}
              />
              <div className={g.ctaOverlay} />
            </div>

            <div className={g.ctaRightContent}>
              <p className={g.ctaDesc}>
                Agenda una <strong>sesión de descubrimiento de 30 minutos sin costo</strong>.
                Entendemos tu necesidad y te entregamos una propuesta con fases, tiempos y
                valor cerrado.
              </p>

              <div className={g.ctaButtonsRow}>
                <Link href="/?service=software#contacto" className={g.ctaPrimaryBtn}>
                  Cotizar proyecto
                  <LuArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <a
                  href="https://brochure.mgdbitforge.cloud/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={g.ctaSecondaryBtn}
                >
                  Ver Brochure Corporativo
                  <LuExternalLink size={16} aria-hidden="true" />
                </a>
                <a
                  href="https://wa.me/573133842428?text=Hola%20MGD%20Bitforge%2C%20quisiera%20cotizar%20un%20proyecto%20de%20software."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={g.ctaGhostBtn}
                >
                  <LuMessageCircle size={16} aria-hidden="true" />
                  WhatsApp Directo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
