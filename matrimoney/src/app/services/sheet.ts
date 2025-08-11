import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class GoogleSheetService {
  private apiUrl = '/.netlify/functions/googleSheet';

  constructor(private http: HttpClient) {}

  submitForm(payload: any): Observable<any> {
    // Send JSON directly, no FormData
    return this.http.post(this.apiUrl, payload).pipe(
      catchError(err => throwError(() => err))
    );
  }

  fetchAll(): Observable<any> {
    return this.http.get(this.apiUrl).pipe(
      catchError(err => throwError(() => err))
    );
  }
}
