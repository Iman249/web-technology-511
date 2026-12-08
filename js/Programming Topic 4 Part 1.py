count=0
while count < 5:
    print("Iman")
    count += 1


for num in [0, 1, 2, 3, 4]:
    print(num, end="\t")   #Use the end parameter if you want it to print on the same line


for num in range(5):
    print("Erin")


for num in range(1,10, 2):  #1 = starting value, 10= ending point(-1), 2= the step
    print(num)


for i in range(1, 6):
    square = i**2
    print(f"The square of {i} is {square}")