import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/init/app.config';
import { App } from './app/init/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
