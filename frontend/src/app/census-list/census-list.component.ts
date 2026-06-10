/**
 * CensusListComponent
 * -------------------
 * READ + DELETE view.
 *
 * On init, loads all records via CensusService.getCensusRecords().
 * Displays columns in the required order:
 *   1. Year of the Census
 *   2. Census Taker's Name
 *   3. Number of People in Household
 *   4. Household State
 *   5. Household City
 *
 * Edit navigates to /edit/:id; Delete calls the API then refreshes the list.
 */
import { Component, OnInit } from '@angular/core';
import { Census } from '../models/census.model';
import { CensusService } from '../services/census.service';

@Component({
  selector: 'app-census-list',
  templateUrl: './census-list.component.html'
})
export class CensusListComponent implements OnInit {
  records: Census[] = [];
  errorMessage = '';
  loading = false;

  constructor(private censusService: CensusService) {}

  ngOnInit(): void {
    this.loadRecords();
  }

  /** READ - Pull the full list from the API. */
  loadRecords(): void {
    this.loading = true;
    this.errorMessage = '';
    this.censusService.getCensusRecords().subscribe({
      next: (data) => {
        this.records = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load census records. Is the API server running?';
        this.loading = false;
      }
    });
  }

  /** DELETE - Confirm, then remove the record and reload the list. */
  deleteRecord(id: string | undefined): void {
    if (!id) {
      return;
    }
    if (!confirm('Are you sure you want to delete this census record?')) {
      return;
    }
    this.censusService.deleteCensusRecord(id).subscribe({
      next: () => this.loadRecords(),
      error: () => {
        this.errorMessage = 'Failed to delete the census record.';
      }
    });
  }
}
