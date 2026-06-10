/**
 * Angular Bootstrap Entry Point
 * -----------------------------
 * Loads the root AppModule, which registers all components, routes,
 * and the HttpClient needed to communicate with the Express API.
 */
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
