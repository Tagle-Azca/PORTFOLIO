import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Darker_Grotesque, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { ActiveSectionProvider } from '@/components/ActiveSection';
import { CursorGlow } from '@/components/CursorGlow';
import { Nav } from '@/components/Nav';
import { SITE_DESCRIPTION, SITE_NAME, SITE_ROLE, SITE_URL } from '@/config/site';
import './globals.css';

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], axes: ['wdth'], variable: '--font-bricolage', display: 'swap' });
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });
const darker = Darker_Grotesque({ subsets: ['latin'], variable: '--font-darker', display: 'swap' });

const TITLE = `${SITE_NAME} | ${SITE_ROLE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: SITE_DESCRIPTION,
  openGraph: { title: TITLE, description: SITE_DESCRIPTION, type: 'website', siteName: SITE_NAME },
  twitter: { card: 'summary_large_image', title: TITLE, description: SITE_DESCRIPTION },
};

export const viewport: Viewport = { themeColor: '#0a0a0b', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }): React.JSX.Element {
  const fonts = [bricolage, instrument, jetbrains, darker].map((f) => f.variable).join(' ');
  return (
    <html lang="en" className={fonts}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ActiveSectionProvider>
          <Nav />
          <CursorGlow />
          {children}
        </ActiveSectionProvider>
      </body>
    </html>
  );
}
