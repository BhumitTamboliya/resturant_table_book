/**
 * Dish Model - Represents a menu item in the restaurant
 * Used throughout the application for menu management
 */

export interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVegetarian: boolean;
  isAvailable: boolean;
  rating?: number;
}

/**
 * Category enum for dish classification
 */
export enum DishCategory {
  APPETIZER = 'Appetizer',
  MAIN_COURSE = 'Main Course',
  DESSERT = 'Dessert',
  BEVERAGE = 'Beverage',
  SPECIAL = 'Special'
}
