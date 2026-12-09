import type { Metadata } from 'next';
import Link from 'next/link';
import {
  LuCode, LuFlame, LuLayers, LuSmartphone, LuCloudCog, LuArrowRight, LuShare2,
  LuRocket, LuBrush, LuShieldCheck, LuWorkflow, LuSearch, LuPencilRuler,
  LuCodeXml, LuServer, LuCheck,
} from "react-icons/lu";
import { TbBrandNextjs, TbBrandReact, TbBrandTypescript } from "react-icons/tb";
import { FaNodeJs } from "react-icons/fa";
import { SiSupabase, SiPostgresql } from "react-icons/si";
import ShapeWaves from '@/componentsReact/ShapeWaves';
import OrbitImages from '@/componentsReact/OrbitImages';
import styles from './software.module.css';

export const metadata: Metadata = {
  title: 'Desarrollo de Software y Prometeo SGD | MGD Bitforge',
  description: 'Fábrica de software a la medida y creadores de Prometeo: El sistema de gestión documental moderno que reemplaza a los tradicionales.',
};

const techs = [
  { icon: TbBrandNextjs, name: "Next.js" },
  { icon: TbBrandReact, name: "React" },
  { icon: TbBrandTypescript, name: "TypeScript" },
  { icon: FaNodeJs, name: "Node.js" },
  { icon: SiPostgresql, name: "PostgreSQL" },
  { icon: SiSupabase, name: "Supabase" },
  { icon: LuShare2, name: "n8n" },
];

const services = [
  { icon: LuCode, title: "Software a la Medida", text: "Desarrollamos exactamente lo que tu negocio necesita. Sin plantillas genéricas. Arquitecturas robustas que crecen contigo." },
  { icon: LuCloudCog, title: "Desarrollo SaaS", text: "Creamos productos de Software como Servicio. Tenemos nuestros propios productos en incubadora y podemos ayudarte a lanzar el tuyo." },
  { icon: LuLayers, title: "Integraciones & API", text: "Conectamos tus sistemas actuales. Hacemos que tu CRM hable con tu ERP y tu sitio web." },
  { icon: LuWorkflow, title: "Automatización", text: "Flujos con n8n y procesos automáticos que eliminan tareas repetitivas y reducen errores humanos." },
  { icon: LuSmartphone, title: "Apps Móviles", text: "Extensiones nativas o híbridas de tus sistemas para llevar el control en el bolsillo. Android & iOS." },
  { icon: LuShieldCheck, title: "Seguridad & Soporte", text: "Buenas prácticas desde el diseño, copias de seguridad y acompañamiento continuo después de salir a producción." },
];

const steps = [
  { icon: LuSearch, title: "Descubrimiento", text: "Entendemos tu operación, tus usuarios y el problema real antes de escribir una línea de código." },
  { icon: LuPencilRuler, title: "Diseño", text: "Prototipos y arquitectura validados contigo para evitar sorpresas a mitad del proyecto." },
  { icon: LuCodeXml, title: "Desarrollo", text: "Entregas iterativas: ves avances funcionales cada pocas semanas, no solo al final." },
  { icon: LuServer, title: "Despliegue", text: "Publicamos en la nube, capacitamos a tu equipo y seguimos a tu lado con soporte." },
];

const stats = [
  { value: "100%", label: "Código a la medida" },
  { value: "Cloud", label: "Arquitectura nativa" },
  { value: "Ágil", label: "Entregas iterativas" },
  { value: "24/7", label: "Disponibilidad" },
];

