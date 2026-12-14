"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(id, name) {
        this.departmentId = id;
        this.departmentName = name;
        this.employeeIds = [];
    }
    addEmployee(employeeId) {
        this.employeeIds.push(employeeId);
        console.log(`${employeeId} added to ${this.departmentName} department.`);
    }
    displayDepartment() {
        console.log("\n===== DEPARTMENT DETAILS =====");
        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);
        console.log("Employee IDs:", this.employeeIds);
    }
}
exports.Department = Department;
// Named export
