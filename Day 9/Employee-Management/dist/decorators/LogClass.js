"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
function LogClass(constructor) {
    console.log(`Class Decorator: ${constructor.name} class has been decorated.`);
}
