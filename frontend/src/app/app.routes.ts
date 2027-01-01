import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { LoginPage } from './features/auth/pages/login.page';
import { ForgotPasswordPage } from './features/auth/pages/forgot-password.page';
import { ProfilePage } from './features/auth/pages/profile.page';
import { RegisterPage } from './features/auth/pages/register.page';
import { ResetPasswordPage } from './features/auth/pages/reset-password.page';
import { DiscoverPage } from './features/media/pages/discover.page';
import { ExternalMediaDetailPage } from './features/media/pages/external-media-detail.page';
import { HomePage } from './features/media/pages/home.page';
import { MediaDetailPage } from './features/media/pages/media-detail.page';
import { MediaCollectionPage } from './features/media/pages/media-collection.page';
import { MediaListPage } from './features/media/pages/media-list.page';
import { SearchResultsPage } from './features/media/pages/search-results.page';
import { TimelinePage } from './features/media/pages/timeline.page';

export const routes: Routes = [
  { path: 'login', component: LoginPage },
  { path: 'forgot-password', component: ForgotPasswordPage },
  { path: 'reset-password', component: ResetPasswordPage },
  { path: 'register', component: RegisterPage },
  { path: '', component: HomePage },
  { path: 'search', component: SearchResultsPage },
  { path: 'profile', component: ProfilePage, canActivate: [authGuard] },
  { path: 'library', component: MediaListPage, canActivate: [authGuard] },
  { path: 'library/collection/:view', component: MediaCollectionPage, canActivate: [authGuard] },
  { path: 'library/timeline', component: TimelinePage, canActivate: [authGuard] },
  { path: 'media/:id', component: MediaDetailPage, canActivate: [authGuard] },
  { path: 'discover', component: DiscoverPage },
  { path: 'discover/:type/:id', component: ExternalMediaDetailPage },
  { path: '**', redirectTo: '' }
];
