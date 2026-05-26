'use client';

import Link from "next/link";
import { Play } from "lucide-react";
import { categories } from "@/data/quizData";

export default function CategoryGrid() {
  return (
    <div className="max-w-5xl mx-auto px-4">
      {/* Welcome Message */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 text-white">
          Tech Logo Quiz
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Hey! Welcome to the platform where you can test your knowledge 
          about popular developer and technology logos.
        </p>
        <p className="text-slate-500 mt-3">
          Choose a category and start the challenge!
        </p>
      </div>

      {/* Simple Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Link key={category.id} href={`/quiz/${category.id}`}>
            <div className="group bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 hover:border-zinc-600 
              rounded-2xl p-8 transition-all duration-200 hover:shadow-md">
              
              <div className="flex justify-between items-start">
                {/* <div className="text-5xl mb-6">
                  {category.icon}
                </div> */}
                {/* <div className="text-sm bg-zinc-800 px-3 py-1 rounded-full text-slate-400">
                  {category.questionCount}
                </div> */}
              </div>

              <h3 className="text-2xl font-semibold text-white mb-2">
                {category.title}
              </h3>
              
              {/* <p className="text-slate-400 text-base">
                {category.description}
              </p> */}

              <div className="mt-8 flex items-center gap-2 text-blue-400 font-medium group-hover:gap-3 transition-all">
                Start Quiz
                <Play className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}