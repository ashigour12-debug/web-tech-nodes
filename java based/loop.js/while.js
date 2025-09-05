/*ileloop

let i = 1;
let sum = 0;
while(i<=10){
    sum=sum+i;
    i++;
}
consolr.log(sum);*/


//extract yhe digit from the number 5435.
/*let num = 5435;
while(num>0){
    let digit = num%10;
console.log(digit);
num = Math.floor(num/10);
}*/

 //sum of all the digit  where number is 34567// let num = 34567;
/* let sum = 0;
 while(num>0){
    let digit = num%10;
    sum = sum +digit;
    num = Math.floor(num/10);

 } console.log (sum)*/

// sum of all  the all digitand sum and display the number
 /*let num = 34567;
 let squre = 0;
 let sum =  0;
 while(num>0){
    let digit = num%10;
     squre= digit*digit;
     sum = sum + digit;
    num = Math.floor(num/10); 
 }
 console.log (sum);*/

// find the laegesrt digit in a given number using a while loop


/*let num =45732;
let largest = 0;
while(num>0){
    let digit = num%10;
    if (digit>largest){
        largest= digit;

    }
    num = num/10;

} 
console.log(largest);*/

// count the number of digits in a number using a while loop. input no = 34543
/*let num = 34543;
count = 0;
while(num>0){
    num =Math.floor(num%10;)
 count ++;

}
console.log(count);*/



//factorial number 
/*let num = 10;

let fact = 1;
while(num>0){
    fact = fact * num;

num--;

}
console.log(fact);*/



do while 

let i= 0;
let n =5;
 do {
    console.log(i);
    i++;

 } while(i<=n)
