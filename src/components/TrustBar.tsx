'use client';

import { FiShield, FiLayers, FiLock, FiCpu } from 'react-icons/fi';
import styles from './TrustBar.module.css';

const TRUST_PILLARS = [
  {
    icon: FiShield,
    code: '01',
    title: 'Normativa AGN',
    description:
      'Procesos alineados a la Ley 594 de 2000, TRD, TVD, PGD y estándares de auditoría.',
  },
  {
    icon: FiCpu,
    code: '02',
    title: 'Tecnología Propia',
    description:
      'Desarrollo a la medida e integración directa con nuestro ecosistema SGDEA Prometeo.',
  },
  {
    icon: FiLock,
    code: '03',
    title: 'Custodia & Seguridad',
    description:
      'Trazabilidad total, control de acceso y respaldo seguro para activos físicos y digitales.',
  },
  {
    icon: FiLayers,
    code: '04',
    title: 'Enfoque Institucional',
    description:
      'Metodología pensada para entidades públicas y empresas sin margen de error operativo.',
  },
];

const STANDARDS_TICKER = [
  'Ley 594 de 2000',
  'Tablas de Retención (TRD)',
  'Tablas de Valoración (TVD)',
  'PGD & PINAR',
  'Digitalización Certificada',
  'SGDEA Prometeo',
  'Firma Electrónica',
  'Arquitectura Escalable',
  'Trazabilidad Documental',
];

export default function TrustBar() {
  return (
    <section className={styles.trustSection} aria-label="Respaldo y estándares de MGD Bitforge">
      {/* Encabezado discreto de contexto */}
      <div className={styles.headerRow}>
        <span className={styles.eyebrow}>Respaldo técnico y normativo</span>
        <span className={styles.dividerLine} aria-hidden="true" />
      </div>

      {/* 4 Pilares Glass */}
      <div className={styles.pillarsGrid}>
        {TRUST_PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.code} className={styles.pillarCard}>
              <div className={styles.cardTop}>
                <div className={styles.iconBox}>
                  <Icon size={20} aria-hidden="true" />
                </div>
                <span className={styles.pillarCode}>{item.code}</span>
              </div>

              <h2 className={styles.pillarTitle}>{item.title}</h2>
              <p className={styles.pillarDesc}>{item.description}</p>
            </article>
          );
        })}
      </div>

      {/* Cinta continua (Marquee) de estándares y capacidades */}
      <div className={styles.marqueeShell} aria-label="Estándares y tecnologías">
        <div className={styles.marqueeTrack}>
          {STANDARDS_TICKER.map((label) => (
            <span key={label} className={styles.tickerItem}>
              <span className={styles.tickerDot} aria-hidden="true" />
              {label}
            </span>
          ))}
          {/* Duplicado para bucle infinito sin saltos */}
          {STANDARDS_TICKER.map((label) => (
            <span key={`dup-${label}`} className={styles.tickerItem} aria-hidden="true">
              <span className={styles.tickerDot} />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}