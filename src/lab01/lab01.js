console.log("lab 01")

//fullName: tên đầy đủ (string)
const fullName = "eric";

//birthYear: năm sinh (number)
const birthYear = 2000;

//isStudent: true/false
const isStudent = false;

const today = new Date();
const currentYear = today.getFullYear();

const calculatedAge = currentYear - birthYear;

// Tên: [fullName]
// Tuổi: [calculatedAge]
// Sinh viên: [Đúng/Sai]

console.log(`
Tên: ${fullName}
Tuổi: ${calculatedAge}
Sinh viên: ${isStudent}
    `)

console.log("Tên:", fullName)
console.log("Tuổi:", calculatedAge)
console.log("Sinh viên:", isStudent)
