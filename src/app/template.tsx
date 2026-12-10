import styles from './template.module.css';

// A diferencia del layout, el template se vuelve a montar en cada navegación,
// así que sus animaciones CSS se reproducen cada vez que se cambia de página.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className={styles.routeBar} aria-hidden="true" />
      <div className={styles.pageEnter}>{children}</div>
    </>
  );
}
