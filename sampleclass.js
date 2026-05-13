class cars{
    constructor(no_of_wheels,color,engine_type){
        this.no_of_wheels=no_of_wheels  
        this.color=color
        this.engine_type=engine_type                     //this.referenece variable=parameter
    this.model=2
    this.year=2026
    }
    print_details() {
        console.log(this.no_of_wheels)
        console.log(this.color)
        console.log(this.engine_type)

        
    }
    print_model_year(){
        console.log(this.model)
        console.log(this.year)
    }
}
let car1 = new cars(4,"black","diesel")
car1.print_details()
car1.print_model_year()

let car2 = new cars(5,"white","petrol")
car2.print_details()
car2.print_model_year()