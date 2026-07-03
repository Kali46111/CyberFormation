"use client";

interface VideoData {
  id: number;
  youtubeId: string;
  title: string;
  description: string | null;
  duration: string | null;
  language: string;
  orderIndex: number;
}

interface VideoPlayerProps {
  videos: VideoData[];
}

const languageLabels: Record<string, { label: string; flag: string }> = {
  fr: { label: "Français", flag: "🇫🇷" },
  en: { label: "English", flag: "🇬🇧" },
};

export default function VideoPlayer({ videos }: VideoPlayerProps) {
  if (videos.length === 0) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-xl p-5">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">📺</span>
          <div>
            <h2 className="text-lg font-semibold text-white">
              Vidéos recommandées
            </h2>
            <p className="text-sm text-slate-400">
              {videos.length} vidéo{videos.length > 1 ? "s" : ""} YouTube sélectionnée{videos.length > 1 ? "s" : ""} pour cette leçon — clique pour regarder sur YouTube
            </p>
          </div>
        </div>
      </div>

      {/* Video list — each card opens YouTube */}
      <div className="space-y-3">
        {videos.map((video, index) => {
          const langInfo = languageLabels[video.language] || languageLabels.fr;
          const youtubeUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;

          return (
            <a
              key={video.id}
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block glass-card rounded-xl overflow-hidden hover:border-red-500/40 transition-all duration-200 group"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Thumbnail */}
                <div className="relative sm:w-72 shrink-0">
                  <img
                    src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                    alt={video.title}
                    className="w-full h-44 sm:h-full object-cover"
                  />
                  {/* Play overlay */}
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                    <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6 text-white ml-1" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  {/* Duration badge */}
                  {video.duration && (
                    <span className="absolute bottom-2 right-2 bg-black/85 text-white text-xs px-2 py-0.5 rounded font-medium">
                      {video.duration}
                    </span>
                  )}
                  {/* Index badge */}
                  <span className="absolute top-2 left-2 bg-black/70 text-white text-xs w-7 h-7 rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1 p-5">
                  <div className="flex items-start gap-3 mb-3">
                    {/* YouTube icon */}
                    <svg className="w-6 h-6 text-red-500 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    <h3 className="text-base font-semibold text-white group-hover:text-red-400 transition-colors leading-tight">
                      {video.title}
                    </h3>
                  </div>

                  {video.description && (
                    <p className="text-sm text-slate-400 leading-relaxed mb-3 line-clamp-2">
                      {video.description}
                    </p>
                  )}

                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 text-xs bg-slate-700/60 text-slate-300 px-2.5 py-1 rounded-full">
                      {langInfo.flag} {langInfo.label}
                    </span>
                    {video.duration && (
                      <span className="inline-flex items-center gap-1.5 text-xs bg-slate-700/60 text-slate-300 px-2.5 py-1 rounded-full">
                        ⏱ {video.duration}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-xs text-red-400 group-hover:text-red-300 transition-colors ml-auto font-medium">
                      Regarder sur YouTube
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </span>
                  </div>

                  {/* Direct link visible */}
                  <div className="mt-3 pt-3 border-t border-slate-700/50">
                    <p className="text-xs text-slate-500 truncate font-mono">
                      🔗 {youtubeUrl}
                    </p>
                  </div>
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {/* Info box */}
      <div className="glass-card rounded-xl p-4 border-cyber-blue/20">
        <div className="flex items-start gap-3">
          <span className="text-xl shrink-0">💡</span>
          <div>
            <h4 className="text-sm font-semibold text-white mb-1">Conseil d&apos;apprentissage</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Regarde d&apos;abord la vidéo sur YouTube, puis reviens relire le cours écrit pour consolider tes connaissances.
              Les vidéos en 🇫🇷 français et en 🇬🇧 anglais sont complémentaires — l&apos;anglais technique
              est essentiel en cybersécurité !
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
