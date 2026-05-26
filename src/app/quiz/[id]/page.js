'use client';

import { useParams } from 'next/navigation';
import Quiz from "@/components/Quiz";

export default function QuizPage() {
  const { id } = useParams();
  return <Quiz categoryId={id} />;
}