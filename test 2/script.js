let shoppingList = ["Bread", "Milk", "Sugar", "Rice"];

// Display entire shopping list
console.log("Shopping List:", shoppingList);

// Display first item
console.log("First item:", shoppingList[0]);

// Display last item
console.log("Last item:", shoppingList[shoppingList.length - 1]);

// Add Cooking Oil
shoppingList.push("Cooking Oil");

// Remove first item
shoppingList.shift();

// Change Sugar to Tea Leaves
shoppingList[1] = "Tea Leaves";

// Display updated list
console.log("Updated Shopping List:", shoppingList);

// Display total items
console.log("Total items:", shoppingList.length);