import type { Metadata } from 'next';
import { Afacad_Flux, Radio_Canada_Big, Red_Hat_Mono } from 'next/font/google';
import './globals.css';

const afacadFlux = Afacad_Flux({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-afacad-flux',
  display: 'swap',
});

const radioCanadaBig = Radio_Canada_Big({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-radio-canada-big',
  display: 'swap',
});

const redHatMono = Red_Hat_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-red-hat-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MSS Info — Tecnologia, Suporte e Soluções de TI',
  description:
    'Suporte técnico e soluções de TI para empresas (B2B) e residências ou home office. Manutenção, redes, servidores, cloud e atendimento rápido.',
  openGraph: {
    title: 'MSS Info — Tecnologia, Suporte e Soluções de TI',
    description:
      'Suporte técnico e soluções de TI para empresas (B2B) e residências ou home office.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MSS Info — Tecnologia, Suporte e Soluções de TI',
    description:
      'Suporte técnico e soluções de TI para empresas (B2B) e residências ou home office.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${afacadFlux.variable} ${radioCanadaBig.variable} ${redHatMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
