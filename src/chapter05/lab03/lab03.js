console.log("lab 03")

const pr1 = {
    name: "áo thun",
    price: 100,
    inStock: true
}

const pr2 = {
    name: "quần short",
    price: 50,
    inStock: true
}

const pr3 = {
    name: "áo sơmi",
    price: 150,
    inStock: false
}

const pr4 = {
    name: "quần jean",
    price: 200,
    inStock: true
}

const pr5 = {
    name: "quần khoác",
    price: 300,
    inStock: false
}

const products = [pr1, pr2, pr3, pr4, pr5]
console.log("original", products)

const firstProduct = products[0];
console.log("1. Sản phẩm đầu tiên có tên là: ", firstProduct.name)

const products2 = [pr1, {
    name: pr2.name,
    price: 150,
    inStock: pr2.inStock
}, pr3, pr4, pr5];
console.log("2. update price pr2 = 150:", products2)

products.push({
    name: "last product",
    price: 900,
    inStock: false
})

console.log("3.add last product", products)

products.pop()
console.log("4.remove last product", products)

console.log("5. ==========")
products.map((item, index) => {
    console.log("product name = ", item.name)
})

const priceList = products.map((item, index) => {
    return item.price;
})

console.log("6.price list = ", priceList)

const inStockProduct = products.filter((item, index) => item.inStock === true);

console.log("7.inStockProduct: ", inStockProduct)

for (const key in pr1) {
    console.log(key, pr1[key])
}