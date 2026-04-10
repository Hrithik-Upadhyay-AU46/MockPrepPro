"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

export default function YearSelection() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const exam = searchParams.get("exam") || "JEE Mains";

  const years = [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016];

  const handleClick = (year: number) => {
    router.push(`/exam?exam=${exam}&year=${year}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e1b4b] via-[#3b0764] to-[#581c87] text-white px-6 py-10">

      {/* HEADER */}
      <div className="max-w-6xl mx-auto mb-12 flex justify-between items-start">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            {exam} Mock Test - Previous Year Papers
          </h1>
          <p className="text-gray-300">
            Select a year to practice with authentic previous year questions
          </p>
        </div>

        {/* CLOSE BUTTON */}
        <button
          onClick={() => router.push("/")}
          className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
        >
          ✕
        </button>
      </div>

      {/* GRID */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
        className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 gap-8"
      >

        {years.map((year) => (
          <motion.div
            key={year}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            onClick={() => handleClick(year)}
            className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
          >
            {/* YEAR + ICON */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-3xl font-bold">{year}</h2>

              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                +
              </div>
            </div>

            {/* TEXT */}
            <p className="text-gray-300 mb-3">
              Previous Year Question Paper
            </p>

            <div className="text-sm text-gray-400 flex items-center gap-2 mb-4">
              ⭐ Authentic Questions
            </div>

            <div className="border-t border-white/10 pt-3 text-sm text-indigo-300">
              Start Practice →
            </div>
          </motion.div>
        ))}

      </motion.div>
    </div>
  );
}