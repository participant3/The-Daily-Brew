export interface Feedback {
  starCount: number;
  rateAmbience: number;
  rateQuality: number;
  rateService: number;
  feedback: string;
}

export interface SavedFeedback extends Feedback {
  id: string;
  userID: number;
  date: string;
}

export const feedbackQuestions = [
  { field: "starCount", label: "feedback_form.question_one" },
  { field: "rateAmbience", label: "feedback_form.question_two" },
  { field: "rateQuality", label: "feedback_form.question_three" },
  { field: "rateService", label: "feedback_form.question_four" },
] as const;
