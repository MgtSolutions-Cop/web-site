import type { Metadata } from 'next';
import GestionDocumentalView from './GestionDocumentalView';

export const metadata: Metadata = {
  title: 'Consultoría en Gestión Documental y Archivo | MGD Bitforge',
  description:
    'Asesoría experta en TRD, TVD, PGD, PINAR, organización de fondos acumulados, digitalización certificada y normativa AGN en Colombia para entidades públicas y empresas.',
  keywords: [
    'Gestión Documental Colombia',
    'Consultoría Archivística',
    'Tablas de Retención Documental TRD',
    'Tablas de Valoración Documental TVD',
    'Digitalización de Archivos',
    'Normativa AGN',
    'Ley 594 de 2000',
    'Organización de Archivos',
    'Preservación Digital',
    'PGD',
    'PINAR',
  ],
};

export default function GestionDocumentalPage() {
  return <GestionDocumentalView />;
}