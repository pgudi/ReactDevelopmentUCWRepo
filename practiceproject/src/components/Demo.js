/*
   Tradition approach of writing function
*/
function factorial(num)
{
    let fact=1;
    for(let i=num;i>=1;i--)
    {
        fact=fact * i;
    }
    console.log("Factorial of "+num+" is "+fact)
}
factorial(5)
console.log("+++++++++++++++++++++++++++++++++++++");
/*
   Anonymous approach of writing function
*/
let findFactorial = function (num)
{
    let fact=1;
    for(let i=num;i>=1;i--)
    {
        fact=fact * i;
    }
    console.log("Factorial of "+num+" is "+fact)
}
findFactorial(6)
console.log("+++++++++++++++++++++++++++++++++++++");
/*
   Arrow Function approach of writing function
*/
let findFactorial1 =  (num) =>{
    let fact=1;
    for(let i=num;i>=1;i--)
    {
        fact=fact * i;
    }
    console.log("Factorial of "+num+" is "+fact)
}
findFactorial1(7)