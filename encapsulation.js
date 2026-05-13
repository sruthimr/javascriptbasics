class Accountdetails{
    start(){
        console.log("account is started")
    }
    #checkbalance(){
        console.log("Balance is being checked")
    }
    withdrawal(){
       this.#checkbalance()
       console.log("withdrawal has been initialised")
    }
}
let userdetails =new Accountdetails()
userdetails.start()
userdetails.withdrawal()
