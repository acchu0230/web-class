nums = [63,264,8,802,420,50,758,350,92,375]
temp = 0
for i in range (nums):
    if temp < i:
        temp = 1
    print(temp)