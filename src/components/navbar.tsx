'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import styles from './Navbar.module.css';
import SplitText from '../componentsReact/SplitText';
const NAV_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Gestión Documental', href: '/gestion-documental' },
  { label: 'Software', href: '/desarrollo-software' },
  { label: 'Prometeo', href: '/desarrollo-software#prometeo' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`${styles.navWrapper} ${isScrolled ? styles.scrolled : ''}`}
        aria-label="Navegación principal"
      >
        {/* GRUPO IZQUIERDO: ISLA ICONO + ISLA MENÚ */}
        <div className={styles.leftGroup}>
          <Link
            href="/"
            className={styles.logoPill}
            onClick={closeMenu}
            aria-label="MGD Bitforge - Ir al inicio"
          >
            {/* Cambia "/icono.png" por el nombre exacto de tu archivo en /public */}
            <Image
              src="/iconomgd.png"
              alt="MGD Bitforge"
              width={30}
              height={30}
              className={styles.logoIcon}
              priority
            />
          </Link>

          <ul className={styles.navPill}>
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${isActive ? styles.activeLink : ''}`}
                  >
                    <SplitText
                      text={item.label}
                      tag="span"
                      splitType="chars"
                      effect="rise"
                      trigger="hover"
                      hoverEffect="wave"
                      accentColor="#5c1219"
                      mask={true}
                      delay={22}
                      duration={0.4}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* DERECHA: CTA ÚNICO (SIN DOBLE ÓVALO) + HAMBURGUESA MÓVIL */}
        <div className={styles.rightActions}>
          <Link href="/#contacto" className={styles.ctaPill} onClick={closeMenu}>
            <span className={styles.ctaTextTrack}>
              <span className={styles.ctaTextPrimary}>Contactar</span>
              <span className={styles.ctaTextSecondary} aria-hidden="true">
                Contactar
              </span>
            </span>
            <FiArrowUpRight className={styles.ctaIcon} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className={styles.hamburger}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
          >
            {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </nav>

      {/* MENÚ DESPLEGABLE MÓVIL (GLASS) */}
      <div className={`${styles.mobileMenuOverlay} ${isOpen ? styles.open : ''}`}>
        <ul className={styles.mobileLinks}>
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={closeMenu}
                className={pathname === item.href ? styles.mobileActive : ''}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/#contacto" onClick={closeMenu} className={styles.mobileCta}>
              Contactarme
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}