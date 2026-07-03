import Navbar from "@/components/Navbar";
import ProgressDashboard from "@/components/ProgressDashboard";

export default function ProgressionPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            📊 Ma Progression
          </h1>
          <p className="text-slate-400 max-w-2xl">
            Suis ton avancement dans les cours de cybersécurité.
            Chaque leçon terminée et chaque quiz réussi te rapproche de la maîtrise.
          </p>
        </div>
        <ProgressDashboard />
      </div>
    </div>
  );
}
