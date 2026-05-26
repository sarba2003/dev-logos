'use client';

import { useState, useEffect } from 'react';
import { getQuestionsForCategory, getCategoryById } from '@/data/quizData';
import LogoDisplay from './LogoDisplay';
import Results from './Results';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function Quiz({ categoryId }) {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [gameFinished, setGameFinished] = useState(false);

  const category = getCategoryById(categoryId);

  useEffect(() => {
    let q = getQuestionsForCategory(categoryId);
    q = [...q].sort(() => Math.random() - 0.5); // Shuffle
    setQuestions(q);
  }, [categoryId]);

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
    const isCorrect = answer === currentQuestion.answer;

    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(prev => prev + 1);
        setSelectedAnswer(null);
      } else {
        setGameFinished(true);
        if (score + (isCorrect ? 1 : 0) >= Math.floor(questions.length * 0.7)) {
          confetti({ particleCount: 200, spread: 80 });
        }
      }
    }, 1400);
  };

  if (!category || questions.length === 0) {
    return <div className="text-center text-2xl mt-20">Loading quiz...</div>;
  }

  if (gameFinished) {
    return <Results score={score} total={questions.length} category={category} />;
  }

  return (
    <div className="max-w-2xl mx-auto pt-12 px-4">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold mb-2">{category.title}</h2>
        <p className="text-slate-400">
          Question {currentIndex + 1} of {questions.length}
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.4 }}
        >
          <LogoDisplay logoName={currentQuestion.logo} />

          <div className="mt-12 grid grid-cols-1 gap-4">
            {currentQuestion.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(option)}
                disabled={!!selectedAnswer}
                className={`p-5 text-left rounded-2xl text-lg font-medium transition-all border
                  ${selectedAnswer
                    ? option === currentQuestion.answer
                      ? 'bg-green-600 border-green-500 text-white'
                      : option === selectedAnswer
                        ? 'bg-red-600 border-red-500 text-white'
                        : 'bg-zinc-800 border-zinc-700'
                    : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-700 hover:border-zinc-600'
                  }`}
              >
                {option}
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}