"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const LogMethod_1 = require("../decorators/LogMethod");
class EmployeeService {
    constructor() {
        // Employee array
        this.employees = [];
    }
    // Add employee method
    addEmployee(employee) {
        console.log("\n===== ADDING EMPLOYEE =====");
        // Property validation
        if (!employee.employeeId ||
            !employee.employeeName.trim() ||
            !employee.email.trim()) {
            console.log("Employee validation failed. Required details are missing.");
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
        const existingEmployee = this.employees.find(emp => emp.employeeId === employee.employeeId);
        if (existingEmployee) {
            console.log("Employee ID already exists.");
            return;
        }
        this.employees.push(employee);
        console.log(`${employee.employeeName} added successfully.`);
    }
    // Update salary method
    updateSalary(employeeId, newSalary) {
        console.log("\n===== UPDATING SALARY =====");
        const employee = this.employees.find(emp => emp.employeeId === employeeId);
        if (!employee) {
            console.log("Employee not found.");
            return false;
        }
        if (newSalary <= 0) {
            console.log("Invalid salary amount.");
            return false;
        }
        employee.salary = newSalary;
        console.log(`${employee.employeeName}'s salary updated to Rs.${newSalary}.`);
        return true;
    }
    // Display all employees
    displayEmployees() {
        console.log("\n===== EMPLOYEE DETAILS =====");
        if (this.employees.length === 0) {
            console.log("No employees available.");
            return;
        }
        this.employees.forEach(employee => {
            console.log("-------------------------");
            console.log("Employee ID:", employee.employeeId);
            console.log("Employee Name:", employee.employeeName);
            console.log("Email:", employee.email);
            console.log("Salary: Rs.", employee.salary);
            console.log("Role:", employee.role);
            console.log("Skills:", employee.skills.join(", "));
            console.log("Department:", employee.contact.city);
            console.log("Active:", employee.isActive);
        });
    }
    // Search employee
    findEmployee(employeeId) {
        return this.employees.find(employee => employee.employeeId === employeeId);
    }
}
exports.EmployeeService = EmployeeService;
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
// Default export
exports.default = EmployeeService;
