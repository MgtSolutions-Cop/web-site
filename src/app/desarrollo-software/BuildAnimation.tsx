'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { LuCheck, LuRotateCcw } from 'react-icons/lu';
import styles from './build.module.css';

/*
 * Animación del hero de Desarrollo de Software (par de la del estante en Gestión Documental):
 *  1. code:   el editor escribe el componente línea a línea
 *  2. app:    a la derecha se arma la aplicación (barra, menú, tarjetas, gráfica)
 *  3. deploy: el pipeline pasa Build → Pruebas → Deploy
 *  4. live:   la app queda "En producción"
 *
 * Todo se mide en "cqw" (ancho del escenario) para que escale igual en cualquier pantalla.
 */

type Phase = 'idle' | 'code' | 'app' | 'deploy' | 'live';

const TIMELINE: [Phase, number][] = [
  ['code', 500],
  ['app', 2300],
  ['deploy', 3500],
  ['live', 4900],
];

const ORDER: Phase[] = ['idle', 'code', 'app', 'deploy', 'live'];

// Líneas del editor: [sangría, tokens]
type Tok = [string, 'k' | 'f' | 's' | 'p' | 'c'];
const CODE: [number, Tok[]][] = [
  [0, [['export ', 'k'], ['function ', 'k'], ['Radicacion', 'f'], ['() {', 'p']]],
  [1, [['const ', 'k'], ['docs ', 'p'], ['= ', 'p'], ['useDocs', 'f'], ['();', 'p']]],
  [1, [['return ', 'k'], ['(', 'p']]],
  [2, [['<Panel ', 'c'], ['title=', 'p'], ['"Hoy"', 's'], ['>', 'c']]],
  [3, [['<Kpis ', 'c'], ['data=', 'p'], ['{docs}', 's'], [' />', 'c']]],
  [3, [['<Chart ', 'c'], ['range=', 'p'], ['"7d"', 's'], [' />', 'c']]],
  [2, [['</Panel>', 'c']]],
  [1, [[');', 'p']]],
  [0, [['}', 'p']]],
];

const STEPS = ['Build', 'Pruebas', 'Deploy'];
const BARS = [42, 64, 50, 78, 58, 88, 70];

export default function BuildAnimation() {
  const [phase, setPhase] = useState<Phase>('idle');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const schedule = useCallback((offset = 0) => {
    clearTimers();
    TIMELINE.forEach(([next, at]) => {
      timers.current.push(setTimeout(() => setPhase(next), at + offset));
    });
  }, []);

  const replay = () => {
    setPhase('idle');
    schedule(400);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timers.current.push(setTimeout(() => setPhase('live'), 0));
    } else {
      schedule();
    }
    return clearTimers;
  }, [schedule]);

  const at = (p: Phase) => ORDER.indexOf(phase) >= ORDER.indexOf(p);

  return (
    <div className={styles.wrap}>
      <div
        className={styles.stage}
        data-code={at('code')}
        data-app={at('app')}
        data-deploy={at('deploy')}
        data-live={at('live')}
        role="img"
        aria-label="Animación: escribimos el código, se arma la aplicación y se publica en producción"
      >
        {/* ===== Editor ===== */}
        <div className={styles.editor}>
          <div className={styles.winBar}>
            <i /><i /><i />
            <span>Radicacion.tsx</span>
          </div>
          <div className={styles.code}>
            {CODE.map(([indent, toks], i) => (
              <div
                key={i}
                className={styles.line}
                style={{ '--n': i, '--indent': indent } as React.CSSProperties}
              >
                <span className={styles.ln}>{i + 1}</span>
                <span className={styles.lineText}>
                  {toks.map(([t, kind], j) => (
                    <span key={j} className={styles[kind]}>{t}</span>
                  ))}
                </span>
              </div>
            ))}
            <span className={styles.caret} aria-hidden="true" />
          </div>
        </div>

        {/* ===== App que se arma ===== */}
        <div className={styles.app}>
          <div className={styles.appBar}>
            <span className={styles.appLogo} />
            <span className={styles.appUrl}>app.tuempresa.co</span>
            <span className={styles.liveBadge}>
              <span className={styles.liveDot} /> En producción
            </span>
          </div>
          <div className={styles.appBody}>
            <div className={styles.appSide}>
              {[0, 1, 2, 3].map((i) => (
                <span key={i} style={{ '--n': i } as React.CSSProperties} />
              ))}
            </div>
            <div className={styles.appMain}>
              <div className={styles.kpis}>
                {[
                  ['128', 'Radicados'],
                  ['96%', 'A tiempo'],
                  ['12', 'Pendientes'],
                ].map(([v, l], i) => (
                  <div key={l} className={styles.kpi} style={{ '--n': i } as React.CSSProperties}>
                    <strong>{v}</strong>
                    <span>{l}</span>
                  </div>
                ))}
              </div>
              <div className={styles.chart}>
                {BARS.map((h, i) => (
                  <span
                    key={i}
                    style={{ '--h': `${h}%`, '--n': i } as React.CSSProperties}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ===== Pipeline ===== */}
        <div className={styles.pipeline}>
          {STEPS.map((s, i) => (
            <span key={s} className={styles.step} style={{ '--n': i } as React.CSSProperties}>
              <span className={styles.stepIcon}>
                <LuCheck aria-hidden="true" />
              </span>
              {s}
            </span>
          ))}
        </div>
      </div>

      <button type="button" className={styles.replay} onClick={replay}>
        <LuRotateCcw size={13} aria-hidden="true" /> Ver de nuevo
      </button>
    </div>
  );
}
