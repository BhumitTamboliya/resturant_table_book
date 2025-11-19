/**
 * Home Component
 * Landing page with welcome information and restaurant introduction
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuService } from '../../services/menu.service';
import { Dish } from '../../models/dish.model';
import { DishCardComponent } from '../../components/dish-card/dish-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, DishCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  // Featured dishes to display on home page
  featuredDishes: Dish[] = [];
  
  // Restaurant features
  features = [
    {
      icon: 'bi-award',
      title: 'Quality Food',
      description: 'Fresh ingredients and authentic recipes'
    },
    {
      icon: 'bi-clock-history',
      title: 'Fast Service',
      description: 'Quick preparation and delivery'
    },
    {
      icon: 'bi-heart',
      title: 'Made with Love',
      description: 'Every dish prepared with care'
    },
    {
      icon: 'bi-star',
      title: 'Top Rated',
      description: '4.8 stars from 1000+ reviews'
    }
  ];

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    // Load featured dishes (top 3 dishes)
    this.menuService.getDishes().subscribe(dishes => {
      this.featuredDishes = dishes.slice(0, 3);
    });
  }
}
