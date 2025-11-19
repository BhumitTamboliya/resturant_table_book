/**
 * Main entry point for the SmartDine Angular application
 * Bootstraps the application with the root AppComponent
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Bootstrap the application with configuration
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
