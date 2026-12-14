
import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

// Interface
export interface EmployeeContact {
    city: string;
    phone: string;
}

// Type alias with union type
export type EmployeeRole =
    "Developer" | "Tester" | "HR" | "Manager";

// Interface for employee details
export interface EmployeeDetails {
    id: number;
    name: string;
    email: string;
    salary: number;
    role: EmployeeRole;
}

@LogClass
export class Employee {

    // Property decorators
    @Required
    employeeId!: number;

    @Required
    employeeName!: string;

    @Required
    email!: string;

    // Primitive types
    salary: number;
    isActive: boolean;

    // Array
    skills: string[];

    // Object
    contact: EmployeeContact;

    // Union type
    role: EmployeeRole;

    // Optional property
    phone?: string;

    // Constructor
    constructor(
        id: number,
        name: string,
        email: string,
        salary: number,
        role: EmployeeRole,
        skills: string[],
        contact: EmployeeContact,
        isActive: boolean = true
    ) {

        this.employeeId = id;
        this.employeeName = name;
        this.email = email;
        this.salary = salary;
        this.role = role;
        this.skills = skills;
        this.contact = contact;
        this.isActive = isActive;

    }

    // Function parameter and return types
    getEmployeeDetails(): EmployeeDetails {

        return {
            id: this.employeeId,
            name: this.employeeName,
            email: this.email,
            salary: this.salary,
            role: this.role
        };

    }

}

// Default export
export default Employee;
