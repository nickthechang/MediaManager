import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { RegisterRequest } from '../models/auth.model';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="page auth-page">
      <form class="panel auth-form" (ngSubmit)="register()">
        <div class="auth-heading">
          <span class="mini-mark">MT</span>
          <h1>Create Account</h1>
          <p>Start a library that actually remembers what you liked.</p>
        </div>

        @if (errorMessage) {
          <p class="error">{{ errorMessage }}</p>
        }

        <label>
          Username
          <input name="username" [(ngModel)]="registerRequest.username" required>
        </label>

        <label>
          Email
          <input name="email" type="email" [(ngModel)]="registerRequest.email" required>
        </label>

        <label>
          Password
          <input name="password" type="password" [(ngModel)]="registerRequest.password" required>
        </label>

        <button type="submit" [disabled]="loading">
          {{ loading ? 'Creating account...' : 'Register' }}
        </button>

        <p>Already have an account? <a routerLink="/login">Login</a></p>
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
export class RegisterPage {
  private authService = inject(AuthService);
  private router = inject(Router);

  registerRequest: RegisterRequest = {
    username: '',
    email: '',
    password: ''
  };

  loading = false;
  errorMessage = '';

  register(): void {
    this.loading = true;
    this.errorMessage = '';

    this.authService.register(this.registerRequest).subscribe({
      next: (response) => {
        this.loading = false;

        if (response.success) {
          this.router.navigate(['/login']);
          return;
        }

        this.errorMessage = response.message ?? 'Registration failed.';
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message ?? 'Registration failed.';
      }
    });
  }
}
