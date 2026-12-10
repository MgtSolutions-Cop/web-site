'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { LuRotateCcw } from 'react-icons/lu';
import styles from './shelf.module.css';

/*
 * Animación del hero de Gestión Documental:
 *  1. una carpeta se asoma del estante,
 *  2. sale y viaja al frente,
 *  3. se abre,
 *  4. salen los tres archivos (lo que protegemos en tu operación).
 *
 * Todo se mide en "cqw" (ancho del escenario), así el dibujo escala igual en cualquier pantalla.
 */

type Phase = 'idle' | 'lift' | 'pull' | 'open' | 'files';

const ORDER: Phase[] = ['idle', 'lift', 'pull', 'open', 'files'];

// Momento (ms) en que arranca cada fase, contado desde que empieza la animación
const TIMELINE: [Phase, number][] = [
  ['lift', 700],
  ['pull', 1250],
  ['open', 2250],
  ['files', 2700],
];

type Tone = 'gray' | 'light' | 'dark' | 'box';
interface Spine {
  w: number;
  h: number;
  tone: Tone;
  label?: string;
  target?: boolean;
}

// Lomos de carpetas y cajas por repisa (ancho y alto en cqw)
const ROWS: Spine[][] = [
  [
    { w: 7, h: 17, tone: 'gray', label: 'ACTAS' },
    { w: 6, h: 19, tone: 'light', label: 'TRD' },
    { w: 7.5, h: 18, tone: 'dark', label: 'CONTRATOS' },
    { w: 6, h: 16, tone: 'gray', label: 'PGD' },
    { w: 7, h: 19, tone: 'gray', label: 'EXP-110', target: true },
    { w: 6.5, h: 17, tone: 'light', label: 'FUID' },
    { w: 15, h: 13, tone: 'box', label: 'CAJA 04' },
    { w: 6, h: 18, tone: 'dark', label: 'PQRS' },
  ],
  [
    { w: 15, h: 13, tone: 'box', label: 'CAJA 01' },
    { w: 15, h: 13, tone: 'box', label: 'CAJA 02' },
    { w: 6.5, h: 18, tone: 'gray', label: 'NÓMINA' },
    { w: 7, h: 17, tone: 'light', label: 'TVD' },
    { w: 6, h: 19, tone: 'dark', label: 'HISTORIAS' },
    { w: 7, h: 16, tone: 'gray', label: 'PINAR' },
  ],
];

// Geometría del escenario (cqw)
const SHELF_LEFT = 10; // primer lomo
const GAP = 1.1;
const ROW_BASE = [27, 52]; // línea de la repisa (borde superior de cada tabla)
const FOLDER = { left: 19, top: 57, w: 62, h: 38 };

function layoutRow(row: Spine[], rowIndex: number) {
  let x = SHELF_LEFT;
  return row.map((spine) => {
    const placed = { ...spine, x, y: ROW_BASE[rowIndex] - spine.h };
    x += spine.w + GAP;
    return placed;
  });
}

const PLACED = ROWS.map(layoutRow);
const TARGET = PLACED.flat().find((s) => s.target)!;

// Desde dónde "nace" la carpeta frontal: el centro del lomo en el estante
const FROM = {
  dx: TARGET.x + TARGET.w / 2 - (FOLDER.left + FOLDER.w / 2),
  dy: TARGET.y + TARGET.h / 2 - (FOLDER.top + FOLDER.h / 2),
  sx: TARGET.w / FOLDER.w,
  sy: TARGET.h / FOLDER.h,
};

const FILES = [
  {
    title: 'Instrumentos normativos',
    text: 'TRD, TVD, PGD y FURAG alineados a la Ley 594.',
  },
  {
    title: 'Archivo físico controlado',
    text: 'Inventario FUID, foliación y trazabilidad real.',
  },
  {
    title: 'Digitalización certificada',
    text: 'PDF/A con OCR, metadatos y preservación.',
  },
];

export default function ShelfAnimation() {
  const [phase, setPhase] = useState<Phase>('idle');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  // Programa las fases. offset: espera extra antes de arrancar.
  const schedule = useCallback((offset = 0) => {
    clearTimers();
    TIMELINE.forEach(([next, at]) => {
      timers.current.push(setTimeout(() => setPhase(next), at + offset));
    });
  }, []);

  // Repetir: la carpeta vuelve al estante (fase idle) y luego arranca de nuevo
  const replay = () => {
    setPhase('idle');
    schedule(1100);
  };

  useEffect(() => {
    // Con movimiento reducido se muestra directo el estado final (el CSS quita las transiciones)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      timers.current.push(setTimeout(() => setPhase('files'), 0));
    } else {
      schedule();
    }
    return clearTimers;
  }, [schedule]);

  const reached = (p: Phase) => ORDER.indexOf(phase) >= ORDER.indexOf(p);

  return (
    <div className={styles.wrap}>
      <div
        className={styles.stage}
        data-lift={reached('lift')}
        data-pull={reached('pull')}
        data-open={reached('open')}
        data-files={reached('files')}
        style={
          {
            '--from-dx': `${FROM.dx}cqw`,
            '--from-dy': `${FROM.dy}cqw`,
            '--from-sx': FROM.sx,
            '--from-sy': FROM.sy,
          } as React.CSSProperties
        }
      >
        {/* ESTANTE */}
        <div className={styles.shelf} aria-hidden="true">
          <span className={styles.shelfTop} />
          {ROW_BASE.map((y) => (
            <span key={y} className={styles.plank} style={{ top: `${y}cqw` }} />
          ))}

          {PLACED.flat().map((s) => (
            <span
              key={s.label}
              className={`${styles.spine} ${styles[s.tone]} ${s.target ? styles.target : ''}`}
              style={{
                left: `${s.x}cqw`,
                top: `${s.y}cqw`,
                width: `${s.w}cqw`,
                height: `${s.h}cqw`,
              }}
            >
              {s.tone === 'box' ? (
                <span className={styles.boxLabel}>{s.label}</span>
              ) : (
                <span className={styles.spineLabel}>{s.label}</span>
              )}
            </span>
          ))}

          {/* Hueco que queda cuando sale la carpeta */}
          <span
            className={styles.slotShadow}
            style={{
              left: `${TARGET.x}cqw`,
              top: `${TARGET.y}cqw`,
              width: `${TARGET.w}cqw`,
              height: `${TARGET.h}cqw`,
            }}
          />
        </div>

        {/* CARPETA FRONTAL */}
        <div
          className={styles.folder}
          style={{
            left: `${FOLDER.left}cqw`,
            top: `${FOLDER.top}cqw`,
            width: `${FOLDER.w}cqw`,
            height: `${FOLDER.h}cqw`,
          }}
        >
          <span className={styles.folderTab} aria-hidden="true" />
          <span className={styles.folderBack} aria-hidden="true" />

          {/* ARCHIVOS: contenido real (lo leen lectores de pantalla y buscadores) */}
          <ul className={styles.files}>
            {FILES.map((file, i) => (
              <li
                key={file.title}
                className={styles.file}
                style={{ '--i': i } as React.CSSProperties}
              >
                <span className={styles.fileNo} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={styles.fileBody}>
                  <strong>{file.title}</strong>
                  <span>{file.text}</span>
                </span>
              </li>
            ))}
          </ul>

          <span className={styles.folderFront} aria-hidden="true">
            <span className={styles.folderLabel}>EXP-110 · Archivo central</span>
          </span>
        </div>
      </div>

      <button type="button" className={styles.replay} onClick={replay}>
        <LuRotateCcw size={13} aria-hidden="true" />
        Ver de nuevo
      </button>
    </div>
  );
}
