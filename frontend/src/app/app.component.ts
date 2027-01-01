import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './features/auth/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  searchQuery = '';

  constructor() {
    this.authService.loadProfile();
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  search(): void {
    const query = this.searchQuery.trim();

    if (!query) {
      return;
    }

    this.router.navigate(['/search'], { queryParams: { q: query } });
    this.searchQuery = '';
  }

  getAvatar(): string {
    return this.authService.currentProfile()?.profileImageUrl ?? '';
  }

  getInitials(): string {
    return this.authService.currentProfile()?.username.trim().slice(0, 2).toUpperCase() || 'MT';
  }
}
