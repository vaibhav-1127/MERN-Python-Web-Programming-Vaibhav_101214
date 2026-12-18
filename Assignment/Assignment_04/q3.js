
let marks = [35, 67, 82, 49, 90, 58];

// 1. Filter passed students
let passed = marks.filter(mark => mark >= 50);
console.log("Passed Marks:", passed);

// 2. Convert marks into percentage
let percentage = marks.map(mark => mark + "%");
console.log("Percentage:", percentage);

// 3. Check if any student scored above 85
let result = marks.some(mark => mark > 85);
console.log("Above 85:", result);
