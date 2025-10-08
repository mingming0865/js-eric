console.log("video 40")

const scores = [10, 8, 3, 7, 5]

//read data
// scores.forEach((element, index) => {
//     console.log("index = ", index, "value = ", element)
// })

//modify data
const scorex2 = scores.map((element, index) => {
    return element * 2;
})

const otherScorex2 = scores.map((element, index) => element * 2)
console.log("scores =", scores)
console.log("scorex2 =", scorex2)
console.log("otherScorex2 =", otherScorex2)