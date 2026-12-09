'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiFolder,
  FiFileText,
  FiSearch,
  FiRefreshCw,
} from 'react-icons/fi';
import Folder from '../componentsReact/Folder';
import RefineFrame from '../componentsReact/RefineFrame';
import styles from './DocumentManagementSection.module.css';

type RefineStatus = 'queued' | 'generating' | 'refining' | 'complete' | 'error';

const AUTOPLAY_MS = 7000;

const PHASES = [
  {
    id: 'instrumentos',
    label: 'Instrumentos',
    title: 'Diseño e implementación de instrumentos archivísticos',
    summary:
      'Construimos y actualizamos el marco técnico exigido por el Archivo General de la Nación para blindar tu entidad ante auditorías.',
    deliverables: [
      'Tablas de Retención Documental (TRD)',
      'Tablas de Valoración Documental (TVD)',
      'PGD, PINAR y Cuadros de Clasificación (CCD)',
    ],
    metricValue: 'Ley 594 / AGN',
    icon: FiFileText,
  },
  {
    id: 'fisico',
    label: 'Archivo Físico',
    title: 'Organización, depuración y rotulación de fondos acumulados',
    summary:
      'Intervenimos archivos en caos operativo aplicando limpieza, foliación, encarpetado técnico e inventarios FUID listos para consulta inmediata.',
    deliverables: [
      'Clasificación, ordenación y depuración técnica',
      'Foliación, rotulación de cajas y carpetas',
      'Formato Único de Inventario Documental (FUID)',
    ],
    metricValue: '100% Trazable',
    icon: FiFolder,
  },
  {
    id: 'digital',
    label: 'Digitalización',
    title: 'Digitalización certificada e indexación inteligente',
    summary:
      'Convertimos expedientes físicos en activos digitales consultables en segundos, con metadatos estructurados y listos para integrarse con Prometeo.',
    deliverables: [
      'Captura de alta precisión con control de calidad',
      'Reconocimiento OCR e indexación por metadatos',
      'Preservación a largo plazo y respaldo seguro',
    ],
    metricValue: 'Consulta 24/7',
    icon: FiSearch,
  },
];

const PHYSICAL_FOLDER_ITEMS = [
  {
    title: 'Clasificación y depuración',
    description: 'Clasificación, ordenación y depuración técnica de fondos acumulados.',
  },
  {
    title: 'Foliación y rotulación',
    description: 'Foliación y rotulación técnica de cajas y carpetas bajo lineamientos AGN.',
  },
  {
    title: 'Inventario FUID',
    description: 'Formato Único de Inventario Documental (FUID) estructurado para consulta.',
  },
];

const REFINE_LABELS: Record<RefineStatus, string> = {
  queued: 'Preparando expediente...',
  generating: 'Escaneando documento...',
  refining: 'Codificando OCR & Metadatos...',
  complete: 'Indexado · OCR listo',
  error: 'Error de captura',
};

const QUICK_HIGHLIGHTS = [
  'Reducción real de riesgos ante entes de control y auditorías',
  'Metodología probada en archivos institucionales y empresariales',
  'Integración opcional directa con nuestro SGDEA Prometeo',
];

