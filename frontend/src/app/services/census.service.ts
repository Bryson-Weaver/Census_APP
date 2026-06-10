/**
 * CensusService
 * -------------
 * Central HTTP client for all CRUD operations against the Express API.
 *
 * Flow:
 *   Component calls a service method
 *     -> HttpClient sends REST request to /api/census
 *       -> Express route handler processes request
 *         -> Mongoose reads/writes MongoDB
 *       <- JSON response returned to component
 *
 * The Angular dev server proxy (proxy.conf.json) forwards /api/* to localhost:8080.
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Census } from '../models/census.model';

@Injectable({ providedIn: 'root' })
export class CensusService {
  private readonly apiUrl = '/api/census';

  constructor(private http: HttpClient) {}

  /** READ - Fetch all census records for the list view. */
  getCensusRecords(): Observable<Census[]> {
    return this.http.get<Census[]>(this.apiUrl);
  }

  /** READ - Fetch one record by id for the edit form. */
  getCensusRecord(id: string): Observable<Census> {
    return this.http.get<Census>(`${this.apiUrl}/${id}`);
  }

  /** CREATE - POST a new census record. */
  createCensusRecord(record: Census): Observable<Census> {
    return this.http.post<Census>(this.apiUrl, record);
  }

  /** UPDATE - PUT changes to an existing record. */
  updateCensusRecord(id: string, record: Census): Observable<Census> {
    return this.http.put<Census>(`${this.apiUrl}/${id}`, record);
  }

  /** DELETE - Remove a record by id. */
  deleteCensusRecord(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
