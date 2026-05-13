function add (a,b)
{
    return new Promise((resolve)=>{
        setTimeout(()=>
        { resolve(a+b)},1000);
    })}
async function calculate(){
    let result= await add(10,20)
    console.log(result)
}
calculate()