export {};
// Parent class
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

// Child class
class Student extends Person {
    rollNo: number;
    course: string;

    constructor(name: string, age: number, rollNo: number, course: string) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }

    attendClass(): void {
        console.log(this.name, "is attending class.");
        console.log("Roll Number:", this.rollNo);
        console.log("Course:", this.course);
    }
}

// Creating object
const student1 = new Student("Rahul", 21, 101, "Computer Science");

console.log("SINGLE INHERITANCE");
student1.displayPerson();
student1.attendClass();
