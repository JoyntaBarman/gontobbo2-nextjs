import {db} from "@/service/auth/dbAdapter.auth";

export const User = db.collection("users");
export const MCQ = db.collection("mcqs");
export const Quiz = db.collection("quizzes");
export const Exam = db.collection("exams");
export const ShortQuestion = db.collection("shortQuestions");
export const Blog = db.collection("blogs");
export const Configuration = db.collection("configs");