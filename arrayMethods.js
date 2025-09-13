let orders = [
    ["coffee", "latte", "tea"],
    ["muffin", "croissant", "scone"]
];
// number of categories available (rows)
console.log("categories", orders.length); // 2
// number of drinks available (items in first row)
console.log("drinks", orders[0].length); // 3
// number of pastry items available (items in second row)
console.log("pastries", orders[1].length); // 3
// total number of items available
console.log("total items available", orders[0].length + orders[1].length); // 6
// use bracket notation to hardcode and log three orders
console.log("Order One:", orders[0][1], " and ", orders[1][0]); //latte and muffin
console.log("Order Two:", orders[0][0], " and ", orders[1][1]); //coffee and croissant
console.log("Order Three:", orders[0][2], " and ", orders[1][2]); //tea and scone
// accessing orders dynamically with variables
let drinkOrder = 2;
let pastryOrder = 0;
console.log("You ordered a", orders[0][drinkOrder], " and a ", orders[1][pastryOrder]); //tea and muffin
console.log("You ordered a", orders[0][1], " and a ", orders[1][2]); //latte and scone
console.log("You ordered a", orders[0][0], " and a ", orders[1][1]); //coffee and croissant
//adding the loop feature that logs all items in the drink category dynamically adjusting to the number of items using the .length method
console.log("Drinks available:");
for (let i = 0; i < orders[0].length; i++) {
    console.log(orders[0][i]);
}
//adding the loop feature that logs all items in the pastry category dynamically adjusting to the number of items using the .length method
console.log("Pastries available:");
for (let j = 0; j < orders[1].length; j++) {
    console.log(orders[1][j]);
}
//adding in a new drink item to the drink category and tracking the length using new variables and bracket notation
orders[0].push("flat white");
console.log("New drink added:", orders[0][orders[0].length - 1]);
console.log("Drinks available now:");
for (let i = 0; i < orders[0].length; i++) {
    console.log(orders[0][i]);
}
let row = 0; // drink category
let col = 3; //4th drink item added
console.log("You ordered a", orders[0][3], " and a ", orders[1][2]);

