// How to use  change eventListener  in js 

let main = document.querySelector("main");
let select = document.querySelector("select");
let lable = document.getElementById("l");

select.addEventListener("change", (e) => {
  lable.innerText = `${e.target.value}selected sucessesfully`;
  console.log(e.target.value);
})

// How to use  keydown eventListener  in js 

let h1 = document.querySelector("h1");
h1.style.backgroundColor = "rgba(244, 20, 95, 1)";
h1.style.padding = "200px";
window.addEventListener("keydown", (val) => {
  if (val.key === "") {
    h1.textContent = "Space";
  }
  else {
    h1.textContent = val.key;
  }
});

// How to use  click eventListener  in js 
// classList

let box3 = document.querySelector("#box3");
let card = document.querySelector("#box3 .card");
let H1 = document.querySelector("#box3  h1");
let btn = document.querySelector("#box3  button");


btn.addEventListener("click", () => {
  if (box3.classList.contains("dark")) {
    btn.innerHTML = "light";
    box3.classList.remove("dark");
    box3.classList.add("light");
    card.classList.remove("dark");
    card.classList.add("light");
    btn.style.color = "white";
    btn.style.backgroundColor = "black";
  }
  else {
    btn.innerHTML = "dark";
    box3.classList.remove("light");
    box3.classList.add("dark");
    card.classList.remove("light");
    card.classList.add("dark");
    btn.style.color = "black";
    btn.style.backgroundColor = "white";
  }

});

// How to use  change eventListener  in js 
// Event Bubbling 

let box4 = document.querySelector("#box4");
let choose = document.querySelector("#theme-color");

choose.addEventListener("change", (c) => {
  box4.style.backgroundColor = `${c.target.value}`;
  console.log(c.target.value);
})

// How to use  click  and change eventListener  in js 


let upload = document.querySelector(".Upload");
let fileInput = document.querySelector("#inputFile");

upload.addEventListener("click", () => {
  fileInput.click();
})

fileInput.addEventListener("change", (u) => {
  let file = u.target.files[0];
  if (file) {
    upload.textContent = file.name;
  }
})

// How to use  mouseover eventListener  in js 

let square = document.querySelector(".square");

window.addEventListener("mousemove", (m) => {
  square.style.left = m.clientX + "px";
  square.style.top = m.clientY + "px";
})

// How to use  click eventListener  in js 
//toggle

let ul = document.querySelector("ul");

ul.addEventListener("click", (dets) => {
  dets.target.classList.toggle("line");
})

// How to use  click eventListener  in js 
// Event Bubbling 

let btnBox = document.querySelector(" .container3 button");
let container1 = document.querySelector(" .container1 ");
let container2 = document.querySelector(" .container2 ");
let container3 = document.querySelector(" .container3 ");

btnBox.addEventListener("click", () => {
  container3.style.backgroundColor = "#715A5A";
})

container1.addEventListener("click", () => {
  container1.style.backgroundColor = "#37353E";
})

container2.addEventListener("click", () => {
  container2.style.backgroundColor = "#44444E";
})

// How to use  click eventListener  in js 
// Event Capturing

let btnBox8 = document.querySelector(" .container6 button");
let container4 = document.querySelector(" .container4 ");
let container5 = document.querySelector(" .container5 ");
let container6 = document.querySelector(" .container6 ");

btnBox8.addEventListener("click", (a) => {
  a.stopPropagation();
  container6.style.backgroundColor = "#715A5A";
},
  { once: true })


container4.addEventListener("click", (b) => {
  b.stopPropagation();
  container4.style.backgroundColor = "#37353E";
},
  { once: true })

container5.addEventListener("click", (c) => {
  c.stopPropagation();
  container5.style.backgroundColor = "#44444E";
},
  { once: true })

// How to use  input eventListener  in js 
// How to find out the length of text through js 

let inp = document.querySelector("#box9 input");
let span1 = document.querySelector("#box9 .span1");
let span2 = document.querySelector("#box9 .span2");
let textarea = document.querySelector("#box9 textarea");


inp.addEventListener("input", () => {
  span1.textContent = inp.value.length;
  let left = 20 - (inp.value.length);
  span2.textContent = left;
  if (left < 0) {
    span2.style.color = "red";
  }
  else {
    span2.style.color = "white";
  }
  textarea.textContent = inp.value;
})

// How to use  setInterval   in js 
// How to find out the length of text through js 

let fill = document.querySelector(".fill");
let per = document.querySelector(".percent");
let h3 = document.querySelector(" .box10 h3");

let count = 0;
let sec = 5;


let inter = setInterval(() => {
  if (count <= 99) {
    count++;
    fill.style.width = `${count}%`;
    per.textContent = `${count}%`;
  }
  else {
    h3.textContent = "Downloaded";
    clearInterval(inter);
  }
}, (sec * 1000) / 1000)


