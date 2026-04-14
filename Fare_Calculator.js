let base = Number(prompt("Enter base:"));

let distance = Number(prompt("Enter distance:"));

let minutesLate = Number(prompt("Enter minutesLate:"));

let seed = Number(prompt("Enter seed:"));

let fare = base + (7 * distance);

if (minutesLate > 15) {
    fare = fare + 20;
}

if (distance > 10) {
    fare = fare + (0.10 * fare);
}

if (seed % 2 != 0) { 

     fare = fare - seed;
} 

else {
    fare = fare + seed;
}


let remainder = fare % 5;

if (remainder > 0) {

    
    fare = fare - remainder + 5; 
}

alert(fare);