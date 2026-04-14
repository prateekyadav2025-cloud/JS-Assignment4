                                                                     JS-Assignment 4

Name:Prateek Yadav

 This repo has all my solutions for Assignment 4. As requested, I stuck completely to the basics we've covered so far. Everything is done with plain JavaScript using prompt() and alert(). I specifically avoided using string methods, arrays, or built-in functions like parseInt() or Math.ceil()`, and instead used basic loops and math operators (like modulo) to solve everything.

Here's a quick breakdown of how I tackled each file:

Digit Gatekeeper.js 
For this one, I just ran a for loop from L to R. Instead of converting the numbers to strings to check for zeros or to sum the digits, I used a while loop with % 10 to peel off the digits one by one mathematically. If it didn't have a zero, I ran a basic loop to check if the sum was prime. 


Roll-Seed Lock.js 
Since the instructions said to run the steps exactly 3 times, I just used a fixed loop. To find the middle digit of the final 3-digit number without using string indexing, I chopped off the last digit with math and then checked the new last digit against the seed. 


Mirror Corridor.js 
I just ran a loop from 0 up to 10000 for X. To figure out if N + X was a palindrome, I mathematically built a reversed version of the sum inside a while loop (extracting the last digit and multiplying the reversed total by 10). The first time it matched and was divisible by K, I broke the loop.


Fare Calculator.js 
This is mostly just a sequence of if statements applying the rules in order. The only slightly tricky part was rounding up to the nearest multiple of 5 without using Math. I ended up just finding the remainder with % 5 and, if there was one, subtracting it and adding 5 to bump it up to the next bracket.


 Skipping Numbers.js 
I used a while loop that just keeps adding to a total sum until it hits N. Inside the loop, I used the modulo operator to check if the current counter m was divisible by the skip number (seed + 2). If it wasn't, I added it to the pile.


Contest Score Judge.js 
Super straightforward. I calculated the raw score first, then ran it through a couple of if blocks to reset it to 0 if it went negative, and to apply the 10-point penalty if they answered more than 50 questions. A final check determines the PASS/FAIL alert.
