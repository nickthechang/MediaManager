import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-forgot-password-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="page auth-page">
      <form class="panel auth-form" (ngSubmit)="sendResetEmail()">
        <div class="auth-heading">
          <span class="mini-mark">MT</span>
          <h1>Reset Password</h1>
          <p>Enter your email and we will send you a password reset link.</p>
        </div>

        @if (successMessage) {
          <p class="success">{{ successMessage }}</p>
        }

        @if (errorMessage) {
          <p class="error">{{ errorMessage }}</p>
        }

        <label>
          Email
          <input name="email" type="email" [(ngModel)]="email" required>
        </label>

        <button type="submit" [disabled]="loading">
          {{ loading ? 'Sending...' : 'Send Reset Email' }}
        </button>

        <p><a routerLink="/login">Back to Login</a></p>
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
export class ForgotPasswordPage {
  private authService = inject(AuthService);

  email = '';
  loading = false;
  successMessage = '';
  errorMessage = '';

  sendResetEmail(): void {
    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.authService.forgotPassword({ email: this.email }).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = response.message ?? 'If that email exists, a reset link will be sent.';
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message ?? 'Could not send reset email.';
      }
    });
  }
}
