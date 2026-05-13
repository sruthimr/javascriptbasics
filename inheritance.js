class A {
    greet(){
        console.log ("Hello")
    }
    invitations(){
        console.log("welcome")
    }
}
class B extends A{
    greet(){
       // super.greet()// CLASS A YILULLA GREETINE VILICHU
        console.log("Hi")
    }
}
let a = new B()
a.greet()
a.invitations()