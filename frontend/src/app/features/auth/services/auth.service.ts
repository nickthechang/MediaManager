import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiResponse } from '../../../shared/models/api-response.model';
import {
  AuthResponseDto,
  ChangePasswordRequest,
  ForgotPasswordRequest,
  LoginRequest,
  RegisterRequest,
  ResetPasswordRequest,
  UserProfile,
  UserProfileUpdateRequest,
  UserStats
} from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = '/auth';
  private tokenKey = 'jwt_token';
  readonly currentProfile = signal<UserProfile | null>(null);

  constructor() {
    localStorage.removeItem('profile_username');
    localStorage.removeItem('profile_email');
    localStorage.removeItem('profile_avatar');
  }

  register(request: RegisterRequest): Observable<ApiResponse<string>> {
    return this.http.post<ApiResponse<string>>(`${this.apiUrl}/register`, request);
  }

  login(request: LoginRequest): Observable<ApiResponse<AuthResponseDto>> {
    return this.http.post<ApiResponse<AuthResponseDto>>(`${this.apiUrl}/login`, request).pipe(
      tap((response) => {
        if (response.success && response.data?.token) {
          this.saveToken(response.data.token);
          this.loadProfile();
        }
      })
    );
  }

  forgotPassword(request: ForgotPasswordRequest): Observable<ApiResponse<string>> {
    return this.http.post<ApiResponse<string>>(`${this.apiUrl}/forgot-password`, request);
  }

  changePassword(request: ChangePasswordRequest): Observable<ApiResponse<string>> {
    return this.http.post<ApiResponse<string>>(`${this.apiUrl}/change-password`, request);
  }

  resetPassword(request: ResetPasswordRequest): Observable<ApiResponse<string>> {
    return this.http.post<ApiResponse<string>>(`${this.apiUrl}/reset-password`, request);
  }

  getProfile(): Observable<ApiResponse<UserProfile>> {
    return this.http.get<ApiResponse<UserProfile>>('/users/me').pipe(
      tap((response) => {
        if (response.success) {
          this.currentProfile.set(response.data);
        }
      })
    );
  }

  updateProfile(request: UserProfileUpdateRequest): Observable<ApiResponse<UserProfile>> {
    return this.http.put<ApiResponse<UserProfile>>('/users/me', request).pipe(
      tap((response) => {
        if (response.success) {
          this.currentProfile.set(response.data);
        }
      })
    );
  }

  getStats(): Observable<ApiResponse<UserStats>> {
    return this.http.get<ApiResponse<UserStats>>('/users/me/stats');
  }

  saveToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.currentProfile.set(null);
  }

  loadProfile(): void {
    if (!this.isLoggedIn()) {
      this.currentProfile.set(null);
      return;
    }

    this.getProfile().subscribe({
      next: (response) => {
        if (response.success) {
          this.currentProfile.set(response.data);
        }
      },
      error: () => this.currentProfile.set(null)
    });
  }
}
