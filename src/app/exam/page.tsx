"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useAppDispatch } from "@/redux/hooks";
import { setQuestions } from "@/redux/slices/examSlice";

import ExamPage from "@/components/exam/ExamPage";
import ExamPageResponsive from "@/components/exam/ExamPageResponsive";
import { getQuestions } from "@/data/questions";
import { useDevice } from "@/hooks/useDevice"; // 👈 ADD THIS

export default function Page() {
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const device = useDevice(); // 👈 ADD THIS

  const exam = searchParams.get("exam");
  const year = searchParams.get("year");

  useEffect(() => {
    const questions = getQuestions();
    dispatch(setQuestions(questions));
  }, [dispatch]);

  // ⛔ wait for device detection
  if (!device) return null;

  return device === "desktop"
    ? <ExamPage />
    : <ExamPageResponsive />;
}