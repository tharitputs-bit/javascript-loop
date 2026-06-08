// Exercise #4: Displaying Restaurant Name
let restaurants = ["KFC", "MOMO PARADISE", "Nabezo"];
let newRestaurants = [];
// Start coding here
for (let key in restaurants) {
    newRestaurants.push("Restaurant Name : " + restaurants[key])
}
console.log(newRestaurants);
