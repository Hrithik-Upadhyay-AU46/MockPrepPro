"use client";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { selectAnswer } from "@/redux/slices/examSlice";

export default function OptionItem({ option, index }: any) {
  const dispatch = useAppDispatch();

  const { currentQuestion, answers, questions, reviewMode } =
    useAppSelector((s) => s.exam);

  const selected = answers[currentQuestion] === index;
  const correct = questions[currentQuestion]?.correct === index;

  let bg = "bg-white text-black";

  if (reviewMode) {
    if (correct) bg = "bg-green-500 text-white";
    else if (selected && !correct) bg = "bg-red-500 text-white";
    else bg = "bg-gray-200 text-black";
  } else {
    if (selected) bg = "bg-indigo-100 border-indigo-500";
  }

  return (
    <div
      onClick={() => {
        if (!reviewMode) {
          dispatch(selectAnswer({ qIndex: currentQuestion, option: index }));
        }
      }}
      className={`p-4 rounded-xl border cursor-pointer ${bg}`}
    >
      {option}
    </div>
  );
}