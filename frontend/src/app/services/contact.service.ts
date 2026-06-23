import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface ContactSubmission {
  fullName: string;
  practiceName?: string;
  email: string;
  phone?: string;
  serviceNeeded: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  submissionId?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  // Point to Node.js backend dev server port
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  /**
   * Submit contact form to Node.js Express server
   * @param formData Form values
   */
  submitContact(formData: ContactSubmission): Observable<ContactResponse> {
    return this.http.post<ContactResponse>(`${this.apiUrl}/contact`, formData)
      .pipe(
        catchError(this.handleError)
      );
  }

  /**
   * Fetch saved submissions (mainly for administrative testing)
   */
  getSubmissions(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/submissions`)
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred!';
    if (error.error instanceof ErrorEvent) {
      // Client-side or network error
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      // Backend returned an unsuccessful response code
      errorMessage = error.error?.error || `Server Error: ${error.status} - ${error.statusText}`;
    }
    return throwError(() => new Error(errorMessage));
  }
}
