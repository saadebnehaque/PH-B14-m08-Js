// Task 13 — Season Finder




let month = 4;
month = 1;
month = 2;
month = 3;
month = 4;
month = 5;
month = 6;
month = 7;
month = 8;
month = 9;
month = 10;
month = 11;
month = 12;
month = 13;


if (month === 12 || month === 1 || month === 2) {
    console.log("Winter");
} else if (month === 3 || month === 4) {
    console.log("Spring");
} else if (month === 5 || month === 6) {
    console.log("Summer");
} else if (month === 7 || month === 8 || month === 9) {
    console.log("Monsoon");
} else if (month === 10 || month === 11) {
    console.log('Auntumn');
}else{
    console.log('Invalid month');
}