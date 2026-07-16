// Task 14 — Voting Eligibility (Nested if-else)


let age = 18;
let hasID = true;



if (age >= 18) {
    if (hasID) {
        console.log("Eligible to vote");
    } else {
        console.log('ID required');
    }
} else {
    console.log('Not eligible to vote');
}