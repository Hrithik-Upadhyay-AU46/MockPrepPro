"use client";

import { useEffect, useState } from "react";
import { useAppSelector } from "@/redux/hooks";

import LandingPage from "@/components/landing/LandingPage";
import YearSelection from "@/components/year/YearSelection";
import ExamPage from "@/components/exam/ExamPage";
import ResultPage from "@/components/result/ResultPage";

export default function Home() {
  const page = useAppSelector((s) => s.exam.page);
console.log("Current Page" , page)
  if (page === "year") return <YearSelection />;
  if (page === "exam") return <ExamPage />;
  if (page === "result") return <ResultPage />;
  return <LandingPage />;
}