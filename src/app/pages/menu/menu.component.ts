/**
 * Menu Component
 * Displays list of food items with filtering and search functionality
 * Demonstrates use of *ngFor, *ngIf, and other Angular directives
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuService } from '../../services/menu.service';
import { Dish, DishCategory } from '../../models/dish.model';
import { DishCardComponent } from '../../components/dish-card/dish-card.component';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule, DishCardComponent],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  // All dishes from the service
  allDishes: Dish[] = [];
  
  // Filtered dishes to display
  filteredDishes: Dish[] = [];
  
  // Search term for filtering
  searchTerm: string = '';
  
  // Selected category filter
  selectedCategory: string = 'All';
  
  // Available categories
  categories: string[] = ['All', ...Object.values(DishCategory)];
  
  // Loading state
  isLoading: boolean = true;

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    // Load dishes from service
    this.loadDishes();
  }

  /**
   * Load all dishes from the menu service
   */
  loadDishes(): void {
    this.isLoading = true;
    this.menuService.getDishes().subscribe({
      next: (dishes) => {
        this.allDishes = dishes;
        this.filteredDishes = dishes;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading dishes:', error);
        this.isLoading = false;
      }
    });
  }

  /**
   * Filter dishes based on search term and category
   */
  filterDishes(): void {
    let filtered = [...this.allDishes];

    // Filter by category
    if (this.selectedCategory !== 'All') {
      filtered = filtered.filter(dish => dish.category === this.selectedCategory);
    }

    // Filter by search term
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(dish =>
        dish.name.toLowerCase().includes(term) ||
        dish.description.toLowerCase().includes(term)
      );
    }

    this.filteredDishes = filtered;
  }

  /**
   * Handle search input change
   */
  onSearchChange(): void {
    this.filterDishes();
  }

  /**
   * Handle category selection change
   */
  onCategoryChange(category: string): void {
    this.selectedCategory = category;
    this.filterDishes();
  }

  /**
   * Check if category is active
   */
  isCategoryActive(category: string): boolean {
    return this.selectedCategory === category;
  }

  /**
   * Get count of dishes in a category
   */
  getCategoryCount(category: string): number {
    if (category === 'All') {
      return this.allDishes.length;
    }
    return this.allDishes.filter(dish => dish.category === category).length;
  }
}
