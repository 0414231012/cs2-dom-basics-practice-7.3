console.log("Hello World!");
let text = document.getElementById("poem");
let header = document.getElementById("title");

function changeColor() {
    console.log("Color!");
    let color = prompt("Enter a new color for the poem!")
    text.style.color = color;
}

function biggerText() {
    let size = prompt("Enter a px size!");
    text.style.fontSize = size;
}

//change the poem stuff
function changePoem() {
    let newHeading = prompt("Write your poem title!");
    header.innerText = newHeading;

    let newText = prompt("Write your poem!")
    text.innerText = newText;
}