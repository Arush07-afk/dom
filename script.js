const a = 10;
var b = 20;
let c = 10;
if(a==10){
    var d = 10;
}
console.log(d);
function print(n){
    console.log(n);
}

print(30);

// () => {}

let isEven = (num) => {
    return num % 2 === 0;
};

console.log(isEven(4));

let f = document.querySelector('h1');
f.addEventListener('click',() => {
    f.innerHTML = "Hello";
});

let p = document.querySelector('p');
f.addEventListener('keydown', (event) => {
    f.innerHTML = event.key;
});

let btn1 = document.querySelector('#btn1');
let btn2 = document.querySelector('#btn2');
let btn3 = document.querySelector('#btn3');


btn1.addEventListener('click', () => {
    document.body.style.backgroundColor = "lightcoral";
});
btn2.addEventListener('click', () => {
    document.body.style.backgroundColor = "lightblue";
});
btn3.addEventListener('click', () => {
    document.body.style.backgroundColor = "gray";
});
