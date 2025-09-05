/*for(let i=1;i<=50;i++){
    if (i%2===0){
        console.log(i)

        }
    }*/
   /* for( let i=i;i<=5;i++){
    for(let j=i;j<=i;j++){
document.writeln("*");

    }
    
document.writeln(br);
}*/

//fabonnici
 let num = 10;
 let a=0, b=1;
 for(let i=1;i<=num;i++){
    console.log(a);
    let temp = a+b;
    a = b;
    b = temp;
 }

//////////////////////////////////////////////////////////////////////////


/* 7.  let num = 1234;
 let strN = num.toString();
 let sum =0;
 for(let i=0;i<=num;i++){
    sum=sum+parseInt(strN[i])
    console.log(sum);
 }


 //swapping 
  let a = 20;*/










  //star 
  let star = 0;
  for(let i=0;i<5;i++){
    star++;
    let line = ''
    for(let j=0;j<star;j++){
        line = line + "*"    //sum=sum+0    line="**"
    }
    console.log(line);
  }
  let star = 6;
  space = -1;
  for(let i=0;i<5;i++){
    star--;
    space++;
    let line = ''
    for(let k=0;k<space;k++){
        line = line + "*"
    }
    for(let j=0;j<star;j++){
        line = line + "*"    
    }
    console.log(line);
  }


  let star = 6;
  space = -1;
  for(let i=0;i<5;i++){
    star--;
    space++;
    let line = ''
    for(let k=0;k<space;k++){
        line = line + "*"
    }
    for(let j=0;j<star;j++){
        line = line + "*"    
    }
    console.log(line);
  }


  let star = 6;
  space = -1;
  for(let i=0;i<5;i++){
    star--;
    space++;
    let line = ''
    for(let k=0;k<space;k++){
        line = line + "*"
    }
    for(let j=0;j<star;j++){
        line = line + "*"    
    }
    console.log(line);
  }

  
  let star = 6;
  space = -1;
  for(let i=0;i<5;i++){
    star--;
    space++;
    let line = ''
    for(let k=0;k<space;k++){
        line = line + "*"
    }
    for(let j=0;j<star;j++){
        line = line + "*"    
    }
    console.log(line);
  }

  
  let star = 6;
  space = -1;
  for(let i=0;i<5;i++){
    star--;
    space++;
    let line = ''
    for(let k=0;k<space;k++){
        line = line + "*"
    }
    for(let j=0;j<star;j++){
        line = line + "*"    
    }
    console.log(line);
  }

  
  let star = 0;
  space = 5;
  for(let i=0;i<5;i++){
    star++;
    space--;
    let line = ''
    for(let k=0;k<space;k++){
        line = line + "*"
    }
    for(let j=0;j<star;j++){
        line = line + "*"    
    }
    console.log(line);
  }

  