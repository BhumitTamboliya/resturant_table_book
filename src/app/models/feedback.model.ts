/**
 * Feedback Model - Represents customer feedback
 * Used in the template-driven feedback form
 */

export interface Feedback {
  id?: number;
  name: string;
  email: string;
  phone: string;
  rating: number;
  message: string;
  date?: Date;
}
