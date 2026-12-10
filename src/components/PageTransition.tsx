'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import styles from './PageTransition.module.css';

/*
 * Transición entre páginas al estilo "cortina en franjas":
 *  1. cover:  4 franjas vinotinto entran desde la izquierda, escalonadas, y tapan la página
 *  2. hold:   sobre el color aparece el nombre de la página de destino; mientras, se navega
 *  3. reveal: con la página nueva ya montada, las franjas salen hacia la derecha
 *
 * Intercepta los clics en enlaces internos antes que next/link (fase de captura +
 * preventDefault; next/link no navega si el evento ya fue cancelado).
 */

type Stage = 'idle' | 'cover' | 'hold' | 'reveal';

const BANDS = 4;
const STAGGER_MS = 70;
const COVER_MS = 520 + STAGGER_MS * (BANDS - 1); // hasta que la última franja cubre
const MIN_HOLD_MS = 380; // tiempo mínimo con el título visible
const REVEAL_MS = 600 + STAGGER_MS * (BANDS - 1);
const FALLBACK_MS = 5000; // si la ruta no cambia (error, misma página), se revela igual

const TITLES: Record<string, string> = {
  '/': 'Inicio',
  '/gestion-documental': 'Gestión Documental',
  '/desarrollo-software': 'Desarrollo de Software',
  '/nosotros': 'Nosotros',
  '/privacidad': 'Privacidad',
  '/terminos': 'Términos',
};

function titleFor(pathname: string) {
  return TITLES[pathname.replace(/\/$/, '') || '/'] ?? 'MGD Bitforge';
}

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [stage, setStage] = useState<Stage>('idle');
  const [title, setTitle] = useState('');

  const stageRef = useRef<Stage>('idle');
  const targetPath = useRef<string | null>(null);
  const coveredAt = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const go = (next: Stage) => {
    stageRef.current = next;
    setStage(next);
  };

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const reveal = () => {
    if (stageRef.current === 'reveal' || stageRef.current === 'idle') return;
    const wait = Math.max(0, MIN_HOLD_MS - (Date.now() - coveredAt.current));
    later(() => {
      // Dos frames: garantiza que la página nueva ya se pintó bajo la cortina
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          go('reveal');
          later(() => {
            go('idle');
            targetPath.current = null;
          }, REVEAL_MS);
        })
      );
    }, wait);
  };

  // 1. Interceptar clics en enlaces internos
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onClick = (e: MouseEvent) => {
      if (prefersReduced.matches) return;
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (stageRef.current !== 'idle') {
        e.preventDefault(); // ya hay una transición en curso
        return;
      }

      const anchor = (e.target as Element | null)?.closest?.('a');
      if (!anchor || !anchor.href) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // Misma página (anclas como #metodologia o cambios solo de query): navegación normal
      if (url.pathname === window.location.pathname) return;

      e.preventDefault();
      // Descarta temporizadores de una transición anterior (p. ej. el de respaldo)
      timers.current.forEach(clearTimeout);
      timers.current = [];
      const href = url.pathname + url.search + url.hash;
      targetPath.current = url.pathname;
      setTitle(titleFor(url.pathname));
      router.prefetch(href);
      go('cover');

      later(() => {
        coveredAt.current = Date.now();
        go('hold');
        router.push(href);
        later(reveal, FALLBACK_MS);
      }, COVER_MS);
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  // 2. Cuando la ruta nueva ya está montada, revelar
  useEffect(() => {
    if (stageRef.current === 'hold' && targetPath.current === pathname) {
      reveal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, stage]);

  // Limpieza al desmontar
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <div className={styles.overlay} data-stage={stage} aria-hidden="true">
      {Array.from({ length: BANDS }, (_, i) => (
        <span
          key={i}
          className={styles.band}
          style={{ '--i': i, '--stagger': `${STAGGER_MS}ms` } as React.CSSProperties}
        />
      ))}
      <div className={styles.titleWrap}>
        <span className={styles.eyebrow}>MGD Bitforge</span>
        <span className={styles.title}>{title}</span>
      </div>
    </div>
  );
}
