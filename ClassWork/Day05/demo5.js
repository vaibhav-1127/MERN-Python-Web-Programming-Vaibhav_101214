
// 1. Event Handling
const button = document.getElementById("clickBtn");
const message = document.getElementById("message");

button.addEventListener("click", (event) => {
    message.innerText = "Button clicked successfully!";

    console.log("Button clicked!");
    console.log("Event target:", event.target);
});

// 2. Dynamic List Creation
const fruits = ["Apple", "Banana", "Orange", "Mango"];

const fruitList = document.getElementById("fruitList");

fruits.forEach((item) => {
    const li = document.createElement("li");

    li.innerText = item;

    fruitList.appendChild(li);
});

console.log("Dynamic fruit list created!");
console.log(fruits);

// 3. Form Validation
const form = document.getElementById("myForm");

form.addEventListener("submit", (event) => {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (name === "" || !email.includes("@")) {

        event.preventDefault();

        alert("Please enter a valid name and email!");

        console.log("Form validation failed!");

    } else {

        event.preventDefault();

        alert("Registration successful!");

        console.log("Form submitted successfully!");
        console.log("Name:", name);
        console.log("Email:", email);
    }

});

console.log("DOM Events program loaded!");
