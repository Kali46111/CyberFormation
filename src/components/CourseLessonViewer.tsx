"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import MarkdownRenderer from "./MarkdownRenderer";
import CodeBlock from "./CodeBlock";
import Quiz from "./Quiz";
import VideoPlayer from "./VideoPlayer";

interface QuizData {
  id: number;
  lessonId: number;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: string;
  explanation: string;
  orderIndex: number;
}

interface VideoData {
  id: number;
  lessonId: number;
  youtubeId: string;
  title: string;
  description: string | null;
  duration: string | null;
  language: string;
  orderIndex: number;
}

interface LessonData {
  id: number;
  courseId: number;
  title: string;
  slug: string;
  content: string;
  codeExample: string | null;
  codeLanguage: string | null;
  orderIndex: number;
  createdAt: Date | null;
  quizzes: QuizData[];
  videos: VideoData[];
}

interface CourseData {
  id: number;
  title: string;
  slug: string;
  description: string;
  level: string;
  icon: string;
  color: string;
  orderIndex: number;
  createdAt: Date | null;
  lessons: LessonData[];
}

interface ProgressData {
  lessonId: number;
  completed: boolean;
  quizScore: number | null;
}

const levelLabels: Record<string, { label: string; color: string }> = {
  beginner: { label: "Débutant", color: "text-emerald-400" },
  intermediate: { label: "Intermédiaire", color: "text-amber-400" },
  advanced: { label: "Avancé", color: "text-red-400" },
};

function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let sessionId = localStorage.getItem("cyber_session_id");
  if (!sessionId) {
    sessionId = "session_" + Math.random().toString(36).substring(2) + Date.now().toString(36);
    localStorage.setItem("cyber_session_id", sessionId);
  }
  return sessionId;
}

