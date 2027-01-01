import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page profile-page">
      <div class="page-header">
        <div>
          <h1>Profile Settings</h1>
          <p>Manage your account, avatar, and password.</p>
        </div>
      </div>

      @if (successMessage) {
        <p class="success">{{ successMessage }}</p>
      }

      @if (errorMessage) {
        <p class="error">{{ errorMessage }}</p>
      }

      <section class="profile-grid">
        <form class="panel settings-panel" (ngSubmit)="saveProfile()">
          <div class="avatar-preview">
            @if (avatarUrl) {
              <img [src]="avatarUrl" alt="Profile avatar">
            } @else {
              <span>{{ initials }}</span>
            }
          </div>

          <label>
            Username
            <input name="username" [(ngModel)]="username" required>
          </label>

          <label>
            Email
            <input name="email" type="email" [(ngModel)]="email" placeholder="you@example.com">
          </label>

          <label>
            Profile Picture URL
            <input name="avatarUrl" [(ngModel)]="avatarUrl" placeholder="https://...">
          </label>

          <button type="submit" [disabled]="profileLoading">
            {{ profileLoading ? 'Saving...' : 'Save Profile' }}
          </button>
        </form>

        <form class="panel settings-panel" (ngSubmit)="changePassword()">
          <h2>Change Password</h2>

          <label>
            Current Password
            <input name="currentPassword" type="password" [(ngModel)]="currentPassword" required>
          </label>

          <label>
            New Password
            <input name="newPassword" type="password" [(ngModel)]="newPassword" required>
          </label>

          <button type="submit" [disabled]="passwordLoading">
            {{ passwordLoading ? 'Saving...' : 'Update Password' }}
          </button>

          <p class="muted">Use your current password to confirm this change.</p>
        </form>
      </section>
    </section>
  `,
  styles: [`
    .profile-page {
      display: grid;
      gap: 1rem;
    }

    .page-header {
      display: flex;
      align-items: end;
      justify-content: space-between;
      gap: 1rem;
    }

    h1,
    h2,
    p {
      margin: 0;
    }

    .page-header p,
    .muted {
      color: #a1a1aa;
    }

    .profile-grid {
      display: grid;
      grid-template-columns: minmax(280px, 420px) 1fr;
      gap: 1rem;
      align-items: start;
    }

    .settings-panel {
      display: grid;
      gap: 1rem;
    }

    .avatar-preview {
      display: grid;
      place-items: center;
      width: 112px;
      height: 112px;
      border: 1px solid #3f3f46;
      border-radius: 999px;
      overflow: hidden;
      color: #111111;
      font-size: 2rem;
      font-weight: 900;
      background: linear-gradient(135deg, #f4f4f5, #71717a);
    }

    .avatar-preview img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    @media (max-width: 800px) {
      .profile-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProfilePage {
  private authService = inject(AuthService);

  username = '';
  email = '';
  avatarUrl = '';
  currentPassword = '';
  newPassword = '';
  passwordLoading = false;
  profileLoading = false;
  successMessage = '';
  errorMessage = '';

  ngOnInit(): void {
    this.loadProfile();
  }

  get initials(): string {
    return this.username.trim().slice(0, 2).toUpperCase() || 'MT';
  }

  saveProfile(): void {
    this.profileLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.authService.updateProfile({
      username: this.username,
      email: this.email,
      profileImageUrl: this.avatarUrl || null
    }).subscribe({
      next: (response) => {
        this.profileLoading = false;

        if (!response.success) {
          this.errorMessage = response.message ?? 'Could not save profile.';
          return;
        }

        this.applyProfile(response.data);
        this.successMessage = response.message ?? 'Profile saved.';
      },
      error: (error) => {
        this.profileLoading = false;
        this.errorMessage = error.error?.message ?? 'Could not save profile.';
      }
    });
  }

  changePassword(): void {
    this.passwordLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.authService.changePassword({
      currentPassword: this.currentPassword,
      newPassword: this.newPassword
    }).subscribe({
      next: (response) => {
        this.passwordLoading = false;
        this.successMessage = response.message ?? 'Password updated.';
        this.currentPassword = '';
        this.newPassword = '';
      },
      error: () => {
        this.passwordLoading = false;
        this.errorMessage = 'Could not change password. Check your current password.';
        this.currentPassword = '';
        this.newPassword = '';
      }
    });
  }

  private loadProfile(): void {
    this.profileLoading = true;

    this.authService.getProfile().subscribe({
      next: (response) => {
        this.profileLoading = false;
        if (response.success) {
          this.applyProfile(response.data);
        }
      },
      error: (error) => {
        this.profileLoading = false;
        this.errorMessage = error.error?.message ?? 'Could not load profile.';
      }
    });
  }

  private applyProfile(profile: { username: string; email: string; profileImageUrl: string | null }): void {
    this.username = profile.username;
    this.email = profile.email;
    this.avatarUrl = profile.profileImageUrl ?? '';
  }
}
