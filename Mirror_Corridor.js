let n = Number(prompt("Enter N:"));

let k = Number(prompt("Enter K:"));
let answer = -1;

  for (let x = 0; x <= 10000; x = x + 1) {

    let sum = n + x;

  
    let temp = sum;

     let reversedSum = 0;

    while (temp > 0) {

        let lastDigit = temp % 10;

         reversedSum = (reversedSum * 10) + lastDigit;
          temp = (temp - lastDigit) / 10;
    }

   
    if (sum == reversedSum) {

         if (sum % k == 0) {
              answer = x;
             break;
        }
}
}

alert(answer);