import { HttpErrorResponse, HttpEvent, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, MonoTypeOperatorFunction, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const router = inject(Router);
  const token = localStorage.getItem('jwt_token');
  const isPublicAuthRequest = [
    '/auth/register',
    '/auth/login',
    '/auth/forgot-password',
    '/auth/reset-password'
  ].some((url) => request.url.startsWith(url));

  if (!token) {
    return next(request).pipe(handleAuthError(router, isPublicAuthRequest, false));
  }

  const requestWithToken = isPublicAuthRequest
    ? request
    : request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });

  return next(requestWithToken).pipe(handleAuthError(router, isPublicAuthRequest, true));
};

function handleAuthError(router: Router, isPublicAuthRequest: boolean, hadToken: boolean): MonoTypeOperatorFunction<HttpEvent<unknown>> {
  return catchError((error: HttpErrorResponse) => {
    if (hadToken && !isPublicAuthRequest && error.status === 401) {
      localStorage.removeItem('jwt_token');
      router.navigate(['/login']);
    }

    return throwError(() => error);
  });
}
