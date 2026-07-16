// Task 21 — Discount System


let cartTotal = 120;

let isMember = true;



if (cartTotal >= 1000 && isMember) {
    console.log("20% Discount");
} else if (cartTotal >= 1000) {
    console.log('10% Discount');
} else {
    console.log("No Discount");
}