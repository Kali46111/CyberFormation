"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SeedButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSeed = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/seed", { method: "POST" });
      if (res.ok) {
        router.refresh();
      } else {
        setError("Erreur lors de l'initialisation");
      }
    } catch {
      setError("Erreur de connexion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleSeed}
        disabled={loading}
        className="px-8 py-3 bg-cyber-green text-cyber-dark font-bold rounded-xl hover:bg-cyber-green/90 disabled:opacity-50 transition-all"
      >
        {loading ? "⏳ Chargement..." : "🚀 Charger les cours"}
      </button>
      {error && <p className="text-cyber-red text-sm mt-2">{error}</p>}
    </div>
  );
}
