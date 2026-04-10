import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Question = {
  id: number;
  subject: "physics" | "chemistry" | "math";
  question: string;
  options: string[];
  correct: number;
};

type QuestionStatus =
  | "not-visited"
  | "visited"
  | "answered"
  | "marked";

type ExamState = {
  questions: Question[];
  currentQuestion: number;
  answers: { [key: number]: number };
  questionStatus: { [key: number]: QuestionStatus };
  reviewMode: boolean;
  timeLeft: number;
  page: "landing" | "exam" | "result" | "review" | "year";
};

const initialState: ExamState = {
  questions: [],
  currentQuestion: 0,
  answers: {},
  questionStatus: {},
  reviewMode: false,
  timeLeft: 3 * 60 * 60,

  // ✅ KEEP THIS
  page: "landing",
};

const examSlice = createSlice({
  name: "exam",
  initialState,
  reducers: {
    // 🔥 Load Questions
    setQuestions: (state, action: PayloadAction<Question[]>) => {
      state.questions = action.payload;
      state.currentQuestion = 0;
      state.answers = {};
      state.reviewMode = false;

      state.questionStatus = {};
      action.payload.forEach((_, i) => {
        state.questionStatus[i] = "not-visited";
      });

      if (action.payload.length > 0) {
        state.questionStatus[0] = "visited";
      }

      state.timeLeft = 3 * 60 * 60;

      // ✅ OPTIONAL: auto go to exam
      state.page = "exam";
    },

    // 👉 Change Question
    setCurrentQuestion: (state, action: PayloadAction<number>) => {
      const index = action.payload;

      if (index >= 0 && index < state.questions.length) {
        state.currentQuestion = index;

        if (state.questionStatus[index] === "not-visited") {
          state.questionStatus[index] = "visited";
        }
      }
    },

    // 👉 Select Answer
    selectAnswer: (
      state,
      action: PayloadAction<{ qIndex: number; option: number }>
    ) => {
      const { qIndex, option } = action.payload;

      state.answers[qIndex] = option;
      state.questionStatus[qIndex] = "answered";
    },

    // 👉 Mark for Review
    markReview: (state) => {
      const index = state.currentQuestion;
      state.questionStatus[index] = "marked";
    },

    // 👉 Clear Answer
    clearAnswer: (state) => {
      const index = state.currentQuestion;

      delete state.answers[index];
      state.questionStatus[index] = "visited";
    },

    // 👉 Start Review Mode
   startReview: (state) => {
  state.reviewMode = true;
  state.page = "result"; // ✅ THIS CONNECTS RESULT PAGE

    },

    // 👉 Timer Tick
    tick: (state) => {
      if (state.timeLeft > 0) {
        state.timeLeft -= 1;
      }
    },

    // 👉 Reset Timer
    resetTimer: (state, action: PayloadAction<number>) => {
      state.timeLeft = action.payload;
    },

    // ✅ ADD THIS (ROUTING CONTROL)
    setPage: (
      state,
      action: PayloadAction<"landing" | "exam" | "result" | "review" | "year">
    ) => {
      state.page = action.payload;
    },
  },
});

export const {
  setQuestions,
  setCurrentQuestion,
  selectAnswer,
  markReview,
  clearAnswer,
  startReview,
  tick,
  resetTimer,
  setPage, 
} = examSlice.actions;

export default examSlice.reducer;