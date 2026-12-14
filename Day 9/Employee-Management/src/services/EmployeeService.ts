
import Employee from "../models/Employee";

import {
    LogMethod
} from "../decorators/LogMethod";

export class EmployeeService {

    // Employee array
    private employees: Employee[] = [];

    // Add employee method
    @LogMethod
    addEmployee(employee: Employee): void {

        console.log("\n===== ADDING EMPLOYEE =====");

        // Property validation
        if (
            !employee.employeeId ||
            !employee.employeeName.trim() ||
            !employee.email.trim()
        ) {

            console.log(
                "Employee validation failed. Required details are missing."
            );

            return;

        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employee.email)) {

            console.log("Invalid employee email address.");

            return;

        }

        if (employee.salary <= 0) {

            console.log("Salary must be greater than zero.");

            return;

        }

        const existingEmployee = this.employees.find(
            emp => emp.employeeId === employee.employeeId
        );

        if (existingEmployee) {

            console.log("Employee ID already exists.");

            return;

        }

        this.employees.push(employee);

        console.log(
            `${employee.employeeName} added successfully.`
        );

    }

    // Update salary method
    @LogMethod
    updateSalary(
        employeeId: number,
        newSalary: number
    ): boolean {

        console.log("\n===== UPDATING SALARY =====");

        const employee = this.employees.find(
            emp => emp.employeeId === employeeId
        );

        if (!employee) {

            console.log("Employee not found.");

            return false;

        }

        if (newSalary <= 0) {

            console.log("Invalid salary amount.");

            return false;

        }

        employee.salary = newSalary;

        console.log(
            `${employee.employeeName}'s salary updated to Rs.${newSalary}.`
        );

        return true;

    }

    // Display all employees
    displayEmployees(): void {

        console.log("\n===== EMPLOYEE DETAILS =====");

        if (this.employees.length === 0) {

            console.log("No employees available.");

            return;

        }

        this.employees.forEach(employee => {

            console.log("-------------------------");

            console.log(
                "Employee ID:",
                employee.employeeId
            );

            console.log(
                "Employee Name:",
                employee.employeeName
            );

            console.log(
                "Email:",
                employee.email
            );

            console.log(
                "Salary: Rs.",
                employee.salary
            );

            console.log(
                "Role:",
                employee.role
            );

            console.log(
                "Skills:",
                employee.skills.join(", ")
            );

            console.log(
                "Department:",
                employee.contact.city
            );

            console.log(
                "Active:",
                employee.isActive
            );

        });

    }

    // Search employee
    findEmployee(
        employeeId: number
    ): Employee | undefined {

        return this.employees.find(
            employee => employee.employeeId === employeeId
        );

    }

}

// Default export
export default EmployeeService;
