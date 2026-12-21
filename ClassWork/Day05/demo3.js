
// 1. Create a new element
const newDiv = document.createElement("div");

// 2. Add content
newDiv.textContent = "Hello World";

// 3. Add element to DOM
document.body.appendChild(newDiv);

// 4. Create another paragraph
const newPara = document.createElement("p");
newPara.textContent = "This is a new paragraph";

// 5. Select parent element
const parent = document.getElementById("container");

// 6. Insert before existing paragraph
const referenceElement = parent.querySelector("p");

parent.insertBefore(newPara, referenceElement);
