export {};
// Base class
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayPerson(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

// Derived class
class Student extends Person {
    rollNo: number;
    course: string;

    constructor(name: string, age: number, rollNo: number, course: string) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }

    attendClass(): void {
        console.log("Roll Number:", this.rollNo);
        console.log("Course:", this.course);
        console.log(this.name, "is attending class.");
    }
}

// Further derived class
class GraduateStudent extends Student {
    researchTopic: string;

    constructor(
        name: string,
        age: number,
        rollNo: number,
        course: string,
        researchTopic: string
    ) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }

    submitThesis(): void {
        console.log("Research Topic:", this.researchTopic);
        console.log("Thesis submitted successfully.");
    }

    publishPaper(): void {
        console.log("Research paper published successfully.");
    }
}

// Creating object
const graduate = new GraduateStudent(
    "Anil",
    24,
    201,
    "Computer Science",
    "Artificial Intelligence"
);

console.log("\nMULTILEVEL INHERITANCE");

graduate.displayPerson();
graduate.attendClass();
graduate.submitThesis();
graduate.publishPaper();
