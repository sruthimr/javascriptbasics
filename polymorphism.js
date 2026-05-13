function add(...nums){
    return nums.reduce((t,n)=>t+n,0)


}
console.log(add(2,6))
console.log(add(4,7,9))