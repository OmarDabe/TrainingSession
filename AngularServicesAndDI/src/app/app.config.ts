import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { MAX_TASKS } from './config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: MAX_TASKS, useValue: 5 },
  ],
};