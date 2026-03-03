import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app';

bootstrapApplication(AppComponent, appConfig) // appConfig මෙහි තිබිය යුතුමයි
  .catch((err) => console.error(err));