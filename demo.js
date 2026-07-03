function changeText() {
    document.getElementById("heading").innerHTML = "Welcome to JavaScript";
}

function randomNumber() {
    let num = Math.floor(Math.random() * 100) + 1;
    alert("Random Number: " + num);
}