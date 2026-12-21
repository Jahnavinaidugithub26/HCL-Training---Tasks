import { inject } from '@angular/core';

import {
    CanActivateFn,
    Router
} from '@angular/router';

import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {

    const authService = inject(AuthService);

    const router = inject(Router);

    const user = authService.getUser();

    const requiredRole = route.data['role'];

    // Check whether the user is logged in

    if (!user) {

        router.navigate(['/login']);

        return false;

    }

    // Check whether the user has the required role

    if (requiredRole && user.role !== requiredRole) {

        router.navigate(['/unauthorized']);

        return false;

    }

    return true;

};
