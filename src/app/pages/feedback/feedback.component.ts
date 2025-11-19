/**
 * Feedback Component
 * Template-driven form with validation for customer feedback
 * Demonstrates two-way binding using ngModel
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FeedbackService } from '../../services/feedback.service';
import { Feedback } from '../../models/feedback.model';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent {
  // Feedback model with two-way binding
  feedback: Feedback = {
    name: '',
    email: '',
    phone: '',
    rating: 5,
    message: ''
  };

  // Form submission state
  isSubmitting: boolean = false;
  isSubmitted: boolean = false;
  errorMessage: string = '';

  // Rating options
  ratingOptions = [1, 2, 3, 4, 5];

  constructor(private feedbackService: FeedbackService) {}

  /**
   * Handle form submission
   * @param form - Template-driven form reference
   */
  onSubmit(form: any): void {
    // Check if form is valid
    if (form.invalid) {
      // Mark all fields as touched to show validation errors
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    // Submit feedback to service
    this.feedbackService.submitFeedback(this.feedback).subscribe({
      next: (response) => {
        console.log('Feedback submitted successfully:', response);
        this.isSubmitted = true;
        this.isSubmitting = false;
        
        // Reset form after 3 seconds
        setTimeout(() => {
          this.resetForm(form);
        }, 3000);
      },
      error: (error) => {
        console.error('Error submitting feedback:', error);
        this.errorMessage = 'Failed to submit feedback. Please try again.';
        this.isSubmitting = false;
      }
    });
  }

  /**
   * Reset form to initial state
   */
  resetForm(form: any): void {
    this.feedback = {
      name: '',
      email: '',
      phone: '',
      rating: 5,
      message: ''
    };
    form.resetForm();
    this.isSubmitted = false;
    this.errorMessage = '';
  }

  /**
   * Get star icon class based on rating
   */
  getStarClass(star: number): string {
    return star <= this.feedback.rating ? 'bi-star-fill' : 'bi-star';
  }

  /**
   * Set rating on star click
   */
  setRating(rating: number): void {
    this.feedback.rating = rating;
  }
}
