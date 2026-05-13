const a = 4
var sum = 0
for(i=1;i<=a;i++){
  sum = sum + i;
}
console.log("sum =", sum)
for(i=1;i<=50;i++){
    if(i%3==0 && i%5==0){
        console.log("fizzbuzz");
    }
        else if (i%3==0)
        {
            console.log("fizz");

        }
         else if (i%5==0)
          {
            console.log ("buzz");

        }
        else {
            console.log (i)
        }

    }