export default function DocumentManagementSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isFolderOpen, setIsFolderOpen] = useState(false);
  const [refineStatus, setRefineStatus] = useState<RefineStatus>('queued');
  const [scanCycle, setScanCycle] = useState(0);

  const currentPhase = PHASES[activeIndex];
  const PhaseIcon = currentPhase.icon;
  const shouldPause = isPaused || isFolderOpen;

  // Avance automático fluido entre pestañas
  useEffect(() => {
    if (shouldPause) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PHASES.length);
    }, AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [shouldPause]);

  // Secuencia animada de codificación en la pestaña Digitalización
  useEffect(() => {
    if (currentPhase.id !== 'digital') return;

    setRefineStatus('queued');
    const t1 = setTimeout(() => setRefineStatus('generating'), 450);
    const t2 = setTimeout(() => setRefineStatus('refining'), 1750);
    const t3 = setTimeout(() => setRefineStatus('complete'), 3300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [currentPhase.id, scanCycle]);

  const handleSelectTab = (index: number) => {
    setActiveIndex(index);
    if (PHASES[index].id !== 'fisico') {
      setIsFolderOpen(false);
    }
  };

  const handleReplayScan = useCallback(() => {
    setScanCycle((prev) => prev + 1);
  }, []);

  return (
    <section
      id="servicios"
      className={styles.section}
      aria-labelledby="gestion-documental-title"
    >
      <div className={styles.glassFrame}>
        <div className={styles.frameBgClip} aria-hidden="true">
          <div className={styles.ambientGlow} />
        </div>

        {/* COLUMNA IZQUIERDA: NARRATIVA + CTA */}
        <div className={styles.leftCol}>
          <div className={styles.topMeta}>
            <span className={styles.indexTag}>01 — CUSTODIA &amp; NORMATIVA</span>
            <span className={styles.statusDot}>
              <span className={styles.pulse} aria-hidden="true" />
              Cumplimiento AGN
            </span>
          </div>

          <h2 id="gestion-documental-title" className={styles.heading}>
            Gestión Documental que convierte tu archivo en{' '}
            <span>respaldo jurídico.</span>
          </h2>

          <p className={styles.lead}>
            Eliminamos el desorden operativo y el riesgo de sanciones. Acompañamos
            a entidades públicas y empresas desde la organización física de fondos
            acumulados hasta la digitalización certificada y el cumplimiento
            normativo integral.
          </p>

          <ul className={styles.highlightsList}>
            {QUICK_HIGHLIGHTS.map((item) => (
              <li key={item} className={styles.highlightItem}>
                <FiCheckCircle className={styles.checkIcon} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className={styles.ctaRow}>
            <Link href="/gestion-documental" className={styles.primaryBtn}>
              Conocer más
              <FiArrowUpRight className={styles.btnIcon} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* COLUMNA DERECHA: PANEL AUTO-ANIMADO */}
        <div
          className={styles.rightCol}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={styles.phaseTabs}
            role="tablist"
            aria-label="Servicios de Gestión Documental"
          >
            {PHASES.map((phase, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectTab(index)}
                  className={`${styles.phaseTab} ${isSelected ? styles.phaseTabActive : ''}`}
                >
                  <span className={styles.tabLabel}>{phase.label}</span>
                  {isSelected && (
                    <span
                      key={`progress-${phase.id}-${activeIndex}`}
                      className={`${styles.tabProgress} ${
                        shouldPause ? styles.tabProgressPaused : ''
                      }`}
                      style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className={styles.phaseCard} role="tabpanel">
            <div key={currentPhase.id} className={styles.phaseStage}>
              <div className={styles.phaseHeader}>
                <div className={styles.phaseIconWrap}>
                  <PhaseIcon size={22} aria-hidden="true" />
                </div>
                <span className={styles.phaseMetric}>{currentPhase.metricValue}</span>
              </div>

              <h3 className={styles.phaseTitle}>{currentPhase.title}</h3>
              <p className={styles.phaseSummary}>{currentPhase.summary}</p>

              {/* 1. ARCHIVO FÍSICO: FOLDER INTERACTIVO */}
              {currentPhase.id === 'fisico' && (
                <div className={styles.folderZone}>
                  <div className={styles.folderHeader}>
                    <span className={styles.deliverablesLabel}>Entregables clave</span>
                    <span className={styles.folderHint}>
                      {isFolderOpen
                        ? 'Haz clic en una hoja para acercarla'
                        : 'Haz clic en la carpeta para abrir los entregables'}
                    </span>
                  </div>

                  <div
                    className={`${styles.folderStage} ${
                      isFolderOpen ? styles.folderStageOpen : ''
                    }`}
                  >
                    <Folder
                      items={PHYSICAL_FOLDER_ITEMS}
                      mode="flap"
                      variant="glass"
                      layout="spread"
                      color="#5c1219"
                      paperColor="#ffffff"
                      label="Entregables"
                      tabPosition="right"
                      openOn="click"
                      onOpenChange={setIsFolderOpen}
                      size={1.12}
                      frost={0.3}
                      tilt={0.45}
                      bounce={0.35}
                      peek={true}
                      intro={true}
                      draggable={true}
                      zoomOnClick={true}
                      theme="light"
                    />
                  </div>
                </div>
              )}

              {/* 2. DIGITALIZACIÓN: REFINE FRAME SIMULANDO CODIFICACIÓN / OCR */}
              {currentPhase.id === 'digital' && (
                <div className={styles.deliverablesBox}>
                  <div className={styles.folderHeader}>
                    <span className={styles.deliverablesLabel}>
                      Entregables &amp; Captura OCR
                    </span>
                    <button
                      type="button"
                      onClick={handleReplayScan}
                      className={styles.replayBtn}
                    >
                      <FiRefreshCw size={12} aria-hidden="true" />
                      Repetir digitalizacion
                    </button>
                  </div>

                  <ul className={styles.deliverablesList}>
                    {currentPhase.deliverables.map((deliv, i) => (
                      <li
                        key={deliv}
                        className={styles.deliverableItem}
                        style={{ animationDelay: `${0.08 + i * 0.07}s` }}
                      >
                        <span className={styles.bullet} aria-hidden="true" />
                        {deliv}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.refineStage}>
                    <RefineFrame
  status={refineStatus}
  aspectRatio="16 / 9"
  width={460}
  radius={16}
  background="#e1e1e1"
  color="#5c1219"
  stageDuration={500}
  sweep={true}
  showStatus={true}
  hideAfter={0}
  labels={REFINE_LABELS}
  className={styles.refineFrameBox}
>
                      {/* Pon tu imagen de documento en /public/documento-demo.jpg */}
                      <img
                        src="/documento-demo.jpg"
                        alt="Simulación de digitalización y codificación OCR de documento"
                        className={styles.docPreviewImg}
                      />
                    </RefineFrame>

                    <div className={styles.ocrMetaStrip}>
                      <span className={styles.ocrCode}>
                        {refineStatus === 'complete'
                          ? 'TRD-110.24 · FOLIO 001-048 · PDF/A + OCR'
                          : 'ANALIZANDO METADATOS · SHA-256 · PDF/A...'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* 3. INSTRUMENTOS ARCHIVÍSTICOS */}
              {currentPhase.id === 'instrumentos' && (
                <div className={styles.deliverablesBox}>
                  <span className={styles.deliverablesLabel}>Entregables clave</span>
                  <ul className={styles.deliverablesList}>
                    {currentPhase.deliverables.map((deliv, i) => (
                      <li
                        key={deliv}
                        className={styles.deliverableItem}
                        style={{ animationDelay: `${0.08 + i * 0.07}s` }}
                      >
                        <span className={styles.bullet} aria-hidden="true" />
                        {deliv}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}