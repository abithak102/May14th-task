let prices = [100, 200, 300, 400];

let total = 0;

for (let i = 0; i < prices.length; i++) {

    total = total + prices[i];
}

let average = total / prices.length;

console.log("Total Price:", total);
console.log("Average Price:", average);