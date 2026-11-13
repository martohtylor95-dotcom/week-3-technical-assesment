console.log("Numbers 1 to 20:");

for (let i = 1; i <= 20; i++) {
    console.log(i);
}

// Print even numbers
console.log("Even Numbers:");

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// Print odd numbers
console.log("Odd Numbers:");

for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

// Calculate sum from 1 to 20
let sum = 0;

for (let i = 1; i <= 20; i++) {
    sum += i;
}

console.log("Total Sum:", sum);

// Print numbers from 20 down to 1
console.log("Reverse Numbers:");

for (let i = 20; i >= 1; i--) {
    console.log(i);
}