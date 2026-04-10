"use client";

import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setCurrentQuestion } from "@/redux/slices/examSlice";

export default function ReviewPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { questions, answers, currentQuestion } = useAppSelector(
    (s) => s.exam
  );

  const q = questions[currentQuestion];
  if (!q) return <div className="p-10">No Questions</div>;

  const userAnswer = answers[currentQuestion];

  // ✅ FIXED NAVIGATOR COLOR LOGIC
  const getNavColor = (index: number) => {
    const user = answers[index];
    const correct = questions[index].correct;

    if (user === undefined) return "bg-gray-200";

    if (user === correct) return "bg-green-500 text-white";

    return "bg-red-400 text-white";
  };

  return (
    <div className="min-h-screen bg-[#f5f6fa] flex flex-col lg:flex-row">

      {/* LEFT SIDE */}
      <div className="w-full lg:w-[75%] p-4 sm:p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold">Review Mode</h1>

          <button
            onClick={() => router.push("/result")}
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:scale-105 transition"
          >
            ← Back to Result
          </button>
        </div>

        {/* QUESTION INFO */}
        <div className="flex justify-between items-center mb-4">
          <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm">
            Question {currentQuestion + 1}/{questions.length}
          </span>

          <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">
            {q.subject.toUpperCase()}
          </span>
        </div>

        {/* QUESTION */}
        <div className="bg-white p-6 rounded-2xl shadow mb-6">
          {q.question}
        </div>

        {/* OPTIONS */}
        <div className="space-y-4 mb-6">
          {q.options.map((opt, i) => {
            const isUser = userAnswer === i;
            const isCorrect = q.correct === i;

            return (
              <div
                key={i}
                className={`p-4 rounded-xl border transition ${
                  isCorrect
                    ? "bg-green-100 border-green-400"
                    : isUser && !isCorrect
                    ? "bg-red-100 border-red-400"
                    : "bg-white"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span>
                    {String.fromCharCode(65 + i)}. {opt}
                  </span>

                  <div className="text-xs flex gap-2">
                    {isCorrect && (
                      <span className="bg-green-500 text-white px-2 py-1 rounded">
                        Correct
                      </span>
                    )}

                    {isUser && !isCorrect && (
                      <span className="bg-red-500 text-white px-2 py-1 rounded">
                        Your Answer
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* RESULT STATUS */}
        <div
          className={`p-4 rounded-xl mb-6 text-white ${
            userAnswer === q.correct
              ? "bg-green-500"
              : "bg-red-500"
          }`}
        >
          {userAnswer === q.correct
            ? "✔ Correct Answer"
            : "✘ Wrong Answer"}
        </div>

        {/* EXPLANATION */}
        {/* <div className="bg-indigo-50 border border-indigo-200 p-5 rounded-xl mb-6">
          <h3 className="font-semibold mb-2 text-indigo-700">
            Explanation
          </h3>
          <p className="text-gray-700">
            {q.explanation || "No explanation provided."}
          </p>
        </div> */}

        {/* NAV BUTTONS */}
        <div className="flex justify-between">
          <button
            onClick={() =>
              dispatch(setCurrentQuestion(currentQuestion - 1))
            }
            className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:scale-105 transition"
          >
            Previous
          </button>

          <button
            onClick={() =>
              dispatch(setCurrentQuestion(currentQuestion + 1))
            }
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:scale-105 transition"
          >
            Next →
          </button>
        </div>

      </div>

      {/* RIGHT SIDE (NAVIGATOR) */}
      <div className="w-full lg:w-[25%] bg-white border-t lg:border-l p-4">

        <h2 className="font-semibold mb-4">Question Navigator</h2>

        <div className="grid grid-cols-5 gap-2 max-h-[350px] overflow-y-auto">

          {questions.map((_, i) => (
            <div
              key={i}
              onClick={() => dispatch(setCurrentQuestion(i))}
              className={`w-9 h-9 flex items-center justify-center rounded cursor-pointer text-sm transition hover:scale-105
                ${
                  currentQuestion === i
                    ? "ring-2 ring-indigo-500"
                    : ""
                }
                ${getNavColor(i)}
              `}
            >
              {i + 1}
            </div>
          ))}

        </div>

        {/* LEGEND */}
        <div className="mt-6 text-sm space-y-2">
          <p className="flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded"></span> Correct
          </p>
          <p className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-400 rounded"></span> Wrong
          </p>
          <p className="flex items-center gap-2">
            <span className="w-3 h-3 bg-gray-300 rounded"></span> Not Attempted
          </p>
        </div>

      </div>
    </div>
  );
}