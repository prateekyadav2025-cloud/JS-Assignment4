let n = Number(prompt("Enter N:"));
let seed = Number(prompt("Enter seed:"));

let sum = 0;

 let m = 0;

 let skipNumber =  seed + 2;

while (sum < n) {

    m = m + 1;
    
    
    if (m % skipNumber != 0) {

         sum = sum + m;
    }
}

alert("m: " + m +  "\nsum: " + sum);