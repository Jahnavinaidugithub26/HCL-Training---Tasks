"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./Employee"));
class Manager extends Employee_1.default {
    constructor(id, name, email, salary, skills, contact, teamSize) {
        super(id, name, email, salary, "Manager", skills, contact);
        this.teamSize = teamSize;
    }
    displayManagerDetails() {
        console.log("\n===== MANAGER DETAILS =====");
        console.log("Manager Name:", this.employeeName);
        console.log("Manager ID:", this.employeeId);
        console.log("Team Size:", this.teamSize);
    }
}
exports.default = Manager;
