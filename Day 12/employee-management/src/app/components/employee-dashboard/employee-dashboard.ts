import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { AuthService } from '../../services/auth.service';

@Component({

    selector: 'app-employee-dashboard',

    imports: [CommonModule],

    templateUrl: './employee-dashboard.html',

    styleUrl: './employee-dashboard.css'

})

export class EmployeeDashboard {

    user: any;

    constructor(private authService: AuthService) {

        this.user = this.authService.getUser();

    }

    tasks = [

        {
            id: 1,
            title: 'Complete Angular Assignment',
            status: 'Completed'
        },

        {
            id: 2,
            title: 'Develop Employee Dashboard',
            status: 'In Progress'
        },

        {
            id: 3,
            title: 'Submit Project Documentation',
            status: 'Pending'
        },

        {
            id: 4,
            title: 'Attend Team Meeting',
            status: 'Completed'
        }

    ];

}
