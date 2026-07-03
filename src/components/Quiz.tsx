"use client";

import { useState } from "react";

interface QuizQuestion {
  id: number;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: string;
  explanation: string;
}

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
}

export default function Quiz({ questions, onComplete }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (questions.length === 0) {
    return null;
  }

  const current = questions[currentIndex];
  const options = [
    { key: "a", text: current.optionA },
    { key: "b", text: current.optionB },
    { key: "c", text: current.optionC },
    { key: "d", text: current.optionD },
  ];

  const handleAnswer = (key: string) => {
    if (showResult) return;
    setSelectedAnswer(key);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setShowResult(true);
    if (selectedAnswer === current.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      const finalScore = selectedAnswer === current.correctAnswer ? score : score; // score already updated
      setFinished(true);
      onComplete(Math.round((finalScore / questions.length) * 100));
    }
  };

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="glass-card rounded-xl p-8 text-center">
        <div className="text-6xl mb-4">
          {percentage >= 80 ? "🏆" : percentage >= 50 ? "📝" : "📖"}
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Quiz terminé !</h3>
        <p className="text-lg text-slate-300 mb-2">
          Score : <span className={percentage >= 80 ? "text-cyber-green" : percentage >= 50 ? "text-cyber-yellow" : "text-cyber-red"}>{score}/{questions.length}</span>
        </p>
        <p className="text-sm text-slate-400 mb-6">
          {percentage >= 80
            ? "Excellent ! Tu maîtrises ce sujet ! 🎉"
            : percentage >= 50
            ? "Pas mal ! Relis le cours pour t'améliorer."
            : "Continue d'apprendre, tu vas y arriver ! 💪"}
        </p>
        <div className="w-full bg-slate-700 rounded-full h-3 mb-4">
          <div
            className={`h-3 rounded-full transition-all duration-1000 ${
              percentage >= 80 ? "bg-cyber-green" : percentage >= 50 ? "bg-cyber-yellow" : "bg-cyber-red"
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <span>🧪</span> Quiz
        </h3>
        <span className="text-sm text-slate-400">
          Question {currentIndex + 1}/{questions.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-slate-700 rounded-full h-1.5 mb-6">
        <div
          className="h-1.5 rounded-full bg-cyber-green transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      <p className="text-white font-medium mb-6">{current.question}</p>

      <div className="space-y-3 mb-6">
        {options.map((opt) => {
          let classes = "w-full text-left p-4 rounded-lg border transition-all duration-200 ";
          if (!showResult) {
            classes += selectedAnswer === opt.key
              ? "border-cyber-green bg-cyber-green/10 text-white"
              : "border-slate-600 bg-slate-800/50 text-slate-300 hover:border-slate-400 hover:bg-slate-700/50";
          } else {
            if (opt.key === current.correctAnswer) {
              classes += "border-cyber-green bg-cyber-green/10 text-white";
            } else if (opt.key === selectedAnswer && opt.key !== current.correctAnswer) {
              classes += "border-cyber-red bg-cyber-red/10 text-white";
            } else {
              classes += "border-slate-700 bg-slate-800/30 text-slate-500";
            }
          }

          return (
            <button key={opt.key} onClick={() => handleAnswer(opt.key)} className={classes} disabled={showResult}>
              <span className="inline-flex items-center gap-3">
                <span className="w-8 h-8 rounded-full border border-current flex items-center justify-center text-sm font-bold shrink-0">
                  {opt.key.toUpperCase()}
                </span>
                <span className="text-sm">{opt.text}</span>
              </span>
            </button>
          );
        })}
      </div>

      {showResult && (
        <div className={`p-4 rounded-lg mb-4 ${
          selectedAnswer === current.correctAnswer
            ? "bg-cyber-green/10 border border-cyber-green/30"
            : "bg-cyber-red/10 border border-cyber-red/30"
        }`}>
          <p className={`text-sm font-medium mb-1 ${
            selectedAnswer === current.correctAnswer ? "text-cyber-green" : "text-cyber-red"
          }`}>
            {selectedAnswer === current.correctAnswer ? "✅ Correct !" : "❌ Incorrect"}
          </p>
          <p className="text-sm text-slate-300">{current.explanation}</p>
        </div>
      )}

      <div className="flex justify-end">
        {!showResult ? (
          <button
            onClick={handleSubmit}
            disabled={!selectedAnswer}
            className="px-6 py-2.5 bg-cyber-green/20 text-cyber-green border border-cyber-green/30 rounded-lg font-medium text-sm hover:bg-cyber-green/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            Vérifier
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-6 py-2.5 bg-cyber-blue/20 text-cyber-blue border border-cyber-blue/30 rounded-lg font-medium text-sm hover:bg-cyber-blue/30 transition-all"
          >
            {currentIndex < questions.length - 1 ? "Question suivante →" : "Voir le résultat →"}
          </button>
        )}
      </div>
    </div>
  );
}
