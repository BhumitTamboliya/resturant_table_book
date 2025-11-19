/**
 * Footer Component
 * Reusable footer with restaurant information and social links
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  // Current year for copyright
  currentYear = new Date().getFullYear();

  // Social media links
  socialLinks = [
    { icon: 'bi-facebook', url: 'https://facebook.com', name: 'Facebook' },
    { icon: 'bi-twitter', url: 'https://twitter.com', name: 'Twitter' },
    { icon: 'bi-instagram', url: 'https://instagram.com', name: 'Instagram' },
    { icon: 'bi-youtube', url: 'https://youtube.com', name: 'YouTube' }
  ];

  // Quick links
  quickLinks = [
    { title: 'Home', route: '/' },
    { title: 'Menu', route: '/menu' },
    { title: 'About', route: '/about' },
    { title: 'Feedback', route: '/feedback' }
  ];

  /**
   * Open social media link in new tab
   */
  openSocialLink(url: string): void {
    window.open(url, '_blank');
  }
}
