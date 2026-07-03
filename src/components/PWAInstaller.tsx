"use client";

import { useState, useEffect } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function PWAInstaller() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSInstructions, setShowIOSInstructions] = useState(false);

  useEffect(() => {
    // Check if already installed
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches;
    if (isStandalone) return;

    // Check if dismissed recently
    const dismissed = localStorage.getItem("pwa_install_dismissed");
    if (dismissed) {
      const dismissedTime = parseInt(dismissed, 10);
      const daysSinceDismissed = (Date.now() - dismissedTime) / (1000 * 60 * 60 * 24);
      if (daysSinceDismissed < 7) return; // Don't show for 7 days after dismiss
    }

    // Detect iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as unknown as { MSStream?: unknown }).MSStream;
    setIsIOS(isIOSDevice);

    // For Android/Desktop, listen for install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Show banner after a short delay
      setTimeout(() => setShowInstallBanner(true), 3000);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // For iOS, show custom instructions after delay
    if (isIOSDevice) {
      setTimeout(() => setShowInstallBanner(true), 5000);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSInstructions(true);
      return;
    }

    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      console.log("✅ App installée");
    }

    setDeferredPrompt(null);
    setShowInstallBanner(false);
  };

  const handleDismiss = () => {
    setShowInstallBanner(false);
    setShowIOSInstructions(false);
    localStorage.setItem("pwa_install_dismissed", Date.now().toString());
  };

  if (!showInstallBanner) return null;

  return (
    <>
      {/* Install Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6">
        <div className="max-w-lg mx-auto glass-card rounded-2xl p-4 sm:p-5 border border-cyber-green/30 shadow-2xl shadow-cyber-green/10">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyber-green/20 to-cyber-blue/20 flex items-center justify-center shrink-0">
              <span className="text-2xl">📱</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-semibold text-sm sm:text-base mb-1">
                Installer CyberFormation
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isIOS
                  ? "Ajoute l'app à ton écran d'accueil pour un accès rapide et hors-ligne !"
                  : "Installe l'app sur ton appareil pour y accéder rapidement, même hors-ligne !"}
              </p>
              <div className="flex items-center gap-2 mt-3">
                <button
                  onClick={handleInstallClick}
                  className="px-4 py-2 bg-cyber-green text-cyber-dark font-semibold text-xs sm:text-sm rounded-lg hover:bg-cyber-green/90 transition-all"
                >
                  {isIOS ? "Comment faire ?" : "📥 Installer"}
                </button>
                <button
                  onClick={handleDismiss}
                  className="px-4 py-2 text-slate-400 hover:text-white text-xs sm:text-sm transition-colors"
                >
                  Plus tard
                </button>
              </div>
            </div>
            <button
              onClick={handleDismiss}
              className="text-slate-500 hover:text-white text-xl leading-none shrink-0"
            >
              ×
            </button>
          </div>
        </div>
      </div>

      {/* iOS Instructions Modal */}
      {showIOSInstructions && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md glass-card rounded-2xl p-6 border border-cyber-green/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">
                📱 Installer sur iPhone/iPad
              </h3>
              <button onClick={handleDismiss} className="text-slate-400 hover:text-white text-2xl">
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-cyber-blue/20 text-cyber-blue flex items-center justify-center text-sm font-bold shrink-0">
                  1
                </span>
                <div>
                  <p className="text-sm text-white">Appuie sur le bouton <strong>Partager</strong></p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    C&apos;est l&apos;icône <span className="inline-block w-5 h-5 align-middle">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="text-cyber-blue">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </span> en bas de Safari
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-cyber-blue/20 text-cyber-blue flex items-center justify-center text-sm font-bold shrink-0">
                  2
                </span>
                <div>
                  <p className="text-sm text-white">Fais défiler et appuie sur</p>
                  <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                    <span className="text-lg">➕</span> <strong>&quot;Sur l&apos;écran d&apos;accueil&quot;</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-cyber-green/20 text-cyber-green flex items-center justify-center text-sm font-bold shrink-0">
                  3
                </span>
                <div>
                  <p className="text-sm text-white">Confirme en appuyant sur <strong>Ajouter</strong></p>
                  <p className="text-xs text-slate-400 mt-0.5">L&apos;app sera ajoutée à ton écran d&apos;accueil !</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleDismiss}
              className="w-full mt-6 py-3 bg-cyber-green/20 text-cyber-green border border-cyber-green/30 rounded-lg font-medium text-sm hover:bg-cyber-green/30 transition-all"
            >
              Compris ! 👍
            </button>
          </div>
        </div>
      )}
    </>
  );
}
