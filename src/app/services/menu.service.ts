/**
 * Menu Service
 * Handles CRUD operations for menu items (dishes)
 * Uses HTTPClient for API communication
 */

import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Dish } from '../models/dish.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  // API endpoint (using local JSON file for mock data)
  private apiUrl = '/assets/data/menu.json';
  
  // BehaviorSubject to manage menu state
  private dishesSubject = new BehaviorSubject<Dish[]>([]);
  public dishes$ = this.dishesSubject.asObservable();

  // In-memory storage for CRUD operations (simulating backend)
  private dishesCache: Dish[] = [];

  constructor(private http: HttpClient) {
    // Load initial data
    this.loadDishes();
  }

  /**
   * Load all dishes from the API/JSON file
   */
  private loadDishes(): void {
    this.http.get<Dish[]>(this.apiUrl)
      .pipe(
        catchError(this.handleError)
      )
      .subscribe({
        next: (dishes) => {
          this.dishesCache = dishes;
          this.dishesSubject.next(dishes);
        },
        error: (error) => console.error('Error loading dishes:', error)
      });
  }

  /**
   * Get all dishes
   * @returns Observable<Dish[]>
   */
  getDishes(): Observable<Dish[]> {
    return this.dishes$;
  }

  /**
   * Get a single dish by ID
   * @param id - Dish ID
   * @returns Observable<Dish>
   */
  getDishById(id: number): Observable<Dish | undefined> {
    return this.dishes$.pipe(
      map(dishes => dishes.find(dish => dish.id === id))
    );
  }

  /**
   * Get dishes by category
   * @param category - Dish category
   * @returns Observable<Dish[]>
   */
  getDishesByCategory(category: string): Observable<Dish[]> {
    return this.dishes$.pipe(
      map(dishes => dishes.filter(dish => dish.category === category))
    );
  }

  /**
   * Add a new dish (Admin only)
   * @param dish - New dish object
   * @returns Observable<Dish>
   */
  addDish(dish: Dish): Observable<Dish> {
    // Generate new ID
    const newId = Math.max(...this.dishesCache.map(d => d.id), 0) + 1;
    const newDish = { ...dish, id: newId };
    
    // Add to cache
    this.dishesCache.push(newDish);
    this.dishesSubject.next([...this.dishesCache]);
    
    // In production, this would make an HTTP POST request
    return of(newDish);
  }

  /**
   * Update an existing dish (Admin only)
   * @param id - Dish ID
   * @param dish - Updated dish object
   * @returns Observable<Dish>
   */
  updateDish(id: number, dish: Dish): Observable<Dish> {
    const index = this.dishesCache.findIndex(d => d.id === id);
    
    if (index !== -1) {
      this.dishesCache[index] = { ...dish, id };
      this.dishesSubject.next([...this.dishesCache]);
      
      // In production, this would make an HTTP PUT request
      return of(this.dishesCache[index]);
    }
    
    return throwError(() => new Error('Dish not found'));
  }

  /**
   * Delete a dish (Admin only)
   * @param id - Dish ID
   * @returns Observable<boolean>
   */
  deleteDish(id: number): Observable<boolean> {
    const index = this.dishesCache.findIndex(d => d.id === id);
    
    if (index !== -1) {
      this.dishesCache.splice(index, 1);
      this.dishesSubject.next([...this.dishesCache]);
      
      // In production, this would make an HTTP DELETE request
      return of(true);
    }
    
    return of(false);
  }

  /**
   * Search dishes by name
   * @param searchTerm - Search term
   * @returns Observable<Dish[]>
   */
  searchDishes(searchTerm: string): Observable<Dish[]> {
    return this.dishes$.pipe(
      map(dishes => 
        dishes.filter(dish => 
          dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          dish.description.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    );
  }

  /**
   * Error handling for HTTP requests
   * @param error - HTTP error response
   * @returns Observable error
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
