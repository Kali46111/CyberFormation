import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import PWAInstaller from "@/components/PWAInstaller";

export const metadata: Metadata = {
  title: "CyberFormation | Apprends la Cybersécurité",
  description: "Plateforme de formation interactive en cybersécurité - Cours, exemples de code Python et quiz. Gratuit et accessible sur PC, Android et iOS.",
  keywords: ["cybersécurité", "formation", "hacking éthique", "python", "sécurité informatique", "cours gratuit", "OWASP", "pentest"],
  authors: [{ name: "CyberFormation" }],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "CyberFormation",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: "CyberFormation | Apprends la Cybersécurité",
    description: "Formation interactive en cybersécurité avec cours, vidéos YouTube et quiz.",
    siteName: "CyberFormation",
  },
  twitter: {
    card: "summary_large_image",
    title: "CyberFormation | Apprends la Cybersécurité",
    description: "Formation interactive en cybersécurité avec cours, vidéos YouTube et quiz.",
  },
};

export const viewport: Viewport = {
  themeColor: "#00ff88",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        {/* PWA Meta Tags */}
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icons/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/icon-192x192.png" />
        <link rel="apple-touch-icon" sizes="167x167" href="/icons/icon-192x192.png" />
        
        {/* iOS Splash Screens */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="CyberFormation" />
        
        {/* Android */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="application-name" content="CyberFormation" />
        
        {/* Windows */}
        <meta name="msapplication-TileColor" content="#0a0e1a" />
        <meta name="msapplication-tap-highlight" content="no" />
      </head>
      <body className="antialiased min-h-screen">
        {children}
        <PWAInstaller />
        
        {/* Register Service Worker */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('✅ Service Worker enregistré:', registration.scope);
                    })
                    .catch(function(error) {
                      console.log('❌ Erreur Service Worker:', error);
                    });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
