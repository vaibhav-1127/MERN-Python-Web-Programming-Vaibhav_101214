
const heading = document.getElementById("heading");
const para = document.getElementById("para");
const container = document.getElementById("container");

// 1. Creating elements
const newDiv = document.createElement("div");
newDiv.textContent = "Hello World";
document.body.appendChild(newDiv);

// 2. Insert before an existing element
const newPara = document.createElement("p");
newPara.textContent = "This paragraph is inserted before the original paragraph.";
container.insertBefore(newPara, para);

// 3. Modifying content
heading.innerHTML = "<strong>DOM Manipulation Demo</strong>";
para.innerText = "Paragraph content modified successfully.";

// 4. Modifying attributes
para.setAttribute("data-id", "123");

const id = para.getAttribute("data-id");
console.log("Attribute value:", id);

para.setAttribute("title", "Modified Paragraph");
console.log("Title:", para.getAttribute("title"));

// 5. Modifying styles
heading.style.color = "blue";
heading.style.fontSize = "30px";

// 6. Modifying CSS classes
para.className = "myclass";
para.classList.add("active");
para.classList.remove("hidden");
para.classList.toggle("visible");

// 7. Button events
document.getElementById("changeBtn").addEventListener("click", () => {
    para.innerText = "Button clicked! Content changed.";
});

document.getElementById("styleBtn").addEventListener("click", () => {
    para.style.color = "red";
    para.style.fontSize = "20px";
});

document.getElementById("classBtn").addEventListener("click", () => {
    para.classList.toggle("active");
});

console.log("DOM Manipulation completed!");
console.log("Created element:", newDiv);
console.log("Modified paragraph:", para);
