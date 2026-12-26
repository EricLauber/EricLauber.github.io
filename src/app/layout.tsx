import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Plus_Jakarta_Sans } from 'next/font/google'
import { Inter } from 'next/font/google'
import "./globals.css";
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { analytics } from '@/lib/site'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
})

const inter = Inter({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  // Every relative URL in page metadata (canonical links and the social
  // preview image) resolves against the real domain, whichever address
  // served the page.
  metadataBase: new URL('https://www.ericlauber.com'),
  title: {
    default: 'Eric Lauber',
    template: '%s · Eric Lauber',
  },
  description:
    'Eric Lauber leads software engineering teams and writes about engineering, leading people, and his personal projects.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                let stored = null;
                try { stored = localStorage.getItem('theme'); } catch (e) {}
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                const isDark = stored === 'dark' || (!stored && prefersDark);
                if (isDark) document.documentElement.classList.add('dark');
              })();
            `,
          }}
        />
        <script
          defer
          src={analytics.scriptSrc}
          data-website-id={analytics.websiteId}
          data-domains={analytics.domains}
          data-do-not-track="true"
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${plusJakarta.variable} ${inter.variable}`}>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-accent-solid focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Nav />
        <div id="content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}