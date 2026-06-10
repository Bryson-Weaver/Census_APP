/**
 * CensusFormComponent
 * -------------------
 * Shared form used for both CREATE (/add) and UPDATE (/edit/:id).
 *
 * Flow:
 *   - Add mode:  empty form -> onSubmit() -> CensusService.createCensusRecord()
 *   - Edit mode: load record by route id -> onSubmit() -> CensusService.updateCensusRecord()
 *
 * Captures all required fields:
 *   numPeopleInHousehold, address (street/city/state/zip), year, censusTakerName
 */
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Census } from '../models/census.model';
import { CensusService } from '../services/census.service';

@Component({
  selector: 'app-census-form',
  templateUrl: './census-form.component.html'
})
export class CensusFormComponent implements OnInit {
  isEditMode = false;
  recordId: string | null = null;
  errorMessage = '';
  saving = false;

  /** Two-way bound form model matching the Census interface. */
  record: Census = {
    year: new Date().getFullYear(),
    censusTakerName: '',
    numPeopleInHousehold: 1,
    householdAddress: {
      street: '',
      city: '',
      state: '',
      zipCode: ''
    }
  };

  constructor(
    private censusService: CensusService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.recordId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.recordId;

    if (this.isEditMode && this.recordId) {
      this.loadRecord(this.recordId);
    }
  }

  /** READ (single) - Populate the form when editing an existing record. */
  loadRecord(id: string): void {
    this.censusService.getCensusRecord(id).subscribe({
      next: (data) => {
        this.record = data;
      },
      error: () => {
        this.errorMessage = 'Unable to load the census record for editing.';
      }
    });
  }

  /** CREATE or UPDATE - Validate locally, then call the appropriate API method. */
  onSubmit(): void {
    if (!this.isFormValid()) {
      this.errorMessage = 'Please fill in all required fields with valid values.';
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    const payload: Census = {
      year: Number(this.record.year),
      censusTakerName: this.record.censusTakerName.trim(),
      numPeopleInHousehold: Number(this.record.numPeopleInHousehold),
      householdAddress: {
        street: this.record.householdAddress.street.trim(),
        city: this.record.householdAddress.city.trim(),
        state: this.record.householdAddress.state.trim(),
        zipCode: this.record.householdAddress.zipCode.trim()
      }
    };

    const request$ = this.isEditMode && this.recordId
      ? this.censusService.updateCensusRecord(this.recordId, payload)
      : this.censusService.createCensusRecord(payload);

    request$.subscribe({
      next: () => {
        this.saving = false;
        this.router.navigate(['/']);
      },
      error: () => {
        this.saving = false;
        this.errorMessage = this.isEditMode
          ? 'Failed to update the census record.'
          : 'Failed to create the census record.';
      }
    });
  }

  /** Basic client-side validation before sending to the API. */
  private isFormValid(): boolean {
    const addr = this.record.householdAddress;
    return (
      this.record.year > 0 &&
      this.record.censusTakerName.trim().length > 0 &&
      this.record.numPeopleInHousehold > 0 &&
      addr.street.trim().length > 0 &&
      addr.city.trim().length > 0 &&
      addr.state.trim().length > 0 &&
      addr.zipCode.trim().length > 0
    );
  }
}
