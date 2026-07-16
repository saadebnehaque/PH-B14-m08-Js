//  Task 6 — Leap Year Checker



let year = 2004;


// true logic of leap year

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log('Leap Year');
} else {
    console.log('Not Leap Year');
}