function TechMarquee() {
  // Duplicamos la lista para crear el efecto de scroll infinito sin cortes
  const marqueeItems = [...techs, ...techs];
  return (
    <div className={styles.marqueeContainer}>
      <div className={styles.marqueeTrack}>
        {marqueeItems.map((tech, index) => (
          <div key={index} className={styles.techItem} aria-hidden={index >= techs.length}>
            <tech.icon className={styles.techIcon} />
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SoftwarePage() {
  return (
    <div className={styles.mainContainer}>

      {/* --- HERO con fondo animado ShapeWaves --- */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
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

        <div className={styles.heroContent}>
          <div className={styles.statusBadge}>
            <span className={styles.blink}>_</span> Compilando Soluciones
          </div>

          <h1 className={styles.title}>
            Ingeniería de Software <br /><span className={styles.redText}>Sin Límites</span>
          </h1>
          <p className={styles.subtitle}>
            Desde plataformas SaaS escalables hasta sistemas corporativos a la medida.
            No solo escribimos código, construimos el motor digital de tu empresa.
          </p>

          <div className={styles.heroActions}>
            <Link href="/?service=software#contacto" className={styles.primaryBtn}>
              Cotizar proyecto <LuArrowRight />
            </Link>
            <Link href="#prometeo" className={styles.secondaryBtn}>
              Conocer Prometeo
            </Link>
          </div>

          <TechMarquee />
        </div>
      </section>

      {/* --- CIFRAS --- */}
      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          {stats.map((s) => (
            <div key={s.label} className={styles.statItem}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* --- EL BUQUE INSIGNIA: PROMETEO --- */}
      <section id="prometeo" className={styles.prometeoSection}>
        <div className={styles.prometeoContainer}>
          <div className={styles.prometeoContent}>
            <div className={styles.prometeoBadge}>BUQUE INSIGNIA</div>
            <h2 className={styles.prometeoTitle}>
              <LuFlame className={styles.fireIcon} /> PROMETEO <span className={styles.versionText}>v1.0</span>
            </h2>
            <h3 className={styles.prometeoSubtitle}>La evolución de la Gestión Documental.</h3>

            <p className={styles.prometeoDesc}>
              Olvídate de interfaces de los años 90. <strong>Prometeo</strong> llega para competir con los gigantes (Orfeo/Siga) ofreciendo lo que ellos no tienen:
              <strong> Velocidad, Experiencia de Usuario (UX) moderna y Arquitectura Cloud nativa.</strong>
            </p>

            <ul className={styles.prometeoFeatures}>
              <li><LuRocket /> <span><strong>Rendimiento:</strong> Cargas instantáneas, sin esperas.</span></li>
              <li><LuBrush /> <span><strong>Interfaz Intuitiva:</strong> Curva de aprendizaje mínima.</span></li>
              <li><LuCloudCog /> <span><strong>Cloud Native:</strong> Accede desde cualquier lugar, seguro.</span></li>
            </ul>

            <Link href="/?service=prometeo#contacto" className={styles.primaryBtn}>
              Solicitar Demo <LuArrowRight />
            </Link>
          </div>

          <div className={styles.prometeoVisual}>
            <div className={styles.codeWindow}>
              <div className={styles.windowHeader}>
                <span className={styles.dotRed}></span>
                <span className={styles.dotYellow}></span>
                <span className={styles.dotGreen}></span>
                <span className={styles.windowTitle}>prometeo.config.ts</span>
              </div>
              <div className={styles.windowBody}>
                <code>
                  <span className={styles.cPurple}>const</span> <span className={styles.cBlue}>Prometeo</span> = <span className={styles.cYellow}>{`{`}</span><br />
                  &nbsp;&nbsp;security: <span className={styles.cGreen}>&quot;AES-256&quot;</span>,<br />
                  &nbsp;&nbsp;speed: <span className={styles.cGreen}>&quot;Lightning&quot;</span>,<br />
                  &nbsp;&nbsp;legacy_systems: <span className={styles.cRed}>false</span><br />
                  <span className={styles.cYellow}>{`}`}</span>;
                </code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICIOS --- */}
      <section className={styles.servicesSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>Servicios</span>
          <h2>Nuestro Stack de Servicios</h2>
          <p>No nos cerramos a la banda. Si lo puedes imaginar, lo podemos programar.</p>
        </div>

        <div className={styles.orbitWrap}>
          <OrbitImages
            images={services.map((s) => ({ node: <s.icon />, alt: s.title }))}
            className={styles.orbit}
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
              <div className={styles.orbitCenter}>
                <span className={styles.orbitCenterCode}>&lt;/&gt;</span>
                <span className={styles.orbitCenterLabel}>MGD Bitforge</span>
              </div>
            }
          />
        </div>

        <div className={styles.grid}>
          {services.map((s) => (
            <div key={s.title} className={styles.card}>
              <div className={styles.iconBox}><s.icon /></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- PROCESO --- */}
      <section className={styles.processSection}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>Cómo trabajamos</span>
          <h2>De la idea a producción</h2>
          <p>Un proceso claro y transparente, con avances visibles en cada etapa.</p>
        </div>

        <ol className={styles.steps}>
          {steps.map((step, i) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.stepNumber}>{String(i + 1).padStart(2, '0')}</span>
              <div className={styles.stepIcon}><step.icon /></div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* --- CTA --- */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaBox}>
          <h3>¿Tienes una idea disruptiva?</h3>
          <p>Cuéntanos tu proyecto y te respondemos con una propuesta sin compromiso.</p>
          <ul className={styles.ctaChecks}>
            <li><LuCheck /> Diagnóstico inicial gratuito</li>
            <li><LuCheck /> Propuesta con tiempos y costos claros</li>
          </ul>
          <Link href="/?service=software#contacto" className={styles.ctaLink}>
            Hablemos de Código <LuArrowRight />
          </Link>
        </div>
      </section>

    </div>
  );
}
