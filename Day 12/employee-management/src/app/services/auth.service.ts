import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})

export class AuthService {

    constructor(private router: Router) {}

    login(email: string, password: string): boolean {

        let user = null;

        if (
            email === 'admin@gmail.com' &&
            password === 'Admin@123'
        ) {

            user = {
                email: email,
                name: 'Admin',
                role: 'ADMIN'
            };

        }

        else if (
            email === 'employee@gmail.com' &&
            password === 'Employee@123'
        ) {

            user = {
                email: email,
                name: 'Rahul Kumar',
                role: 'EMPLOYEE'
            };

        }

        if (user) {

            localStorage.setItem(
                'currentUser',
                JSON.stringify(user)
            );

            return true;

        }

        return false;

    }

    getUser() {

        const user = localStorage.getItem('currentUser');

        return user ? JSON.parse(user) : null;

    }

    isLoggedIn(): boolean {

        return this.getUser() !== null;

    }

    hasRole(role: string): boolean {

        const user = this.getUser();

        return user?.role === role;

    }

    logout(): void {

        localStorage.removeItem('currentUser');

        this.router.navigate(['/login']);

    }

}
