/**
 * About Component
 * Displays restaurant information and contact details
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  // Restaurant information
  restaurantInfo = {
    name: 'SmartDine',
    founded: 2020,
    description: 'A modern restaurant committed to serving exceptional food with outstanding service.',
    mission: 'To provide our customers with memorable dining experiences through quality food, excellent service, and a welcoming atmosphere.',
    vision: 'To become the most loved restaurant in the community by consistently exceeding customer expectations.'
  };

  // Contact information
  contactInfo = {
    address: '123 Restaurant Street, Food City, FC 12345',
    phone: '+1 (234) 567-890',
    email: 'info@smartdine.com',
    hours: 'Monday - Sunday: 10:00 AM - 11:00 PM'
  };

  // Team members
  teamMembers = [
    {
      name: 'John Doe',
      position: 'Head Chef',
      image: 'assets/images/chef1.jpg',
      description: '15 years of culinary experience'
    },
    {
      name: 'Jane Smith',
      position: 'Restaurant Manager',
      image: 'assets/images/manager.jpg',
      description: 'Expert in hospitality management'
    },
    {
      name: 'Mike Johnson',
      position: 'Sous Chef',
      image: 'assets/images/chef2.jpg',
      description: 'Specialist in international cuisine'
    }
  ];

  // Statistics
  stats = [
    { icon: 'bi-people', value: '10,000+', label: 'Happy Customers' },
    { icon: 'bi-card-list', value: '150+', label: 'Menu Items' },
    { icon: 'bi-award', value: '25+', label: 'Awards Won' },
    { icon: 'bi-star', value: '4.8', label: 'Average Rating' }
  ];
}
