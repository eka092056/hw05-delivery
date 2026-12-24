// delivery.js

// data
const orderTotal = 50;
const distanceKm = 6;
const isMember = false;
const deliveryFee = 3 + (distanceKm * 0.5); // calculation
// rules
if (orderTotal >= 50 || isMember) {
    console.log("Free delivery, no delivery fee");
} else {
console.log( `your delivery fee is ${deliveryFee} Gel` );
    } 
//სინტაქსური შეცდომა - აკლდა დამხურავი ფრჩხილი.
//გასწორება - დავამატე დამხურავი ფრჩხილი