"use client";

import Link from "next/link";

interface CourseCardProps {
  title: string;
  slug: string;
  description: string;
  level: string;
  icon: string;
  color: string;
  lessonCount: number;
}

const levelLabels: Record<string, { label: string; color: string }> = {
  beginner: { label: "Débutant", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" },
  intermediate: { label: "Intermédiaire", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
  advanced: { label: "Avancé", color: "bg-red-500/20 text-red-400 border-red-500/30" },
};

export default function CourseCard({ title, slug, description, level, icon, color, lessonCount }: CourseCardProps) {
  const levelInfo = levelLabels[level] || levelLabels.beginner;

  return (
    <Link href={`/cours/${slug}`} className="group block">
      <div className="glass-card rounded-xl overflow-hidden hover:border-cyber-green/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyber-green/5 h-full">
        <div className={`h-2 bg-gradient-to-r ${color}`} />
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <span className="text-4xl float-animation inline-block">{icon}</span>
            <span className={`text-xs px-2.5 py-1 rounded-full border ${levelInfo.color}`}>
              {levelInfo.label}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyber-green transition-colors">
            {title}
          </h3>
          <p className="text-sm text-slate-400 mb-4 line-clamp-2">{description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500">
              📖 {lessonCount} leçon{lessonCount > 1 ? "s" : ""}
            </span>
            <span className="text-xs text-cyber-green opacity-0 group-hover:opacity-100 transition-opacity">
              Commencer →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
