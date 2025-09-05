//arrow function == by using  this  we can  reduce the code
/*let demo=()=>{
    console.log('hyy');

}
 //implict function
  let demo =()=>{console.log('hy');}
  demo()
  explicit function
  let demo2 = (a)=>{return}

  console.log(demo1('hy'));*/


//sum to the no 13 &17 by using the arrow function

  /*let sum = (a,b)=>{
    console.log(a+b)

  }
  sum(13,17)
  // multipletion 10,20,30 usin arrow function
   let multi = (a,b,c)=>{
    console.log(a*b*c)
   }
   multi(10,20,30)

   check the prime no or not using arrow fun
   let is prime = (num)=>{
    if(num<2){
        for(leti=1;i<=num;i++){
    if(i%num===0)
    return false

}
   }
   return true;
  console.log( Prime(9))

//perfect no 
let sum = 0;
let  perfect = (num)=>{
    for(leti=1;i<=num; i++ ){
if(num%i===0){
    sum= sum+i;

}
    }
return num=sum

}
console.log(perfect(9))





//IIFE== when a function is called immediately as soon the function is know  as immediate invoke.

//one time use and throw
//()()syntex
 /*(function)(){
 console.log("hy iam iife")
}())*/

(function(){
    let name="devendra"
    function demo(){
        console.log(`hy ${name} hoe are yoy`)
    }
    demo()
    let name1 ='astha'
    let demo1 = function(){
console.log(`hy ${name1} hoe are yoy`)
    }
    demo1()
})()
 

/*neasted function == function inside function*/





/* spread operator=== 
exmple of spread in array 
const arr1 = [1,2,3,4]
cost arr2 = [5,6,6,7]

const merged = [...arr1,...arr2]
console.log(merged);

exmple of spread in object

const user = {
name:astha,age:25}
const details = { countery:india,role:development}
const fulluser  = {...user1,...details}
console.log(fulluser);




i want to creat a copy array without reference




 const arr3 = [10,20,30]
 const copy = [...arr3]
 copy.push(40);
 consile.log(push);



 exmple of rest operator[function]




 function sum(a,b){
 console.log(a+b);
 }
 sum(10,30);

 function sum(...numbers){
 return numbers.reduce((total,num)=> total+num,0)
 }
console.log(sum(10,20,30,40,50));


rest with destructuring
const










higher order function == hof is a function which accept function as a paramter.


function HOF (n,cbf){
consol.log("hy i a hof");
child();

}
fuction child(){
console.log("hy i am call back functio");

}
HOF(child);

call back function== it is a function who passrd argument.

function HOF (n,cbf){
consol.log("n");
cbf()
}
function print1(){
console.log("hy i am example of cbf");
}
hof(10,print1)





pascal case -> GreetData,
camelcase ->getData,
snake case->get_data



example   function MultiGreet(count,greet){
for(let i=1;i<=count;i++){
greet();
}

}
function Greet(){
console.log("good morning");}
MultiGreet(100,greet)

