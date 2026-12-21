import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { EmployeeList } from '../employee-list/employee-list';

import { EMPLOYEES } from '../../data/employees-data';

@Component({

    selector: 'app-admin-dashboard',

    imports: [CommonModule, EmployeeList],

    templateUrl: './admin-dashboard.html',

    styleUrl: './admin-dashboard.css'

})

export class AdminDashboard {

    employees = EMPLOYEES;

    totalEmployees = this.employees.length;

}
