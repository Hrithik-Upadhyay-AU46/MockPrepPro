"use client";

import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setPage } from "@/redux/slices/examSlice";

export default function ResultPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { questions, answers, questionStatus, timeLeft } =
    useAppSelector((s) => s.exam);

    // ================= RIPPLE =================
  const createRipple = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;

    const circle = document.createElement("span");
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    const rect = button.getBoundingClientRect();

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;

    circle.classList.add("ripple");

    const ripple = button.getElementsByClassName("ripple")[0];
    if (ripple) ripple.remove();

    button.appendChild(circle);
  };

  // ================= CALCULATIONS =================
  const total = questions.length;

  let correct = 0;
  let wrong = 0;
  let attempted = 0;

  questions.forEach((q, index) => {
    const userAnswer = answers[index];

    if (userAnswer !== undefined) {
      attempted++;

      if (userAnswer === q.correct) {
        correct++;
      } else {
        wrong++;
      }
    }
  });

  const score = correct * 4 - wrong;
  const accuracy =
    attempted === 0 ? 0 : Math.round((correct / attempted) * 100);

  const reviewed = Object.values(questionStatus).filter(
    (s) => s === "marked"
  ).length;

  const unattempted = total - attempted;

  // TIME
  const totalTime = 3 * 60 * 60;
  const timeTaken = totalTime - timeLeft;

  const formatTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h}h ${m}m ${s}s`;
  };

  // ================= NAVIGATION =================
  const goHome = () => {
    dispatch(setPage("landing"));
    router.push("/");
  };

  const retryTest = () => {
    dispatch(setPage("exam"));
    router.push("/exam");
  };

  const reviewTest = () => {
    dispatch(setPage("review"));
    router.push("/review");
  };

  // ================= UI =================
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-purple-800 px-4">

      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl rounded-3xl p-8 text-white shadow-2xl border border-white/20">

        {/* ICON */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center text-3xl shadow-lg">
            ✓
          </div>
        </div>

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center mb-2">
          Test Submitted!
        </h1>

        <p className="text-center text-gray-300 mb-8">
          Great effort! Here's your performance summary.
        </p>

        {/* ================= MAIN STATS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

          <div className="bg-white p-5 rounded-xl shadow text-center text-black">
            <p className="text-gray-500 text-sm">Score</p>
            <h2 className="text-2xl font-bold text-indigo-600">
              {score}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow text-center text-black">
            <p className="text-gray-500 text-sm">Accuracy</p>
            <h2 className="text-2xl font-bold text-green-600">
              {accuracy}%
            </h2>
          </div>

          <div className="bg-white p-5 rounded-xl shadow text-center text-black">
            <p className="text-gray-500 text-sm">Attempted</p>
            <h2 className="text-2xl font-bold text-blue-600">
              {attempted}/{total}
            </h2>
          </div>

        </div>

        {/* ================= DETAILS ================= */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">

          <div className="bg-white p-4 rounded-xl shadow text-center text-black">
            <p className="text-xs text-gray-500">Correct</p>
            <h3 className="text-lg font-semibold text-green-500">{correct}</h3>
          </div>

          <div className="bg-white p-4 rounded-xl shadow text-center text-black">
            <p className="text-xs text-gray-500">Wrong</p>
            <h3 className="text-lg font-semibold text-red-500">{wrong}</h3>
          </div>

          <div className="bg-white p-4 rounded-xl shadow text-center text-black">
            <p className="text-xs text-gray-500">Unattempted</p>
            <h3 className="text-lg font-semibold text-gray-500">
              {unattempted}
            </h3>
          </div>

          <div className="bg-white p-4 rounded-xl shadow text-center text-black">
            <p className="text-xs text-gray-500">Marked Review</p>
            <h3 className="text-lg font-semibold text-yellow-500">
              {reviewed}
            </h3>
          </div>

        </div>

        {/* TIME */}
        <div className="bg-white/10 rounded-xl p-5 text-center mb-6">
          <p className="text-gray-300 text-sm mb-1">Time Taken</p>
          <p className="text-2xl font-bold">
            {formatTime(timeTaken)}
          </p>
        </div>

        {/* ================= BUTTONS ================= */}
        <div className="flex flex-col gap-4">

         <div className="flex flex-col sm:flex-row gap-4">

  {/* REVIEW */}
          <button
            onClick={(e) => {
              createRipple(e);
              reviewTest();
            }}
            className="relative overflow-hidden w-full sm:w-1/2 py-3 rounded-xl bg-indigo-500 text-white font-semibold group hover:scale-105 transition"
          >
            {/* HOVER RIPPLE */}
            <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="w-0 h-0 bg-white/20 rounded-full transition-all duration-500 group-hover:w-[300px] group-hover:h-[300px]" />
            </span>

            <span className="relative z-10">Review Answers</span>
          </button>

   {/* RETRY */}
          <button
            onClick={(e) => {
              createRipple(e);
              retryTest();
            }}
            className="relative overflow-hidden w-full sm:w-1/2 py-3 rounded-xl bg-indigo-500 text-white font-semibold group hover:scale-105 transition"
          >
            <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="w-0 h-0 bg-white/20 rounded-full transition-all duration-500 group-hover:w-[300px] group-hover:h-[300px]" />
            </span>

            <span className="relative z-10">Retry Test</span>
          </button>

</div>

   {/* HOME */}
        <button
          onClick={(e) => {
            createRipple(e);
            goHome();
          }}
          className="relative overflow-hidden w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold group hover:scale-105 transition"
        >
          <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="w-0 h-0 bg-white/20 rounded-full transition-all duration-500 group-hover:w-[350px] group-hover:h-[350px]" />
          </span>

          <span className="relative z-10">Back to Home</span>
        </button>

       

        </div>

      </div>
    </div>
  );
}