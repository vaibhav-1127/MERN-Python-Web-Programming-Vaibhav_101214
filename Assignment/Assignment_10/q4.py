student = {
    "Name": "Vaibhav",
    "Roll Number": 101,
    "Standard": "12th",
    "Marks": 85
}

print("Student Details:")
for key, value in student.items():
    print(key, ":", value)

student["Marks"] = 90

student["City"] = "Solapur"

print("Updated Dictionary:", student)