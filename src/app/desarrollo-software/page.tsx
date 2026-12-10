import type { Metadata } from 'next';
import SoftwareView from './SoftwareView';

export const metadata: Metadata = {
  title: 'Desarrollo de Software y Prometeo SGD',
  description:
    'Fábrica de software a la medida en Colombia: plataformas web, productos SaaS, integraciones, automatización y apps. Creadores de Prometeo, el sistema de gestión documental moderno.',
  keywords: [
    'Desarrollo de software a la medida',
    'Fábrica de software Colombia',
    'Desarrollo SaaS',
    'Integraciones API',
    'Automatización de procesos',
    'n8n',
    'Apps móviles',
    'Prometeo SGD',
    'Sistema de gestión documental',
  ],
};

export default function SoftwarePage() {
  return <SoftwareView />;
}
