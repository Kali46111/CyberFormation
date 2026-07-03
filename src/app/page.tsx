import Link from "next/link";
import Navbar from "@/components/Navbar";
import { db } from "@/db";
import { courses, lessons } from "@/db/schema";
import { asc, count, eq } from "drizzle-orm";
import CourseCard from "@/components/CourseCard";
import SeedButton from "@/components/SeedButton";

async function getCourses() {
  try {
    const allCourses = await db
      .select()
      .from(courses)
      .orderBy(asc(courses.orderIndex));

    const result = await Promise.all(
      allCourses.map(async (course) => {
        const [lessonCount] = await db
          .select({ count: count() })
          .from(lessons)
          .where(eq(lessons.courseId, course.id));
        return { ...course, lessonCount: lessonCount.count };
      })
    );
    return result;
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const allCourses = await getCourses();
  const hasCourses = allCourses.length > 0;

  const beginnerCourses = allCourses.filter((c) => c.level === "beginner");
  const intermediateCourses = allCourses.filter((c) => c.level === "intermediate");
  const advancedCourses = allCourses.filter((c) => c.level === "advanced");

  const features = [
    { icon: "📚", title: "Cours structurés", desc: "Du débutant à l'expert, avec une progression logique" },
    { icon: "💻", title: "Code interactif", desc: "Des exemples Python concrets que tu peux copier et exécuter" },
    { icon: "🧪", title: "Quiz interactifs", desc: "Teste tes connaissances après chaque leçon" },
    { icon: "📊", title: "Suivi de progression", desc: "Visualise ton avancement et tes scores" },
    { icon: "🔐", title: "Sujets essentiels", desc: "Crypto, réseau, web, pentest et plus encore" },
    { icon: "🐍", title: "Python Security", desc: "Scripts d'automatisation pour la cybersécurité" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyber-dark via-cyber-dark to-emerald-950/20" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyber-green/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyber-blue/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-cyber-green/10 border border-cyber-green/20 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
              <span className="text-sm text-cyber-green">Formation gratuite en cybersécurité</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Apprends la{" "}
              <span className="bg-gradient-to-r from-cyber-green via-cyber-blue to-cyber-purple bg-clip-text text-transparent">
                Cybersécurité
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Maîtrise les fondamentaux de la sécurité informatique avec des cours interactifs,
              des exemples de code Python et des quiz pour valider tes connaissances.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/cours"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-cyber-green/20 text-cyber-green border border-cyber-green/30 rounded-xl font-semibold hover:bg-cyber-green/30 transition-all glow-green"
              >
                🚀 Commencer maintenant
              </Link>
              <Link
                href="/progression"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 text-slate-300 border border-slate-700 rounded-xl font-semibold hover:bg-slate-700 transition-all"
              >
                📊 Ma progression
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 max-w-3xl mx-auto">
            {[
              { value: `${allCourses.length}`, label: "Cours" },
              { value: "3", label: "Niveaux" },
              { value: "Python", label: "Langage" },
              { value: "Gratuit", label: "Pour toujours" },
            ].map((stat, i) => (
              <div key={i} className="text-center glass-card rounded-xl p-4">
                <div className="text-2xl font-bold text-cyber-green">{stat.value}</div>
                <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Pourquoi CyberFormation ?</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Une plateforme conçue pour t&apos;apprendre la cybersécurité de manière pratique et progressive.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="glass-card rounded-xl p-6 hover:border-cyber-green/20 transition-colors">
              <span className="text-3xl mb-4 block">{f.icon}</span>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Courses Preview */}
      {hasCourses ? (
        <>
          {[
            { title: "🟢 Niveau Débutant", subtitle: "Commence ici si tu débutes", items: beginnerCourses },
            { title: "🟡 Niveau Intermédiaire", subtitle: "Approfondis tes connaissances", items: intermediateCourses },
            { title: "🔴 Niveau Avancé", subtitle: "Deviens un expert", items: advancedCourses },
          ].map((section, i) => (
            section.items.length > 0 && (
              <section key={i} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-white">{section.title}</h2>
                  <p className="text-slate-400 text-sm mt-1">{section.subtitle}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.items.map((course) => (
                    <CourseCard
                      key={course.id}
                      title={course.title}
                      slug={course.slug}
                      description={course.description}
                      level={course.level}
                      icon={course.icon}
                      color={course.color}
                      lessonCount={course.lessonCount}
                    />
                  ))}
                </div>
              </section>
            )
          ))}
        </>
      ) : (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="glass-card rounded-xl p-12 text-center">
            <span className="text-5xl mb-4 block">🔧</span>
            <h3 className="text-xl font-semibold text-white mb-2">Initialiser la base de données</h3>
            <p className="text-slate-400 mb-6">Clique sur le bouton pour charger les cours de cybersécurité.</p>
            <SeedButton />
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="glass-card rounded-2xl p-12 text-center bg-gradient-to-br from-cyber-card to-emerald-950/30 border-cyber-green/20">
          <h2 className="text-3xl font-bold text-white mb-4">
            Prêt à devenir un expert en cybersécurité ? 🔒
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Commence ton parcours d&apos;apprentissage dès maintenant. Chaque leçon te rapproche de la maîtrise.
          </p>
          <Link
            href="/cours"
            className="inline-flex items-center gap-2 px-8 py-4 bg-cyber-green text-cyber-dark font-bold rounded-xl hover:bg-cyber-green/90 transition-all text-lg"
          >
            Commencer gratuitement →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cyber-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-slate-500">
            🔒 CyberFormation — Formation gratuite en cybersécurité
          </p>
          <p className="text-xs text-slate-600 mt-2">
            ⚠️ Les techniques présentées sont à usage éducatif uniquement. Toujours obtenir une autorisation avant tout test.
          </p>
        </div>
      </footer>
    </div>
  );
}
