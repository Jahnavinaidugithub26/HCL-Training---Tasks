
export class Department {

    departmentId: number;
    departmentName: string;

    // Array
    employeeIds: number[];

    constructor(
        id: number,
        name: string
    ) {

        this.departmentId = id;
        this.departmentName = name;
        this.employeeIds = [];

    }

    addEmployee(employeeId: number): void {

        this.employeeIds.push(employeeId);

        console.log(
            `${employeeId} added to ${this.departmentName} department.`
        );

    }

    displayDepartment(): void {

        console.log("\n===== DEPARTMENT DETAILS =====");

        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);
        console.log("Employee IDs:", this.employeeIds);

    }

}

// Named export
