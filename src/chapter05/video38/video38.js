console.log("video 38")

const names = ["hoidanit", "eric", "bla bla", "nam", "nữ"]

//index = 0; arr[index]
console.log("0 = ", names[0])
console.log("2 = ", names[2])

// console.log("10 = ", names[10])

names[2] = "update name";

console.log("before", names)

names.push(true, 123) //thêm cuối mảng
names.unshift(null) //thêm đầu mảng

names.pop()//xóa cuối mảng
names.shift()//xóa đầu mảng
console.log("after", names)