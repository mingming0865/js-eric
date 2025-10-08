console.log("video 43")

const person = {
    name1: "hoidanit",
    age: 25
}

console.log("person before: ", person);

//get data
console.log("age:", person.age);
console.log("name:", person["name1"]);

//set data
person.address = "hanoi";//thêm thuộc tính
person["language"] = "vietnamese"

delete person.address //xóa thuộc tính
console.log("person after: ", person);

