import '../src/index.css';
import '../src/App.css';

export const metadata = {
  metadataBase: new URL('https://pablo-garcia-flores.vercel.app'),
  title: 'Pablo Fabricio García Flores | Gestión de activos y procesos',
  description: 'Perfil profesional de Pablo Fabricio García Flores: gestión de activos, control operativo, trazabilidad y automatización de procesos.',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Pablo Fabricio García Flores | Gestión de activos y procesos',
    description: 'Experiencia en gestión patrimonial, control de inventarios, validación contractual y automatización operativa.',
    images: ['/og-preview.png'],
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="theme-dark">
      <body>{children}</body>
    </html>
  );
}
