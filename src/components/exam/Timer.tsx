"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { tick, setPage } from "@/redux/slices/examSlice";

export default function Timer() {
  const dispatch = useAppDispatch();
  const timeLeft = useAppSelector((state) => state.exam.timeLeft);

  // ⏱ Run timer every second
  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(tick());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // 🚨 Auto submit when time ends
  useEffect(() => {
    if (timeLeft === 0) {
      dispatch(setPage("result"));
    }
  }, [timeLeft]);

  // 🧠 Convert seconds → mm:ss
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="text-white font-bold text-lg">
      ⏱ {minutes}:{seconds.toString().padStart(2, "0")}
    </div>
  );
}