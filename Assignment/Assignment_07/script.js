
// Q3: Select main heading using getElementById()

const heading = document.getElementById("mainHeading");

console.log("Q3 - Main Heading:");
console.log(heading);


// Q4: Select course rows using getElementsByClassName()

const courses = document.getElementsByClassName("course");

console.log("Q4 - All Course Rows:");
console.log(courses);


// Q5: Select all table row elements using getElementsByTagName()

const rows = document.getElementsByTagName("tr");

console.log("Q5 - All Table Rows:");
console.log(rows);


// Q6: Perform operations using querySelector()

// Select main heading using ID
const selectedHeading = document.querySelector("#mainHeading");

// Select first course row using class name
const firstCourse = document.querySelector(".course");

// Select course table using tag name
const table = document.querySelector("table");

console.log("Q6 - Selected Heading:", selectedHeading);
console.log("Q6 - First Course Row:", firstCourse);
console.log("Q6 - Course Table:", table);


// Q7: Change main heading using innerText

heading.innerText = "Sunbeam Academic Management System";

console.log("Q7 - Updated Heading:", heading.innerText);


// Q8: Modify subheading using innerHTML

const subHeading = document.getElementById("subHeading");

subHeading.innerHTML = "<b>Available Courses at Sunbeam Infotech</b>";

console.log("Q8 - Updated Subheading:", subHeading.innerHTML);
