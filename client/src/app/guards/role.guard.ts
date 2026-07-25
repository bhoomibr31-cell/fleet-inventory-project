import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Use in routes: { path: 'admin', canActivate: [roleGuard], data: { role: 'admin' } }
export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const requiredRole = route.data?.['role'];

  if (authService.isLoggedIn() && (!requiredRole || authService.isAdmin())) {
    return true;
  }

  router.navigate(['/dashboard']);
  return false;
};
