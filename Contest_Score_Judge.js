let a = Number(prompt("Enter correct (a):"));

let b = Number(prompt("Enter partial (b):"));

let c = Number(prompt("Enter wrong (c):"));

let score = (3 * a) + b - (2 * c);

if (score < 0) {

     score = 0;
}

if (a + b + c > 50) {

      score = score - 10;
}

if (score >= 60) {


     alert(score + ", PASS");
}   


else { 

    
    alert(score + ", FAIL");
}