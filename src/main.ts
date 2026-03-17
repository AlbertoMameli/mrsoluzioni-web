import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // <--- CAMBIA 'App' IN 'AppComponent'

bootstrapApplication(AppComponent, appConfig) // <--- E ANCHE QUI
  .catch((err) => console.error(err));