
import Employee, {
    EmployeeContact
} from "./Employee";

export default class Manager extends Employee {

    teamSize: number;

    constructor(
        id: number,
        name: string,
        email: string,
        salary: number,
        skills: string[],
        contact: EmployeeContact,
        teamSize: number
    ) {

        super(
            id,
            name,
            email,
            salary,
            "Manager",
            skills,
            contact
        );

        this.teamSize = teamSize;

    }

    displayManagerDetails(): void {

        console.log("\n===== MANAGER DETAILS =====");

        console.log("Manager Name:", this.employeeName);
        console.log("Manager ID:", this.employeeId);
        console.log("Team Size:", this.teamSize);

    }

}
