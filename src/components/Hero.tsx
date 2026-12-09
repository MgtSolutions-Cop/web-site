'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FiArrowDownRight } from 'react-icons/fi';
import Iridescence from './Iridescence';
import styles from './Hero.module.css';

const HERO_WORDS = [
  'Somos',
  'la',
  'alianza',
  'estratégica',
  'que',
  'necesita',
  'tu',
  'entidad.',
];

export default function Hero() {
  return (
    <section className={styles.heroWrapper} aria-label="Presentación MGD Bitforge">
      <div className={styles.heroCard}>
        {/* Fondo WebGL recortado dentro de los bordes redondeados */}
        <div className={styles.heroBgClip}>
          <Iridescence
            primaryColor="#e1e1e1"
            secondaryColor="#5c1219"
            colorBalance={0.38}
            speed={0.65}
            amplitude={0.08}
            mouseReact={true}
          />
          <div className={styles.heroOverlay} />
        </div>

        <div className={styles.heroGrid}>
          <div className={styles.leftColumn}>
            {/* ISLA DEL LOGO */}
            <div className={styles.logoBadge}>
              <Image
                src="/logo-mgd.png"
                alt="MGD Bitforge"
                width={380}
                height={120}
                className={styles.brandLogo}
                priority
              />
            </div>

            {/* BLOQUE INFERIOR */}
            <div className={styles.sloganBlock}>
              <span className={styles.sloganTag}>Software &amp; Gestión Documental</span>

              <h1 className={styles.sloganTitle}>
                {HERO_WORDS.map((word, index) => (
                  <span key={`${word}-${index}`} className={styles.wordMask}>
                    <span
                      className={styles.wordInner}
                      style={{ animationDelay: `${0.12 + index * 0.065}s` }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </h1>

              <div className={styles.sloganActions}>
                <Link href="#servicios" className={styles.primaryCta}>
                  Explorar soluciones
                  <FiArrowDownRight className={styles.ctaIcon} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* PERSONA MÁS GRANDE Y DESPLAZADA A LA IZQUIERDA */}
          <div className={styles.rightColumn}>
            <div className={styles.personStage}>
              <Image
                src="/persona-hero2.png"
                alt="Especialista MGD Bitforge"
                fill
                sizes="(max-width: 960px) 100vw, 55vw"
                className={styles.personImage}
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}