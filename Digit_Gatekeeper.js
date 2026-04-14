let L = Number(prompt("Enter L:"));
let R = Number(prompt("Enter R:"));
let K = Number(prompt("Enter K:"));
let count = 0;

for (let x = L; x < R; x = x + 1) {


    if (x % K == 0) {
        

     let temp = x;

     let hasZero = false;

    let sum = 0;

        while (temp > 0) {
            let lastDigit = temp % 10;

            if (lastDigit == 0) {
                hasZero = true;
           }
            sum = sum + lastDigit;

            
        
        temp = (temp - lastDigit) / 10; 
        }


      
        if (hasZero == false) {
            
         
            let isPrime = true;
            if (sum <= 1) {

              isPrime = false;
            }
          
            for (let i  = 2; i < sum; i = i + 1) {
 
                if (sum % i == 0) {
                  isPrime  = false;

                }
            }


         if (isPrime == true) {

                count =  count + 1;

            }
     }
    }
}

alert(count);