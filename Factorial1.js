/*
Write a recursive factorial function that takes a non-negative integer,
 and returns the product of all positive integers less than or equal to the input integer. 
 An input of 0 should return 1. The function should only accept numbers, so '4' should not
  be accepted as it is a string. All invalid inputs should return undefined.
*/

function factorialFunc(n) {

    if( typeof n !== 'number') {
        return console.log("Not a whole number");
    }

    else if (!Number.isInteger(n)) {
    return undefined;

    }

    else if (n < 0){
        return undefined;
        
    }
    else if(n === 0){
        return 1;
    }
    else{
       return n * factorialFunc(n-1);
       
    }
}

console.log(factorialFunc("4"));