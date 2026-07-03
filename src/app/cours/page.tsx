import Navbar from "@/components/Navbar";
import CourseCard from "@/components/CourseCard";
import SeedButton from "@/components/SeedButton";
import { db } from "@/db";
import { courses, lessons } from "@/db/schema";
import { asc, count, eq } from "drizzle-orm";

async function getCourses() {
  try {
    const allCourses = await db
      .select()
      .from(courses)
      .orderBy(asc(courses.orderIndex));

    return await Promise.all(
      allCourses.map(async (course) => {
        const [lessonCount] = await db
          .select({ count: count() })
          .from(lessons)
          .where(eq(lessons.courseId, course.id));
        return { ...course, lessonCount: lessonCount.count };
      })
    );
  } catch {
    return [];
  }
}

export default async function CoursesPage() {
  const allCourses = await getCourses();

  const levels = [
    { key: "beginner", title: "🟢 Débutant", desc: "Les fondamentaux pour bien démarrer" },
    { key: "intermediate", title: "🟡 Intermédiaire", desc: "Approfondis tes compétences techniques" },
    { key: "advanced", title: "🔴 Avancé", desc: "Techniques avancées pour les experts" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            📚 Catalogue des Cours
          </h1>
          <p className="text-slate-400 max-w-2xl">
            Explore nos cours de cybersécurité organisés par niveau. Chaque cours contient
            des leçons théoriques, des exemples de code et des quiz pour valider tes acquis.
          </p>
        </div>

        {/* Roadmap */}
        <div className="glass-card rounded-xl p-6 mb-12">
          <h2 className="text-lg font-semibold text-white mb-4">🗺️ Parcours recommandé</h2>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {levels.map((level, i) => (
              <div key={level.key} className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-300">{level.title}</span>
                </div>
                {i < levels.length - 1 && (
                  <span className="hidden sm:block text-slate-600">→</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {allCourses.length === 0 ? (
          <div className="glass-card rounded-xl p-12 text-center">
            <span className="text-5xl mb-4 block">🔧</span>
            <h3 className="text-xl font-semibold text-white mb-2">Base de données vide</h3>
            <p className="text-slate-400 mb-6">Initialise la base de données pour charger les cours.</p>
            <SeedButton />
          </div>
        ) : (
          levels.map((level) => {
            const filtered = allCourses.filter((c) => c.level === level.key);
            if (filtered.length === 0) return null;
            return (
              <section key={level.key} className="mb-12">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white">{level.title}</h2>
                  <p className="text-sm text-slate-400 mt-1">{level.desc}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.map((course) => (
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
            );
          })
        )}
      </div>
    </div>
  );
}
