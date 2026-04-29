import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private api = 'http://localhost:7000/api/auth';

  constructor(private http: HttpClient) {}

  registerUser(data: any): Observable<any> {
    return this.http.post(`${this.api}/register`, data);
  }

  loginUser(data: any): Observable<any> {
    return this.http.post(`${this.api}/login`, data, {
      observe: 'response', // for getting proper api response use this option, otherwise it will return only body and we can't get status code and message from api response
    });
  }
}
