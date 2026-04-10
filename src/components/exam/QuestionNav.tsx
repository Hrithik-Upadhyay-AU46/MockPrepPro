"use client";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setCurrentQuestion } from "@/redux/slices/examSlice";

export default function QuestionNav() {
  const dispatch = useAppDispatch();
  const { questions, questionStatus, currentQuestion } = useAppSelector(
    (s) => s.exam
  );

  return (
    <div className="grid grid-cols-5 gap-2 p-4">
      {questions.map((_, i) => {
        let bg = "bg-gray-300";

        if (questionStatus[i] === "answered") bg = "bg-green-500 text-white";
        else if (questionStatus[i] === "marked") bg = "bg-yellow-400";

        return (
          <button
            key={i}
            onClick={() => dispatch(setCurrentQuestion(i))}
            className={`w-10 h-10 rounded ${bg} ${
              currentQuestion === i ? "ring-2 ring-indigo-500" : ""
            }`}
          >
            {i + 1}
          </button>
        );
      })}
    </div>
  );
}