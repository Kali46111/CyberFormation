"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

interface Course {
  id: number;
  title: string;
  slug: string;
  icon: string;
  color: string;
  level: string;
  lessonCount: number;
}

interface Progress {
  lessonId: number;
  completed: boolean;
  quizScore: number | null;
}

interface LessonInfo {
  id: number;
  courseId: number;
  title: string;
}

function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let sessionId = localStorage.getItem("cyber_session_id");
  if (!sessionId) {
    sessionId = "session_" + Math.random().toString(36).substring(2) + Date.now().toString(36);
    localStorage.setItem("cyber_session_id", sessionId);
  }
  return sessionId;
}

export default function ProgressDashboard() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [progress, setProgress] = useState<Progress[]>([]);
  const [allLessons, setAllLessons] = useState<LessonInfo[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [coursesRes, progressRes] = await Promise.all([
        fetch("/api/courses"),
        fetch(`/api/progress?sessionId=${getSessionId()}`),
      ]);

      if (coursesRes.ok) {
        const coursesData = await coursesRes.json();
        setCourses(coursesData);

        // Fetch lessons for each course
        const lessonsPromises = coursesData.map(async (course: Course) => {
          const res = await fetch(`/api/courses/${course.slug}`);
          if (res.ok) {
            const data = await res.json();
            return data.lessons?.map((l: { id: number; courseId: number; title: string }) => ({
              id: l.id,
              courseId: l.courseId,
              title: l.title,
            })) || [];
          }
          return [];
        });

        const allLessonsData = await Promise.all(lessonsPromises);
        setAllLessons(allLessonsData.flat());
      }

      if (progressRes.ok) {
        setProgress(await progressRes.json());
      }
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="text-4xl animate-pulse mb-4">🔄</div>
          <p className="text-slate-400">Chargement...</p>
        </div>
      </div>
    );
  }

  const completedLessons = progress.filter((p) => p.completed);
  const totalLessons = allLessons.length;
  const overallPercentage = totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0;
  const quizScores = progress.filter((p) => p.quizScore !== null).map((p) => p.quizScore as number);
  const averageScore = quizScores.length > 0 ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length) : 0;

  const levelLabels: Record<string, string> = {
    beginner: "Débutant",
    intermediate: "Intermédiaire",
    advanced: "Avancé",
  };

  return (
    <div>
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <div className="glass-card rounded-xl p-6">
          <div className="text-3xl mb-2">📖</div>
          <div className="text-2xl font-bold text-white">{completedLessons.length}</div>
          <div className="text-sm text-slate-400">Leçons terminées</div>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="text-3xl mb-2">📊</div>
          <div className="text-2xl font-bold text-cyber-green">{overallPercentage}%</div>
          <div className="text-sm text-slate-400">Progression globale</div>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="text-3xl mb-2">🧪</div>
          <div className="text-2xl font-bold text-cyber-blue">{quizScores.length}</div>
          <div className="text-sm text-slate-400">Quiz complétés</div>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="text-3xl mb-2">🏆</div>
          <div className="text-2xl font-bold text-cyber-yellow">{averageScore}%</div>
          <div className="text-sm text-slate-400">Score moyen aux quiz</div>
        </div>
      </div>

      {/* Overall Progress Bar */}
      <div className="glass-card rounded-xl p-6 mb-10">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-white">Progression globale</h2>
          <span className="text-sm text-cyber-green font-medium">{overallPercentage}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-4">
          <div
            className="h-4 rounded-full bg-gradient-to-r from-cyber-green via-cyber-blue to-cyber-purple transition-all duration-1000"
            style={{ width: `${overallPercentage}%` }}
          />
        </div>
        <p className="text-xs text-slate-400 mt-2">
          {completedLessons.length} sur {totalLessons} leçons complétées
        </p>
      </div>

      {/* Course-by-course progress */}
      <h2 className="text-xl font-bold text-white mb-6">Détail par cours</h2>
      <div className="space-y-4">
        {courses.map((course) => {
          const courseLessons = allLessons.filter((l) => l.courseId === course.id);
          const completedInCourse = courseLessons.filter((l) =>
            progress.some((p) => p.lessonId === l.id && p.completed)
          );
          const coursePercentage = courseLessons.length > 0
            ? Math.round((completedInCourse.length / courseLessons.length) * 100)
            : 0;

          return (
            <Link
              key={course.id}
              href={`/cours/${course.slug}`}
              className="glass-card rounded-xl p-6 block hover:border-cyber-green/30 transition-all group"
            >
              <div className="flex items-center gap-4 mb-3">
                <span className="text-3xl">{course.icon}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold group-hover:text-cyber-green transition-colors truncate">
                    {course.title}
                  </h3>
                  <span className="text-xs text-slate-400">{levelLabels[course.level] || course.level}</span>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-lg font-bold text-cyber-green">{coursePercentage}%</span>
                  <p className="text-xs text-slate-400">
                    {completedInCourse.length}/{courseLessons.length} leçons
                  </p>
                </div>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full bg-gradient-to-r ${course.color} transition-all duration-500`}
                  style={{ width: `${coursePercentage}%` }}
                />
              </div>
            </Link>
          );
        })}
      </div>

      {courses.length === 0 && (
        <div className="glass-card rounded-xl p-12 text-center">
          <span className="text-5xl block mb-4">🚀</span>
          <h3 className="text-xl font-semibold text-white mb-2">Aucun cours commencé</h3>
          <p className="text-slate-400 mb-6">Commence à explorer les cours de cybersécurité !</p>
          <Link
            href="/cours"
            className="inline-flex items-center gap-2 px-6 py-3 bg-cyber-green text-cyber-dark font-bold rounded-xl hover:bg-cyber-green/90 transition-all"
          >
            Explorer les cours →
          </Link>
        </div>
      )}

      {/* Achievements section */}
      {completedLessons.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-bold text-white mb-6">🏅 Badges</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { emoji: "🌱", title: "Premier pas", desc: "Première leçon terminée", unlocked: completedLessons.length >= 1 },
              { emoji: "📚", title: "Étudiant", desc: "3 leçons terminées", unlocked: completedLessons.length >= 3 },
              { emoji: "🧠", title: "Érudit", desc: "5 leçons terminées", unlocked: completedLessons.length >= 5 },
              { emoji: "🏆", title: "Expert", desc: "Toutes les leçons", unlocked: completedLessons.length >= totalLessons && totalLessons > 0 },
              { emoji: "🎯", title: "Précis", desc: "Quiz à 100%", unlocked: quizScores.some((s) => s === 100) },
              { emoji: "⭐", title: "Brillant", desc: "Moyenne > 80%", unlocked: averageScore >= 80 && quizScores.length > 0 },
              { emoji: "🔐", title: "Crypto Master", desc: "Cours crypto terminé", unlocked: false },
              { emoji: "⚔️", title: "Pentester", desc: "Cours pentest terminé", unlocked: false },
            ].map((badge, i) => (
              <div
                key={i}
                className={`glass-card rounded-xl p-4 text-center transition-all ${
                  badge.unlocked ? "border-cyber-green/30" : "opacity-40"
                }`}
              >
                <span className="text-3xl block mb-2">{badge.emoji}</span>
                <h4 className="text-sm font-semibold text-white">{badge.title}</h4>
                <p className="text-xs text-slate-400">{badge.desc}</p>
                {badge.unlocked && (
                  <span className="text-xs text-cyber-green mt-1 block">✓ Débloqué</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
