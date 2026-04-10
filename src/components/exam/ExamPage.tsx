"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setCurrentQuestion,
  selectAnswer,
  markReview,
  clearAnswer,
  startReview,
  tick,
} from "@/redux/slices/examSlice";

export default function ExamPage() {
  const dispatch = useAppDispatch();

  const router = useRouter()
  const {
    questions,
    currentQuestion,
    answers,
    questionStatus,
    timeLeft,
  } = useAppSelector((s) => s.exam);

  const q = questions[currentQuestion];

  // TIMER
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(tick());
    }, 1000);
    return () => clearInterval(interval);
  }, [dispatch]);

  // AUTO SUBMIT
  useEffect(() => {
    if (timeLeft === 0) {
      dispatch(startReview());
    }
  }, [timeLeft, dispatch]);

  const formatTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;

    return `${String(h).padStart(2, "0")}:${String(m).padStart(
      2,
      "0"
    )}:${String(s).padStart(2, "0")}`;
  };

  if (!q) return <div className="p-10">No Questions</div>;

  const goToSubject = (subject: string) => {
    const index = questions.findIndex((q) => q.subject === subject);
    if (index !== -1) {
      dispatch(setCurrentQuestion(index));
    }
  };

  const answered = Object.keys(answers).length;
  const marked = Object.values(questionStatus).filter(
    (s) => s === "marked"
  ).length;
  const visited = Object.values(questionStatus).filter(
    (s) => s === "visited"
  ).length;
  const notVisited = Object.values(questionStatus).filter(
    (s) => s === "not-visited"
  ).length;
  const notAnswered = visited;

  return (
    <div className="min-h-screen bg-[#f5f6fa]">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-4 sm:px-6 py-4 bg-white border-b">

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center text-white">
            💡
          </div>

          <div>
            <h1 className="font-semibold text-lg">JEE Mock Test</h1>
            <p className="text-sm text-gray-500">Attempt #1</p>
          </div>
        </div>

        {/* TIMER */}
        <div className="relative bg-red-500 text-white px-8 py-3 rounded-2xl shadow-lg text-center">
          <div className="absolute inset-0 rounded-2xl blur-xl bg-red-400 opacity-50"></div>
          <div className="relative">
            <p className="text-xs opacity-80">Time Remaining</p>
            <p className="text-xl font-bold">{formatTime(timeLeft)}</p>
          </div>
        </div>

        {/* ACTION */}
        <div className="flex items-center gap-3">
          <button
           onClick={() => {
  dispatch(startReview());
  router.push("/result"); 
}}
            className="relative bg-green-500 text-white px-5 py-2 rounded-lg shadow-lg overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <span className="absolute inset-0 bg-green-400 blur-xl opacity-40"></span>
            <span className="relative">Submit Test</span>
          </button>

          <button className="bg-gray-200 w-10 h-10 rounded-lg flex items-center justify-center hover:bg-gray-300 cursor-pointer">
            ✕
          </button>
        </div>
      </div>

      {/* MAIN */}
      <div className="flex flex-col lg:flex-row">

        {/* LEFT */}
        <div className="w-full lg:w-[75%] p-4 sm:p-6">

          {/* SUBJECT */}
          <div className="flex gap-3 mb-6 flex-wrap">

  <button
    onClick={() => goToSubject("physics")}
    className={`px-4 py-2 rounded-full cursor-pointer transition-all duration-300 ${
      q.subject === "physics"
        ? "bg-indigo-500 text-white shadow-md scale-105"
        : "bg-gray-200 hover:scale-105"
    }`}
  >
    Physics
  </button>

  <button
    onClick={() => goToSubject("chemistry")}
    className={`px-4 py-2 rounded-full cursor-pointer transition-all duration-300 ${
      q.subject === "chemistry"
        ? "bg-indigo-500 text-white shadow-md scale-105"
        : "bg-gray-200 hover:scale-105"
    }`}
  >
    Chemistry
  </button>

  <button
    onClick={() => goToSubject("math")}
    className={`px-4 py-2 rounded-full cursor-pointer transition-all duration-300 ${
      q.subject === "math"
        ? "bg-indigo-500 text-white shadow-md scale-105"
        : "bg-gray-200 hover:scale-105"
    }`}
  >
    Mathematics
  </button>

</div>

          {/* META */}
          <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
            <div className="flex gap-2 items-center">
              <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm">
                Question {currentQuestion + 1}/{questions.length}
              </span>
              <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">
                {q.subject.toUpperCase()}
              </span>
            </div>
            <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
              +4 / -1
            </span>
          </div>

          {/* QUESTION */}
          <div className="bg-white p-6 rounded-2xl shadow mb-6 text-gray-800">
            {q.question}
          </div>

          {/* OPTIONS */}
          <div className="space-y-4">
            {q.options.map((opt, i) => {
              const selected = answers[currentQuestion] === i;

              return (
                <div
                  key={i}
                  onClick={() =>
                    dispatch(selectAnswer({
                      qIndex: currentQuestion,
                      option: i,
                    }))
                  }
                  className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition ${
                    selected
                      ? "border-indigo-500 bg-indigo-50"
                      : "bg-white hover:shadow-md"
                  }`}
                >
                  <div className="w-8 h-8 flex items-center justify-center rounded-full border">
                    {String.fromCharCode(65 + i)}
                  </div>
                  <span>{opt}</span>
                </div>
              );
            })}
          </div>

          {/* FOOTER */}
          <div className="flex flex-col sm:flex-row justify-between mt-8 gap-4">

            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => dispatch(markReview())}
                className="px-5 py-2 rounded-lg bg-[#fef3c7] border border-yellow-300 text-black cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow"
              >
                Mark for Review
              </button>

              <button
                onClick={() => dispatch(clearAnswer())}
                className="px-5 py-2 rounded-lg bg-gray-200 border border-gray-300 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow"
              >
                Clear Response
              </button>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => dispatch(setCurrentQuestion(currentQuestion - 1))}
                className="bg-gray-800 text-white px-4 py-2 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow"
              >
                Previous
              </button>

              <button
                onClick={() => dispatch(setCurrentQuestion(currentQuestion + 1))}
                className="bg-indigo-500 text-white px-4 py-2 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow"
              >
                Save & Next →
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-full lg:w-[25%] bg-white border-t lg:border-l p-4">

          <h2 className="font-semibold mb-3">Question Navigator</h2>

          {/* LEGEND */}
          <div className="grid grid-cols-2 gap-2 text-xs mb-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div> Answered
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#e2e8f0] rounded"></div> Not Visited
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-400 rounded"></div> Not Answered
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-400 rounded"></div> Marked Review
            </div>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-5 gap-2 max-h-[300px] overflow-y-auto mb-4">
            {questions.map((_, i) => (
              <div
                key={i}
                onClick={() => dispatch(setCurrentQuestion(i))}
                className={`w-9 h-9 flex items-center justify-center rounded-md cursor-pointer text-sm transition-all duration-200 hover:scale-105 ${
                  answers[i] !== undefined
                    ? "bg-green-500 text-white"
                    : questionStatus[i] === "marked"
                    ? "bg-yellow-400 text-black"
                    : questionStatus[i] === "visited"
                    ? "bg-red-400 text-white"
                    : "bg-[#e2e8f0]"
                }`}
              >
                {i + 1}
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div className="text-sm space-y-1 border-t pt-3">
            <p>Answered: {answered}</p>
            <p>Not Answered: {notAnswered}</p>
            <p>Marked for Review: {marked}</p>
            <p>Not Visited: {notVisited}</p>
          </div>

        </div>
      </div>
    </div>
  );
}