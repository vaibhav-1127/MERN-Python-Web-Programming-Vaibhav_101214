
// 1. Selecting with ID
console.log("Selecting by ID:");
console.log(document.getElementById("header"));

// 2. Selecting with Class
console.log("Selecting by Class:");
console.log(document.getElementsByClassName("heading"));

// 3. Selecting with Tag
console.log("Selecting by Tag:");
console.log(document.getElementsByTagName("p"));

// 4. Selecting with Name
console.log("Selecting by Name:");
console.log(document.getElementsByName("info"));

// 5. Query Selector
console.log("Query Selector:");
console.log(document.querySelector(".container"));

// 6. Query Selector All
console.log("Query Selector All:");
console.log(document.querySelectorAll("button"));
