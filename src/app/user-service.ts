import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/User';
import { Role } from '../models/Role';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http: HttpClient = inject(HttpClient);
  private baseUrl: string = "http://localhost:5125/api/User/";
  private authBaseUrl: string = "http://localhost:5144/api/Auth/";
  login(username: string, password: string): Observable<User> {
    return this.http.get<User>(this.baseUrl + username + "/" + password);
  }
  register(user: User): Observable<User> {
    return this.http.post<User>(this.baseUrl, user);
  }
  getRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(this.baseUrl);
  }
  getToken(username: string, role: string, secretkey: string): Observable<string> {
    return this.http.get(this.authBaseUrl + username + "/" + role + "/" + secretkey, { responseType: 'text' });
  }
}
