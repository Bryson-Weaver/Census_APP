/**
 * AppComponent
 * ------------
 * Root shell component. Provides the page header and a router-outlet
 * where child route components (list, add, edit) are rendered.
 */
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'Census Application';
}
