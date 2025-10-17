import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OtpService {
  private baseUrl = 'http://localhost:8080/email'; // Change to your backend URL

  constructor(private http: HttpClient) {}

  sendOtp(data: { email: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/sendOtp`,  { email: data.email });
  }

  verifyOtp(data: { email: string, otp: string }): Observable<any> {
    return this.http.post(`${this.baseUrl}/verifyOtp`, data);
  }
}
