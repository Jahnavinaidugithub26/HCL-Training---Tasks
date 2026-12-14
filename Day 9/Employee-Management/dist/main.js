"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./models/Employee"));
const Department_1 = require("./models/Department");
const Manager_1 = __importDefault(require("./models/Manager"));
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
console.log("\n==================================");
console.log("     EMPLOYEE MANAGEMENT SYSTEM");
console.log("==================================");
// Create employee service
const employeeService = new EmployeeService_1.default();
// Create department
const department = new Department_1.Department(101, "IT Department");
// Create employees
const employee1 = new Employee_1.default(1, "Rahul", "rahul@gmail.com", 35000, "Developer", ["JavaScript", "TypeScript", "Node.js"], {
    city: "Vijayawada",
    phone: "9876543210"
});
const employee2 = new Employee_1.default(2, "Priya", "priya@gmail.com", 30000, "Tester", ["Manual Testing", "Automation Testing"], {
    city: "Gudlavalleru",
    phone: "9876543211"
});
// Create manager
const manager = new Manager_1.default(3, "Suresh", "suresh@gmail.com", 60000, ["Leadership", "Project Management"], {
    city: "Vijayawada",
    phone: "9876543212"
}, 5);
// Add employees
employeeService.addEmployee(employee1);
employeeService.addEmployee(employee2);
employeeService.addEmployee(manager);
// Add employees to department
department.addEmployee(employee1.employeeId);
department.addEmployee(employee2.employeeId);
department.addEmployee(manager.employeeId);
// Display department details
department.displayDepartment();
// Display manager details
manager.displayManagerDetails();
// Display all employees
employeeService.displayEmployees();
// Update employee salary
employeeService.updateSalary(1, 45000);
// Display updated employee details
employeeService.displayEmployees();
// Search employee
console.log("\n===== SEARCH EMPLOYEE =====");
const searchedEmployee = employeeService.findEmployee(2);
if (searchedEmployee) {
    console.log("Employee Found:", searchedEmployee.employeeName);
    console.log("Employee Salary: Rs.", searchedEmployee.salary);
}
else {
    console.log("Employee not found.");
}
console.log("\n==================================");
console.log(" APPLICATION EXECUTED SUCCESSFULLY");
console.log("==================================");
