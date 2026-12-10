'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiCode,
  FiZap,
  FiShare2,
} from 'react-icons/fi';
import base from './DocumentManagementSection.module.css';
import styles from './SoftwareSection.module.css';

const AUTOPLAY_MS = 7000;

const PHASES = [
  {
    id: 'medida',
    label: 'A la medida',
    title: 'Software a la medida de tu operación',
    summary:
      'Construimos plataformas web y SaaS desde cero, con arquitecturas escalables y entregas iterativas: ves avances funcionales cada pocas semanas.',
    deliverables: [
      'Plataformas web y productos SaaS',
      'Apps móviles conectadas a tus sistemas',
      'Despliegue en la nube y soporte continuo',
    ],
    metricValue: '100% a la medida',
    icon: FiCode,
  },
  {
    id: 'prometeo',
    label: 'Prometeo',
    title: 'Prometeo: gestión documental electrónica moderna',
    summary:
      'Nuestro SGDEA propio. Radicación, trámite y respuesta de comunicaciones con trazabilidad completa, interfaz intuitiva y arquitectura cloud nativa.',
    deliverables: [
      'Radicación y Ventanilla Única digital',
      'Flujos de trámite con trazabilidad total',
      'Expedientes electrónicos alineados a TRD',
    ],
    metricValue: 'SGDEA propio',
    icon: FiZap,
  },
  {
    id: 'automatizacion',
    label: 'Integración',
    title: 'Integraciones y automatización de procesos',
    summary:
      'Hacemos que tus sistemas hablen entre sí. Conectamos formularios, CRM, ERP y correo con flujos automáticos que eliminan tareas repetitivas.',
    deliverables: [
      'Integraciones vía API entre tus sistemas',
      'Flujos automáticos con n8n',
      'Menos digitación manual y menos errores',
    ],
    metricValue: 'Procesos 24/7',
    icon: FiShare2,
  },
];

const QUICK_HIGHLIGHTS = [
  'Código propio, sin plantillas genéricas ni licencias atadas',
  'Stack moderno: Next.js, Node.js, PostgreSQL y nube',
  'Acompañamiento desde la idea hasta producción',
];

/* ---------- Visuales de cada pestaña ---------- */

function CodeVisual() {
  const lines = [
    <>
      <span className={styles.tkKey}>const</span> proyecto = <span className={styles.tkFn}>crearSoftware</span>({'{'}
    </>,
    <>
      &nbsp;&nbsp;cliente: <span className={styles.tkStr}>&quot;Tu empresa&quot;</span>,
    </>,
    <>
      &nbsp;&nbsp;stack: [<span className={styles.tkStr}>&quot;Next.js&quot;</span>, <span className={styles.tkStr}>&quot;Node&quot;</span>, <span className={styles.tkStr}>&quot;PostgreSQL&quot;</span>],
    </>,
    <>
      &nbsp;&nbsp;entregas: <span className={styles.tkStr}>&quot;iterativas&quot;</span>,
    </>,
    <>{'}'});</>,
    <>
      <span className={styles.tkFn}>desplegar</span>(proyecto); <span className={styles.tkComment}>{'// ✓ en producción'}</span>
    </>,
  ];

  return (
    <div className={styles.codeWindow} aria-hidden="true">
      <div className={styles.windowBar}>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.windowTitle}>proyecto.ts</span>
      </div>
      <pre className={styles.codeBody}>
        {lines.map((line, i) => (
          <span
            key={i}
            className={styles.codeLine}
            style={{ animationDelay: `${0.15 + i * 0.32}s` }}
          >
            <span className={styles.lineNo}>{i + 1}</span>
            <code>{line}</code>
          </span>
        ))}
        <span className={styles.cursor} style={{ animationDelay: `${0.15 + lines.length * 0.32}s` }} />
      </pre>
    </div>
  );
}

const PROMETEO_STEPS = ['Radicado', 'Asignado', 'En trámite', 'Respondido'];

