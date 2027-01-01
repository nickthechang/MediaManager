import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LoginRequest } from '../models/auth.model';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="page auth-page">
      <form class="panel auth-form" (ngSubmit)="login()">
        <div class="auth-heading">
          <span class="mini-mark">MT</span>
          <h1>Welcome Back</h1>
          <p>Sign in and pick up where your watchlist left off.</p>
        </div>

        @if (errorMessage) {
          <p class="error">{{ errorMessage }}</p>
        }

        <label>
          Username
          <input name="username" [(ngModel)]="loginRequest.username" required>
        </label>

        <label>
          Password
          <input name="password" type="password" [(ngModel)]="loginRequest.password" required>
        </label>

        <button type="submit" [disabled]="loading">
          {{ loading ? 'Logging in...' : 'Login' }}
        </button>

        <p><a routerLink="/forgot-password">Forgot password?</a></p>
        <p>Need an account? <a routerLink="/register">Register</a></p>
      </form>
    </section>
  `,
  styles: [`
    .auth-page {
      display: grid;
      place-items: center;
      min-height: calc(100vh - 68px);
    }

    .auth-form {
      display: grid;
      gap: 1rem;
      width: min(420px, 100%);
      padding: 1.25rem;
    }

    .auth-heading {
      display: grid;
      gap: 0.45rem;
      justify-items: start;
    }

    .mini-mark {
      display: grid;
      place-items: center;
      width: 42px;
      height: 42px;
      border-radius: 10px;
      color: #111111;
      font-weight: 900;
      background: linear-gradient(135deg, #f4f4f5, #71717a);
    }

    h1,
    p {
      margin: 0;
    }

    .auth-heading p {
      color: #a1a1aa;
    }
  `]
})
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  loginRequest: LoginRequest = {
    username: '',
    password: ''
  };

  loading = false;
  errorMessage = '';

  login(): void {
    this.loading = true;
    this.errorMessage = '';

    this.authService.login(this.loginRequest).subscribe({
      next: (response) => {
        this.loading = false;

        if (response.success) {
          this.router.navigate(['/library']);
          return;
        }

        this.errorMessage = response.message ?? 'Login failed.';
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message ?? 'Login failed.';
      }
    });
  }
}
