
console.log(document.links);
console.log(document.links[0]);
console.log(document.links[1]);
console.log(document.links[2]);


  let demo = document.links;
  console.log(demo);


  for(let i = 0;i<demo.length;i++){
    demo[i].className = "demo"
    demo[i].href = "http://www.google.com"
    console.log(demo.[i]);

  }

// Image

let img = document.images;
for(i = 0;i<img.length;i++){
    img[i].src = ""
    img[i].style.height = "200px"
    img[i].style.width = "200px"
     img[i].style.borderRadius = "10px"

}

// form

let form = document.forms;
for(i=0;i<form.length;i++){
    form[i].style.height = "400px"
    form[i].style.width = "400px"
}