export default function CourseLessonViewer({ course }: { course: CourseData }) {
  const [activeLesson, setActiveLesson] = useState(0);
  const [activeTab, setActiveTab] = useState<"lesson" | "video" | "code" | "quiz">("lesson");
  const [progress, setProgress] = useState<ProgressData[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchProgress = useCallback(async () => {
    const sessionId = getSessionId();
    if (!sessionId) return;
    try {
      const res = await fetch(`/api/progress?sessionId=${sessionId}`);
      if (res.ok) {
        const data = await res.json();
        setProgress(data);
      }
    } catch {
      // silently fail
    }
  }, []);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  const currentLesson = course.lessons[activeLesson];
  const levelInfo = levelLabels[course.level] || levelLabels.beginner;

  const saveProgress = async (lessonId: number, completed: boolean, quizScore?: number) => {
    const sessionId = getSessionId();
    if (!sessionId) return;
    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, lessonId, completed, quizScore }),
      });
      fetchProgress();
    } catch {
      // silently fail
    }
  };

  const handleQuizComplete = (score: number) => {
    saveProgress(currentLesson.id, true, score);
  };

  const handleMarkComplete = () => {
    saveProgress(currentLesson.id, true);
  };

  const isLessonCompleted = (lessonId: number) => {
    return progress.some((p) => p.lessonId === lessonId && p.completed);
  };

  const getQuizScore = (lessonId: number) => {
    const p = progress.find((pr) => pr.lessonId === lessonId);
    return p?.quizScore ?? null;
  };

  if (!currentLesson) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <p className="text-slate-400">Aucune leçon disponible pour ce cours.</p>
        <Link href="/cours" className="text-cyber-green hover:underline mt-4 inline-block">
          ← Retour aux cours
        </Link>
      </div>
    );
  }

  const hasVideos = currentLesson.videos && currentLesson.videos.length > 0;
  const hasCode = !!currentLesson.codeExample;
  const hasQuiz = currentLesson.quizzes.length > 0;

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* Mobile sidebar toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed bottom-6 left-6 z-50 w-12 h-12 bg-cyber-green text-cyber-dark rounded-full flex items-center justify-center shadow-lg"
      >
        {sidebarOpen ? "✕" : "☰"}
      </button>

      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 fixed lg:sticky top-16 left-0 z-40 w-80 h-[calc(100vh-64px)] bg-cyber-darker border-r border-cyber-border overflow-y-auto scrollbar-thin transition-transform duration-300`}>
        <div className="p-6">
          {/* Course header */}
          <Link href="/cours" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
            ← Retour aux cours
          </Link>
          <div className="mt-4 mb-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{course.icon}</span>
              <div>
                <h2 className="text-lg font-bold text-white leading-tight">{course.title}</h2>
                <span className={`text-xs ${levelInfo.color}`}>{levelInfo.label}</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-2">{course.description}</p>
          </div>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400">Progression</span>
              <span className="text-xs text-cyber-green">
                {course.lessons.filter((l) => isLessonCompleted(l.id)).length}/{course.lessons.length}
              </span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-cyber-green to-cyber-blue transition-all duration-500"
                style={{
                  width: `${(course.lessons.filter((l) => isLessonCompleted(l.id)).length / course.lessons.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* Lesson list */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Leçons</h3>
            {course.lessons.map((lesson, index) => {
              const completed = isLessonCompleted(lesson.id);
              const score = getQuizScore(lesson.id);
              const videoCount = lesson.videos?.length || 0;
              return (
                <button
                  key={lesson.id}
                  onClick={() => {
                    setActiveLesson(index);
                    setActiveTab("lesson");
                    setSidebarOpen(false);
                  }}
                  className={`w-full text-left p-3 rounded-lg transition-all text-sm ${
                    activeLesson === index
                      ? "bg-cyber-green/10 border border-cyber-green/30 text-white"
                      : "hover:bg-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-sm shrink-0">
                      {completed ? "✅" : `${index + 1}.`}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate">{lesson.title}</span>
                      <div className="flex items-center gap-2 mt-1">
                        {score !== null && (
                          <span className="text-xs text-cyber-green">Quiz: {score}%</span>
                        )}
                        {videoCount > 0 && (
                          <span className="text-xs text-cyber-red">📺 {videoCount} vidéo{videoCount > 1 ? "s" : ""}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-8 py-8">
        {/* Lesson header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
            <span>{course.icon}</span>
            <span>{course.title}</span>
            <span>•</span>
            <span>Leçon {activeLesson + 1}/{course.lessons.length}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            {currentLesson.title}
          </h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-cyber-darker rounded-lg p-1 border border-cyber-border overflow-x-auto">
          <button
            onClick={() => setActiveTab("lesson")}
            className={`flex-1 py-2.5 px-3 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === "lesson"
                ? "bg-cyber-green/20 text-cyber-green"
                : "text-slate-400 hover:text-white"
            }`}
          >
            📖 Leçon
          </button>
          {hasVideos && (
            <button
              onClick={() => setActiveTab("video")}
              className={`flex-1 py-2.5 px-3 rounded-md text-sm font-medium transition-all whitespace-nowrap relative ${
                activeTab === "video"
                  ? "bg-red-500/20 text-red-400"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              📺 Vidéos
              <span className="ml-1.5 inline-flex items-center justify-center w-5 h-5 text-[10px] font-bold rounded-full bg-red-500/20 text-red-400">
                {currentLesson.videos.length}
              </span>
            </button>
          )}
          {hasCode && (
            <button
              onClick={() => setActiveTab("code")}
              className={`flex-1 py-2.5 px-3 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === "code"
                  ? "bg-cyber-blue/20 text-cyber-blue"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              💻 Code
            </button>
          )}
          {hasQuiz && (
            <button
              onClick={() => setActiveTab("quiz")}
              className={`flex-1 py-2.5 px-3 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === "quiz"
                  ? "bg-cyber-purple/20 text-cyber-purple"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              🧪 Quiz
            </button>
          )}
        </div>

        {/* Content */}
        {activeTab === "lesson" && (
          <div>
            <div className="glass-card rounded-xl p-6 sm:p-8 mb-8">
              <MarkdownRenderer content={currentLesson.content} />
            </div>

            {/* Video links inside the lesson content */}
            {hasVideos && (
              <div className="glass-card rounded-xl p-6 mb-6 border-red-500/20">
                <div className="flex items-center gap-3 mb-4">
                  <svg className="w-7 h-7 text-red-500 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <div>
                    <h3 className="text-white font-semibold">
                      📺 Vidéos pour approfondir cette leçon
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Clique sur un lien pour regarder la vidéo directement sur YouTube
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {currentLesson.videos.map((video, idx) => {
                    const vLang = video.language === "en" ? "🇬🇧" : "🇫🇷";
                    const youtubeUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;
                    return (
                      <a
                        key={video.id}
                        href={youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-4 p-3 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-red-500/40 hover:bg-slate-800 transition-all group"
                      >
                        {/* Thumbnail */}
                        <div className="relative w-28 sm:w-36 shrink-0 rounded-md overflow-hidden">
                          <img
                            src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                            alt={video.title}
                            className="w-full h-20 object-cover"
                          />
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                              <svg className="w-3.5 h-3.5 text-white ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          </div>
                          {video.duration && (
                            <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] px-1 py-0.5 rounded">
                              {video.duration}
                            </span>
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white group-hover:text-red-400 transition-colors leading-tight">
                            {vLang} {video.title}
                          </p>
                          {video.description && (
                            <p className="text-xs text-slate-400 mt-1 line-clamp-1">{video.description}</p>
                          )}
                          <p className="text-[11px] text-slate-500 mt-1.5 font-mono truncate group-hover:text-red-400/60 transition-colors">
                            🔗 {youtubeUrl}
                          </p>
                          <span className="inline-flex items-center gap-1 text-[11px] text-red-400 mt-1 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                            Ouvrir sur YouTube
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </span>
                        </div>

                        {/* Number */}
                        <span className="text-xs text-slate-500 font-bold shrink-0">{idx + 1}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
            
            {!isLessonCompleted(currentLesson.id) && (
              <button
                onClick={handleMarkComplete}
                className="w-full py-3 bg-cyber-green/10 text-cyber-green border border-cyber-green/30 rounded-xl font-medium hover:bg-cyber-green/20 transition-all mb-6"
              >
                ✅ Marquer comme terminé
              </button>
            )}
          </div>
        )}

        {activeTab === "video" && hasVideos && (
          <VideoPlayer videos={currentLesson.videos} />
        )}

        {activeTab === "code" && currentLesson.codeExample && (
          <div>
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-cyber-green text-lg">💻</span>
                <h2 className="text-lg font-semibold text-white">Exemple de Code</h2>
              </div>
              <p className="text-sm text-slate-400 mb-4">
                Copie ce code et exécute-le dans ton environnement Python pour pratiquer.
              </p>
            </div>
            <CodeBlock code={currentLesson.codeExample} language={currentLesson.codeLanguage || "python"} />

            <div className="glass-card rounded-xl p-4 mt-6">
              <h3 className="text-sm font-semibold text-white mb-2">💡 Conseils</h3>
              <ul className="text-xs text-slate-400 space-y-1">
                <li>• Installe Python 3.8+ sur ton système</li>
                <li>• Utilise un environnement virtuel : <code className="text-cyber-green bg-slate-800 px-1 rounded">python -m venv venv</code></li>
                <li>• Exécute avec : <code className="text-cyber-green bg-slate-800 px-1 rounded">python script.py</code></li>
                <li>• ⚠️ N&apos;utilise ces outils que sur tes propres systèmes ou avec autorisation</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === "quiz" && currentLesson.quizzes.length > 0 && (
          <Quiz questions={currentLesson.quizzes} onComplete={handleQuizComplete} />
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-cyber-border">
          <button
            onClick={() => {
              if (activeLesson > 0) {
                setActiveLesson((prev) => prev - 1);
                setActiveTab("lesson");
                window.scrollTo(0, 0);
              }
            }}
            disabled={activeLesson === 0}
            className="px-4 py-2 text-sm text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            ← Leçon précédente
          </button>
          <span className="text-xs text-slate-500">
            {activeLesson + 1} / {course.lessons.length}
          </span>
          <button
            onClick={() => {
              if (activeLesson < course.lessons.length - 1) {
                setActiveLesson((prev) => prev + 1);
                setActiveTab("lesson");
                window.scrollTo(0, 0);
              }
            }}
            disabled={activeLesson === course.lessons.length - 1}
            className="px-4 py-2 text-sm text-cyber-green hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            Leçon suivante →
          </button>
        </div>
      </main>
    </div>
  );
}
