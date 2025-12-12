import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';

interface LoginResponse {
  token: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly tokenKey = 'biz_jwt_token';
  private readonly loginUrl = 'http://localhost:5050/api/v1.0/login';
  private readonly logoutUrl = 'http://localhost:5050/api/v1.0/logout';

  private authStatusSubject = new BehaviorSubject<boolean>(!!this.getToken());
  authStatus$ = this.authStatusSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<string> {
    const headers = new HttpHeaders({
      Authorization: 'Basic ' + btoa(`${username}:${password}`),
    });
    return this.http.get<LoginResponse>(this.loginUrl, { headers }).pipe(
      tap((response) => {
        this.storeToken(response.token);
      }),
      map((response) => response.token)
    );
  }

  logout(): Observable<void> {
    const headers = this.buildTokenHeader();
    return this.http.get<{ message: string }>(this.logoutUrl, {
      headers,
    }).pipe(
      tap({
        next: () => this.clearToken(),
        error: () => this.clearToken(),
      }),
      map(() => void 0)
    );
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  private storeToken(token: string) {
    sessionStorage.setItem(this.tokenKey, token);
    this.authStatusSubject.next(true);
  }

  private clearToken() {
    sessionStorage.removeItem(this.tokenKey);
    this.authStatusSubject.next(false);
  }

  private buildTokenHeader(): HttpHeaders | undefined {
    const token = this.getToken();
    if (!token) {
      return undefined;
    }
    return new HttpHeaders({
      'x-access-token': token,
    });
  }
}
