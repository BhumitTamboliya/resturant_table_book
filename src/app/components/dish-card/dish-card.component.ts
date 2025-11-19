/**
 * Dish Card Component
 * Reusable component to display individual dish information
 * Uses Input decorator to receive dish data from parent component
 */

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Dish } from '../../models/dish.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dish-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dish-card.component.html',
  styleUrls: ['./dish-card.component.css']
})
export class DishCardComponent {
  // Input property to receive dish data from parent
  @Input() dish!: Dish;
  
  // Input property to show/hide admin controls
  @Input() showAdminControls: boolean = false;

  // Output events for admin actions
  @Output() editDish = new EventEmitter<Dish>();
  @Output() deleteDish = new EventEmitter<number>();

  constructor(public authService: AuthService) {}

  /**
   * Emit edit event to parent component
   */
  onEdit(): void {
    this.editDish.emit(this.dish);
  }

  /**
   * Emit delete event to parent component
   */
  onDelete(): void {
    if (confirm(`Are you sure you want to delete "${this.dish.name}"?`)) {
      this.deleteDish.emit(this.dish.id);
    }
  }

  /**
   * Get badge class based on availability
   */
  getAvailabilityClass(): string {
    return this.dish.isAvailable ? 'bg-success' : 'bg-danger';
  }

  /**
   * Get availability text
   */
  getAvailabilityText(): string {
    return this.dish.isAvailable ? 'Available' : 'Unavailable';
  }
}
