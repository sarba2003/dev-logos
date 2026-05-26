'use client';

import Link from 'next/link';
import { Trophy, RotateCcw, Home } from 'lucide-react';

export default function Results({ score, total, category }) {
  const percentage = Math.round((score / total) * 100);
  
  let message = "";
  let color = "";

  if (percentage >= 80) {
    message = "Excellent! You're a Tech Expert! 🏆";
    color = "text-green-400";
  } else if (percentage >= 60) {
    message = "Good Job! Solid Knowledge 💪";
    color = "text-blue-400";
  } else {
    message = "Keep Learning! You can do better 📚";
    color = "text-yellow-400";
  }

  return (
    <div className="max-w-md mx-auto text-center pt-16 px-6">
      <div className="mb-8">
        <Trophy className="w-24 h-24 mx-auto text-yellow-400 mb-6" />
        <h2 className="text-5xl font-bold mb-2">{percentage}%</h2>
        <p className="text-2xl text-slate-400">Correct Answers</p>
      </div>

      <div className={`text-2xl font-semibold mb-8 ${color}`}>
        {message}
      </div>

      <div className="bg-zinc-900 rounded-2xl p-8 mb-10">
        <p className="text-4xl font-bold mb-1">{score} <span className="text-xl text-slate-400">/ {total}</span></p>
        <p className="text-slate-400">in {category.title}</p>
      </div>

      <div className="flex flex-col gap-4">
        <Link
          href={`/quiz/${category.id}`}
          className="flex items-center justify-center gap-3 bg-white text-black font-semibold py-4 rounded-2xl hover:bg-slate-200 transition"
        >
          <RotateCcw className="w-5 h-5" />
          Play Again
        </Link>

        <Link
          href="/"
          className="flex items-center justify-center gap-3 border border-zinc-700 hover:bg-zinc-900 font-medium py-4 rounded-2xl transition"
        >
          <Home className="w-5 h-5" />
          Back to Categories
        </Link>
      </div>
    </div>
  );
}