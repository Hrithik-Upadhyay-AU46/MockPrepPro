type Question = {
  id: number;
  subject: "physics" | "chemistry" | "math";
  question: string;
  options: string[];
  correct: number;
};

// helper to generate questions
const createQuestions = (
  subject: "physics" | "chemistry" | "math",
  count: number,
  startId: number
): Question[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: startId + i,
    subject,
    question: `${subject.toUpperCase()} Question ${i + 1}`,
    options: ["Option A", "Option B", "Option C", "Option D"],
    correct: Math.floor(Math.random() * 4),
  }));
};

export const getQuestions = (exam?: string, year?: string) => {
  const physics = createQuestions("physics", 30, 1);
  const chemistry = createQuestions("chemistry", 40, 31);
  const math = createQuestions("math", 30, 71);

  return [...physics, ...chemistry, ...math];
};