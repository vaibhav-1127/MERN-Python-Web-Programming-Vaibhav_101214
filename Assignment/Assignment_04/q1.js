
let student = {
    studentId: 101,
    fullName: "Vaibhav Kumbhar",
    email: "vaibhav@gmail.com",
    course: "AIML",
    marks: [80, 85, 90]
};

// Step 1: Display student object
console.log("Student Object:");
console.log(student);

// Step 2: Convert object into JSON string
let jsonData = JSON.stringify(student);
console.log("JSON String:");
console.log(jsonData);

// Step 3: Convert JSON string into object
let studentData = JSON.parse(jsonData);
console.log("Converted Object:");
console.log(studentData);