function PrometeoVisual() {
  return (
    <div className={styles.appWindow} aria-hidden="true">
      <div className={styles.appHeader}>
        <span className={styles.appBrand}>
          <FiZap size={14} /> Prometeo
        </span>
        <span className={styles.appMeta}>Ventanilla Única</span>
      </div>

      <div className={styles.ticket}>
        <div className={styles.ticketTop}>
          <span className={styles.ticketCode}>RAD-2026-00124</span>
          <span className={styles.ticketBadge}>Derecho de petición</span>
        </div>
        <div className={styles.stepper}>
          {PROMETEO_STEPS.map((step, i) => (
            <div
              key={step}
              className={styles.step}
              style={{ animationDelay: `${0.3 + i * 0.55}s` }}
            >
              <span className={styles.stepDot} style={{ animationDelay: `${0.3 + i * 0.55}s` }} />
              {i < PROMETEO_STEPS.length - 1 && (
                <span
                  className={styles.stepBar}
                  style={{ animationDelay: `${0.55 + i * 0.55}s` }}
                />
              )}
              <span className={styles.stepLabel}>{step}</span>
            </div>
          ))}
        </div>
      </div>

      <ul className={styles.inbox}>
        {[
          ['RAD-2026-00123', 'Secretaría General', 'Respondido'],
          ['RAD-2026-00122', 'Talento Humano', 'En trámite'],
        ].map(([code, area, state], i) => (
          <li key={code} className={styles.inboxRow} style={{ animationDelay: `${1.2 + i * 0.2}s` }}>
            <span className={styles.inboxCode}>{code}</span>
            <span className={styles.inboxArea}>{area}</span>
            <span className={state === 'Respondido' ? styles.pillDone : styles.pillWip}>{state}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const FLOW_NODES = [
  { label: 'Formulario web', sub: 'Nuevo lead' },
  { label: 'Flujo n8n', sub: 'Valida y enruta' },
  { label: 'CRM / ERP', sub: 'Registro creado' },
];

function FlowVisual() {
  return (
    <div className={styles.flowStage} aria-hidden="true">
      <div className={styles.flowRow}>
        {FLOW_NODES.map((node, i) => (
          <div key={node.label} className={styles.flowCell}>
            <div
              className={`${styles.flowNode} ${i === 1 ? styles.flowNodeHub : ''}`}
              style={{ animationDelay: `${0.15 + i * 0.25}s` }}
            >
              <span className={styles.flowLabel}>{node.label}</span>
              <span className={styles.flowSub}>{node.sub}</span>
            </div>
            {i < FLOW_NODES.length - 1 && (
              <div className={styles.flowLink}>
                <span className={styles.flowPacket} style={{ animationDelay: `${0.9 + i * 0.6}s` }} />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className={styles.flowLog}>
        <span className={styles.flowLogDot} />
        <span className={styles.flowLogText}>Correo de confirmación enviado · 0,8 s</span>
      </div>
    </div>
  );
}

/* ---------- Sección ---------- */

export default function SoftwareSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentPhase = PHASES[activeIndex];
  const PhaseIcon = currentPhase.icon;

  // Avance automático entre pestañas (igual que la sección de gestión documental)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PHASES.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="software"
      className={base.section}
      aria-labelledby="software-title"
    >
      <div className={`${base.glassFrame} ${styles.reversed}`}>
        <div className={base.frameBgClip} aria-hidden="true">
          <div className={`${base.ambientGlow} ${styles.glowLeft}`} />
        </div>

        {/* COLUMNA TEXTO */}
        <div className={`${base.leftCol} ${styles.textCol}`}>
          <div className={base.topMeta}>
            <span className={base.indexTag}>02 — INGENIERÍA &amp; PRODUCTO</span>
            <span className={base.statusDot}>
              <span className={base.pulse} aria-hidden="true" />
              Creadores de Prometeo
            </span>
          </div>

          <h2 id="software-title" className={base.heading}>
            Desarrollo de Software que se convierte en el{' '}
            <span>motor de tu operación.</span>
          </h2>

          <p className={base.lead}>
            Diseñamos y construimos software a la medida, plataformas SaaS e
            integraciones que automatizan tu día a día. Y si tu reto es documental,
            Prometeo lleva tu archivo al mundo digital sin fricción.
          </p>

          <ul className={base.highlightsList}>
            {QUICK_HIGHLIGHTS.map((item) => (
              <li key={item} className={base.highlightItem}>
                <FiCheckCircle className={base.checkIcon} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className={base.ctaRow}>
            <Link href="/desarrollo-software" className={base.primaryBtn}>
              Conocer más
              <FiArrowUpRight className={base.btnIcon} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* COLUMNA PANEL AUTO-ANIMADO */}
        <div
          className={`${base.rightCol} ${styles.panelCol}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className={base.phaseTabs} role="tablist" aria-label="Servicios de desarrollo de software">
            {PHASES.map((phase, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  id={`sw-tab-${phase.id}`}
                  aria-selected={isSelected}
                  aria-controls="sw-panel"
                  onClick={() => setActiveIndex(index)}
                  className={`${base.phaseTab} ${isSelected ? base.phaseTabActive : ''}`}
                >
                  <span className={base.tabLabel}>{phase.label}</span>
                  {isSelected && (
                    <span
                      key={`progress-${phase.id}`}
                      className={`${base.tabProgress} ${isPaused ? base.tabProgressPaused : ''}`}
                      style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            id="sw-panel"
            className={base.phaseCard}
            role="tabpanel"
            aria-labelledby={`sw-tab-${currentPhase.id}`}
          >
            <div key={currentPhase.id} className={base.phaseStage}>
              <div className={base.phaseHeader}>
                <div className={base.phaseIconWrap}>
                  <PhaseIcon size={22} aria-hidden="true" />
                </div>
                <span className={base.phaseMetric}>{currentPhase.metricValue}</span>
              </div>

              <h3 className={base.phaseTitle}>{currentPhase.title}</h3>
              <p className={base.phaseSummary}>{currentPhase.summary}</p>

              <div className={base.deliverablesBox}>
                <span className={base.deliverablesLabel}>Qué recibes</span>
                <ul className={base.deliverablesList}>
                  {currentPhase.deliverables.map((deliv, i) => (
                    <li
                      key={deliv}
                      className={base.deliverableItem}
                      style={{ animationDelay: `${0.08 + i * 0.07}s` }}
                    >
                      <span className={base.bullet} aria-hidden="true" />
                      {deliv}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.visualZone}>
                {currentPhase.id === 'medida' && <CodeVisual />}
                {currentPhase.id === 'prometeo' && <PrometeoVisual />}
                {currentPhase.id === 'automatizacion' && <FlowVisual />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
