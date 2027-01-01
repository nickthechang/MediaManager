import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-reset-password-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="page auth-page">
      <form class="panel auth-form" (ngSubmit)="resetPassword()">
        <div>
          <h1>Choose New Password</h1>
          <p class="muted">Enter the new password for your account.</p>
        </div>

        @if (errorMessage) {
          <p class="error">{{ errorMessage }}</p>
        }

        <label>
          New Password
          <input name="newPassword" type="password" [(ngModel)]="newPassword" required>
        </label>

        <button type="submit" [disabled]="loading || !token">
          {{ loading ? 'Saving...' : 'Reset Password' }}
        </button>

        <a routerLink="/login">Back to Login</a>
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
    }

    h1,
    p {
      margin: 0;
    }

    .muted {
      color: #a1a1aa;
    }
  `]
})
export class ResetPasswordPage {
  private authService = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  token = '';
  newPassword = '';
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParamMap.get('token') ?? '';
    if (!this.token) {
      this.errorMessage = 'This reset link is missing its token.';
    }
  }

  resetPassword(): void {
    if (!this.token) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.authService.resetPassword({ token: this.token, newPassword: this.newPassword }).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success) {
          this.router.navigate(['/login']);
          return;
        }
        this.errorMessage = response.message ?? 'Could not reset password.';
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message ?? 'Could not reset password.';
      }
    });
  }
}
