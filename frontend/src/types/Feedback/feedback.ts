// types/feedback.ts
export interface FeedbackItem {
  id: string;
  userId?: string;
  name?: string;
  rating: number;
  date: string;
  comment: string;
  carModel?: string;
  carImageUrl?: string;
  orderId?: string;
}

export interface FeedbackSectionProps {
  feedbackItems: FeedbackItem[];
  itemsPerPage?: number;
  className?: string;
}