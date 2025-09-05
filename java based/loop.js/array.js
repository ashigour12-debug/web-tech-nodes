array == 
let aar = [1,2,3,4,5,6,7,8]
arrr[2] = 6
console.log(arr[])
   

arrfor(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}
array /**
 * 
 */
Pop
push 
slice 
splice 
shift 
unshift 
find 
indexof 
include  
every 
some 
find



//push == push the element at the last 
let aa1 = [1,2,3,4,5,6]
arr1.push(100)
console.log(arr1);
 
//pop = pop the element form the Last 
    
let arr2 = [1,2,3,4,5,6]
let removeEle = arr2.pop();
console.log(arr2);
console.log(removeEle );

//shift = remove the element form the first 
let arr3 = [1,2,3,4,5,6]
console.log(arr.shift());

//unshift = add the element at the beging
let arr4 = [1,2,3,4,5,6]
arr4.unshift(0,1000,2000)
console.log(arr4);


//indexof = it will return the index of the element 
let arr5 = [1,2,3,4,5,6]
console.log(arr5.indexof(1,1));

//include =   it check boolean ->true/flase
let arr
let arr6 = ['java,'mern','harsh']
let check1 = arr6.incliude("harsh")
console.log(check1);




//slice== we can extract an subarray from the array 
// syntax = (star index,end index)   = star end[include],end[exclude]
let arr7= [1,2,3,4,5,6]
let slice = arr7.slice(1,6)
console.log(slice);


//splice = we can delete the element and in space of deleting element and changing /adding
//splice = (start index,deletecount,item1,iteam2)

let arr8= [1,2,3,4,5,6]
let splice = arr8.splice(2,4,2000,3000)
console.log(splice);
console.log(arr8);


//methods of iterations 
//for each = iterate on each element ,executes a call function (value,index,array)
//for of methods = it will return only value .-> array,string,maps
// for in methods = it will return onlym  key/index . -> array and object 


let arr8= [1,2,3,4,5,6,19,10]

arr9.for each ((value,index arry))