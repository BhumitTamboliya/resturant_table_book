/**
 * Application Configuration
 * Configures providers and dependencies for the application
 */

import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Zone change detection configuration
    provideZoneChangeDetection({ eventCoalescing: true }),
    
    // Router configuration with routes
    provideRouter(routes),
    
    // HTTP Client configuration with fetch API
    provideHttpClient(withFetch())
  ]
};
