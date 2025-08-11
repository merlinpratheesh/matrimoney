import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class GoogleSheetService {
  private scriptUrl = environment.googleScriptUrl;

  constructor(private http: HttpClient) {}

  submitForm(payload: any): Observable<any> {
    // Convert to FormData to match Apps Script `doPost(e)` expectations
    const formData = new FormData();
    for (const key in payload) {
      if (payload.hasOwnProperty(key)) {
        formData.append(key, payload[key]);
      }
    }

    return this.http.post(this.scriptUrl, formData).pipe(
      catchError(err => {
        console.error('Error submitting form to Google Script:', err);
        return throwError(() => err);
      })
    );
  }

  fetchAll(): Observable<any> {
    const params = new HttpParams().set('action', 'list');

    return this.http.get(this.scriptUrl, { params }).pipe(
      catchError(err => {
        console.error('Error fetching data from Google Script:', err);
        return throwError(() => err);
      })
    );
  }
}
