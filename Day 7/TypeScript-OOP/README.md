
# TypeScript - Inheritance and Polymorphism

## Objective
To implement inheritance and runtime polymorphism using TypeScript classes, interfaces, constructors and methods.

## Project Structure

TypeScript-OOP/
│
├── inheritance/
│   ├── single.ts
│   ├── multilevel.ts
│   ├── hierarchical.ts
│   ├── multiple.ts
│   └── hybrid.ts
│
├── polymorphism/
│   └── method-overriding.ts
│
└── README.md

## Concepts Covered

1. Classes and Objects
2. Constructors
3. Properties and Methods
4. Single Inheritance
5. Multilevel Inheritance
6. Hierarchical Inheritance
7. Multiple Inheritance using Interfaces
8. Hybrid Inheritance
9. Method Overriding
10. Runtime Polymorphism
11. extends, implements and super keywords

## Technologies Used

- TypeScript
- JavaScript
- Node.js

## How to Execute

First, install TypeScript globally:

npm install -g typescript

Check the TypeScript version:

tsc --version

Compile and execute each file separately.

### Single Inheritance

tsc inheritance/single.ts --target ES2020 --module commonjs --outDir dist/single
node dist/single/single.js

### Multilevel Inheritance

tsc inheritance/multilevel.ts --target ES2020 --module commonjs --outDir dist/multilevel
node dist/multilevel/multilevel.js

### Hierarchical Inheritance

tsc inheritance/hierarchical.ts --target ES2020 --module commonjs --outDir dist/hierarchical
node dist/hierarchical/hierarchical.js

### Multiple Inheritance

tsc inheritance/multiple.ts --target ES2020 --module commonjs --outDir dist/multiple
node dist/multiple/multiple.js

### Hybrid Inheritance

tsc inheritance/hybrid.ts --target ES2020 --module commonjs --outDir dist/hybrid
node dist/hybrid/hybrid.js

### Runtime Polymorphism

tsc polymorphism/method-overriding.ts --target ES2020 --module commonjs --outDir dist/polymorphism
node dist/polymorphism/method-overriding.js

## Conclusion

This project demonstrates different types of inheritance and runtime polymorphism using TypeScript. It also explains how interfaces are used to achieve multiple inheritance.
