"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function LandingPage() {
  const router = useRouter();

  const handleSelect = (exam: string) => {
    router.push(`/year?exam=${exam}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e1b4b] via-[#3b0764] to-[#581c87] text-white px-6 py-10">
      
      {/* HEADER */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
            💡
          </div>
          <h1 className="text-xl font-semibold">MockPrep Pro</h1>
        </div>

        <p className="text-sm text-gray-300 hidden md:block">
          Your Success Journey Starts Here
        </p>
      </div>

      {/* HERO */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center mb-20"
      >
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Master Your{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
            Competitive Exams
          </span>
        </h1>

        <p className="text-gray-300 mt-6 text-lg">
          Practice with realistic mock tests for JEE Mains, JEE Advanced & CA Foundation.
          Track your progress and ace your exams!
        </p>

        {/* FEATURES */}
        <div className="flex flex-wrap justify-center gap-6 mt-6 text-sm text-gray-300">
          <span>✔ 10,000+ Questions</span>
          <span>✔ Detailed Solutions</span>
          <span>✔ Performance Analytics</span>
        </div>
      </motion.div>

      {/* CARDS */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8"
      >

        {/* JEE MAINS */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          onClick={() => handleSelect("jee-mains")}
          className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        >
          <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-6">
            🧪
          </div>

          <h2 className="text-xl font-semibold mb-2">JEE Mains</h2>

          <p className="text-gray-300 mb-6">
            Complete mock test with Physics, Chemistry & Mathematics
          </p>

          <div className="flex justify-between text-sm text-gray-300">
            <span>90 Questions</span>
            <span>3 Hours</span>
          </div>
        </motion.div>

        {/* JEE ADVANCED */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          onClick={() => handleSelect("jee-advanced")}
          className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        >
          <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-6">
            ⚡
          </div>

          <h2 className="text-xl font-semibold mb-2">JEE Advanced</h2>

          <p className="text-gray-300 mb-6">
            Challenging problems for IIT aspirants
          </p>

          <div className="flex justify-between text-sm text-gray-300">
            <span>54 Questions</span>
            <span>3 Hours</span>
          </div>
        </motion.div>

        {/* CA FOUNDATION */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          onClick={() => handleSelect("ca")}
          className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        >
          <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-6">
            🧮
          </div>

          <h2 className="text-xl font-semibold mb-2">CA Foundation</h2>

          <p className="text-gray-300 mb-6">
            Accounting, Law, Economics & Quantitative Aptitude
          </p>

          <div className="flex justify-between text-sm text-gray-300">
            <span>100 Questions</span>
            <span>2 Hours</span>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}