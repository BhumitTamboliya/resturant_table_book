/**
 * Feedback Service
 * Handles customer feedback submission and management
 */

import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Feedback } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  // BehaviorSubject to manage feedback state
  private feedbackSubject = new BehaviorSubject<Feedback[]>([]);
  public feedback$ = this.feedbackSubject.asObservable();

  // In-memory storage for feedback
  private feedbackCache: Feedback[] = [];

  constructor() {}

  /**
   * Submit new feedback
   * @param feedback - Feedback object
   * @returns Observable<Feedback>
   */
  submitFeedback(feedback: Feedback): Observable<Feedback> {
    // Generate new ID and add timestamp
    const newFeedback: Feedback = {
      ...feedback,
      id: this.feedbackCache.length + 1,
      date: new Date()
    };

    // Add to cache
    this.feedbackCache.push(newFeedback);
    this.feedbackSubject.next([...this.feedbackCache]);

    // In production, this would make an HTTP POST request
    return of(newFeedback);
  }

  /**
   * Get all feedback (Admin only)
   * @returns Observable<Feedback[]>
   */
  getAllFeedback(): Observable<Feedback[]> {
    return this.feedback$;
  }

  /**
   * Get feedback by ID
   * @param id - Feedback ID
   * @returns Observable<Feedback | undefined>
   */
  getFeedbackById(id: number): Observable<Feedback | undefined> {
    const feedback = this.feedbackCache.find(f => f.id === id);
    return of(feedback);
  }

  /**
   * Delete feedback (Admin only)
   * @param id - Feedback ID
   * @returns Observable<boolean>
   */
  deleteFeedback(id: number): Observable<boolean> {
    const index = this.feedbackCache.findIndex(f => f.id === id);
    
    if (index !== -1) {
      this.feedbackCache.splice(index, 1);
      this.feedbackSubject.next([...this.feedbackCache]);
      return of(true);
    }
    
    return of(false);
  }
}
