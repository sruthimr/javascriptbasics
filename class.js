"use strict";
class Parent {
    greet() {
        console.log("hello");
    }
    greetings() {
        console.log("Welcome");
    }
}
class child extends Parent {
    greet() {
        super.greet();
        console.log("hi");
        super.greetings();
    }
}
let obj = new child();
obj.greet();
obj.greetings();
