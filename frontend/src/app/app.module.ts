/**
 * AppModule
 * ---------
 * Root Angular module that wires together:
 *   - Routing (/, /add, /edit/:id)
 *   - HttpClient (REST calls to Express)
 *   - FormsModule (template-driven forms with ngModel)
 *   - CensusListComponent, CensusFormComponent
 */
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { CensusListComponent } from './census-list/census-list.component';
import { CensusFormComponent } from './census-form/census-form.component';

const routes: Routes = [
  { path: '', component: CensusListComponent },
  { path: 'add', component: CensusFormComponent },
  { path: 'edit/:id', component: CensusFormComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  declarations: [
    AppComponent,
    CensusListComponent,
    CensusFormComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
