class   Parent{
    greet() : void{
        console.log("hello")
    }
    greetings() : void{
        console.log("Welcome")

    }
}
class child extends Parent{
greet() : void
{

super.greet()
console.log("hi")
super.greetings()
}
}
let obj = new child()
obj.greet()
obj.greetings()