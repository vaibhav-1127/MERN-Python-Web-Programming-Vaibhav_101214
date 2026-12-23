def Operation(num1,num2):
    addition=num1+num2
    substraction=num1-num2
    multiplication=num1*num2
    division=num1/num2
    return addition,substraction,multiplication,division

addition, substraction, multiplication, division = Operation(27,9)

print(f"Addition = {addition}")
print(f"Substraction = {substraction}")
print(f"Multiplication = {multiplication}")
print(f"Division = {division}")