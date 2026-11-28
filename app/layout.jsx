import '../src/index.css';
import '../src/App.css';

export const metadata = {
  metadataBase: new URL('https://pablo-garcia-flores.vercel.app'),
  title: 'Pablo García Flores | Gestión de procesos y activos',
  description: 'Perfil profesional de Pablo García Flores: gestión de activos, control operativo, trazabilidad y automatización de procesos.',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Pablo García Flores | Gestión de procesos y activos',
    description: 'Experiencia en gestión patrimonial, control de inventarios, validación contractual y automatización operativa.',
    url: 'https://pablo-garcia-flores.vercel.app/',
    siteName: 'Pablo García Flores',
    locale: 'es_EC',
    type: 'website',
    images: [{
      url: 'https://pablo-garcia-flores.vercel.app/og-preview.png',
      width: 1200,
      height: 630,
      alt: 'Pablo García Flores | Gestión de procesos y activos',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pablo García Flores | Gestión de procesos y activos',
    description: 'Experiencia en gestión patrimonial, control de inventarios, validación contractual y automatización operativa.',
    images: ['https://pablo-garcia-flores.vercel.app/og-preview.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="theme-dark">
      <body>{children}</body>
    </html>
  );
}
