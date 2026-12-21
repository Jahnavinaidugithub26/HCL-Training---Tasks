
import { Component, EventEmitter, Output } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Employee } from '../../models/employee';

import { EMPLOYEES } from '../../data/employees-data';

@Component({

    selector: 'app-employee-list',

    imports: [CommonModule, FormsModule],

    templateUrl: './employee-list.html',

    styleUrl: './employee-list.css'

})

export class EmployeeList {

    employees: Employee[] = EMPLOYEES.map(emp => ({ ...emp }));

    @Output() employeesChanged = new EventEmitter<number>();

    showForm: boolean = false;

    isEditMode: boolean = false;

    editingId: number | null = null;

    employeeForm: Employee = this.emptyEmployee();

    emptyEmployee(): Employee {

        return {
            id: 0,
            name: '',
            email: '',
            department: '',
            designation: ''
        };

    }

    // ADD EMPLOYEE

    addEmployee(): void {

        this.isEditMode = false;

        this.employeeForm = this.emptyEmployee();

        this.employeeForm.id = Math.max(
            0,
            ...this.employees.map(emp => emp.id)
        ) + 1;

        this.showForm = true;

    }

    // EDIT EMPLOYEE

    editEmployee(employee: Employee): void {

        this.isEditMode = true;

        this.editingId = employee.id;

        this.employeeForm = { ...employee };

        this.showForm = true;

    }

    // SAVE EMPLOYEE

    saveEmployee(): void {

        if (
            !this.employeeForm.name.trim() ||
            !this.employeeForm.email.trim() ||
            !this.employeeForm.department.trim() ||
            !this.employeeForm.designation.trim()
        ) {

            alert('Please fill all employee details!');

            return;

        }

        if (this.isEditMode && this.editingId !== null) {

            const index = this.employees.findIndex(
                emp => emp.id === this.editingId
            );

            if (index !== -1) {

                this.employees[index] = { ...this.employeeForm };

            }

            alert('Employee updated successfully!');

        }

        else {

            this.employees.push({ ...this.employeeForm });

            alert('Employee added successfully!');

        }

        this.employeesChanged.emit(this.employees.length);

        this.cancelForm();

    }

    // DELETE EMPLOYEE

    deleteEmployee(id: number): void {

        const confirmDelete = confirm(
            'Are you sure you want to delete this employee?'
        );

        if (confirmDelete) {

            this.employees = this.employees.filter(
                emp => emp.id !== id
            );

            this.employeesChanged.emit(this.employees.length);

            alert('Employee deleted successfully!');

        }

    }

    // CANCEL FORM

    cancelForm(): void {

        this.showForm = false;

        this.isEditMode = false;

        this.editingId = null;

        this.employeeForm = this.emptyEmployee();

    }

}
