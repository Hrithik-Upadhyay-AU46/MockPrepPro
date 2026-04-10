"use client";

import { useAppSelector } from "@/redux/hooks";
import OptionItem from "./OptionItem";

export default function QuestionCard() {
  const { questions, currentQuestion } = useAppSelector((s) => s.exam);

  const q = questions[currentQuestion];

  if (!q) return <div>No Question</div>;

  return (
    <>
      <div className="mb-6">
        <span className="text-sm bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full">
          Question {currentQuestion + 1}/{questions.length}
        </span>
      </div>

      <div className="bg-white rounded-xl p-6 mb-6 text-black">
        <p className="text-lg">{q.text}</p>
      </div>

      <div className="space-y-4">
        {q.options.map((opt, i) => (
          <OptionItem key={i} option={opt} index={i} />
        ))}
      </div>
    </>
  );
}