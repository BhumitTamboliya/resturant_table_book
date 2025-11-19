/**
 * Admin Dashboard Component
 * Provides CRUD operations for menu items (Add, Edit, Delete)
 * Protected by authentication guard - Admin only
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MenuService } from '../../../services/menu.service';
import { FeedbackService } from '../../../services/feedback.service';
import { AuthService } from '../../../services/auth.service';
import { Dish, DishCategory } from '../../../models/dish.model';
import { Feedback } from '../../../models/feedback.model';
import { DishCardComponent } from '../../../components/dish-card/dish-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, DishCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  // Data arrays
  dishes: Dish[] = [];
  feedbacks: Feedback[] = [];
  
  // Modal state
  showAddEditModal: boolean = false;
  isEditMode: boolean = false;
  
  // Current dish being edited/added
  currentDish: Dish = this.getEmptyDish();
  
  // Categories for dropdown
  categories = Object.values(DishCategory);
  
  // Active tab
  activeTab: string = 'dishes';
  
  // Statistics
  stats = {
    totalDishes: 0,
    totalFeedbacks: 0,
    averageRating: 0,
    availableDishes: 0
  };

  constructor(
    private menuService: MenuService,
    private feedbackService: FeedbackService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Check if user is admin
    if (!this.authService.isAdmin()) {
      this.router.navigate(['/']);
      return;
    }

    // Load data
    this.loadDishes();
    this.loadFeedbacks();
  }

  /**
   * Load all dishes from service
   */
  loadDishes(): void {
    this.menuService.getDishes().subscribe(dishes => {
      this.dishes = dishes;
      this.updateStats();
    });
  }

  /**
   * Load all feedbacks from service
   */
  loadFeedbacks(): void {
    this.feedbackService.getAllFeedback().subscribe(feedbacks => {
      this.feedbacks = feedbacks;
      this.updateStats();
    });
  }

  /**
   * Update dashboard statistics
   */
  updateStats(): void {
    this.stats.totalDishes = this.dishes.length;
    this.stats.totalFeedbacks = this.feedbacks.length;
    this.stats.availableDishes = this.dishes.filter(d => d.isAvailable).length;
    
    // Calculate average rating from feedbacks
    if (this.feedbacks.length > 0) {
      const sum = this.feedbacks.reduce((acc, f) => acc + f.rating, 0);
      this.stats.averageRating = Math.round((sum / this.feedbacks.length) * 10) / 10;
    }
  }

  /**
   * Open modal to add new dish
   */
  openAddModal(): void {
    this.isEditMode = false;
    this.currentDish = this.getEmptyDish();
    this.showAddEditModal = true;
  }

  /**
   * Open modal to edit existing dish
   */
  openEditModal(dish: Dish): void {
    this.isEditMode = true;
    this.currentDish = { ...dish };
    this.showAddEditModal = true;
  }

  /**
   * Close add/edit modal
   */
  closeModal(): void {
    this.showAddEditModal = false;
    this.currentDish = this.getEmptyDish();
  }

  /**
   * Save dish (add or update)
   */
  saveDish(form: any): void {
    if (form.invalid) {
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
      return;
    }

    if (this.isEditMode) {
      // Update existing dish
      this.menuService.updateDish(this.currentDish.id, this.currentDish).subscribe({
        next: () => {
          this.loadDishes();
          this.closeModal();
          alert('Dish updated successfully!');
        },
        error: (error) => {
          console.error('Error updating dish:', error);
          alert('Failed to update dish.');
        }
      });
    } else {
      // Add new dish
      this.menuService.addDish(this.currentDish).subscribe({
        next: () => {
          this.loadDishes();
          this.closeModal();
          alert('Dish added successfully!');
        },
        error: (error) => {
          console.error('Error adding dish:', error);
          alert('Failed to add dish.');
        }
      });
    }
  }

  /**
   * Delete dish
   */
  deleteDish(id: number): void {
    this.menuService.deleteDish(id).subscribe({
      next: (success) => {
        if (success) {
          this.loadDishes();
          alert('Dish deleted successfully!');
        }
      },
      error: (error) => {
        console.error('Error deleting dish:', error);
        alert('Failed to delete dish.');
      }
    });
  }

  /**
   * Delete feedback
   */
  deleteFeedback(id: number): void {
    if (confirm('Are you sure you want to delete this feedback?')) {
      this.feedbackService.deleteFeedback(id).subscribe({
        next: (success) => {
          if (success) {
            this.loadFeedbacks();
            alert('Feedback deleted successfully!');
          }
        },
        error: (error) => {
          console.error('Error deleting feedback:', error);
          alert('Failed to delete feedback.');
        }
      });
    }
  }

  /**
   * Switch active tab
   */
  switchTab(tab: string): void {
    this.activeTab = tab;
  }

  /**
   * Get empty dish object
   */
  private getEmptyDish(): Dish {
    return {
      id: 0,
      name: '',
      description: '',
      price: 0,
      image: '',
      category: DishCategory.MAIN_COURSE,
      isVegetarian: false,
      isAvailable: true,
      rating: 5
    };
  }

  /**
   * Get star array for rating display
   */
  getStarArray(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i + 1);
  }
}
