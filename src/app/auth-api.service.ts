import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface AuthUser {
  user_id_num: number;
  user_mobile_num: string;
  is_user_verified: boolean;
}

export type SignupResponse = AuthUser;

export interface LoginResponse {
  accessToken: string;
  tokenType: 'Bearer';
  expiresInSeconds: number;
  user: AuthUser;
}

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://192.168.31.243:3000/auth';
  private readonly tokenKey = 'jeereya_access_token';

  signup(userMobileNum: string, password: string): Observable<SignupResponse> {
    return this.http.post<SignupResponse>(`${this.baseUrl}/signup`, {
      user_mobile_num: userMobileNum,
      user_password: password,
    });
  }

  login(userMobileNum: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, {
      user_mobile_num: userMobileNum,
      user_password: password,
    });
  }

  saveAccessToken(token: string): void {
    sessionStorage.setItem(this.tokenKey, token);
  }

  getAccessToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  getMe(accessToken: string): Observable<AuthUser> {
    const headers = new HttpHeaders({
        Authorization: `Bearer ${accessToken}`,
    });
    return this.http.get<AuthUser>(`${this.baseUrl}/me`, {headers});
  }

  clearAccessToken(): void {
    sessionStorage.removeItem(this.tokenKey);
  }
}
