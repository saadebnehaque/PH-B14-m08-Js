// Task 22 — Login + Role Check (Final Challenge)


let username = "saad";
let password = "12345";
let role = "admn";



if (username === "saad" && password === "12345") {
    console.log("Login Successful");

    if (role === "admin") {
        console.log("Admin Panel");
    } else if (role === "user") {
        console.log("User Dashboard");
    } else {
        console.log('Guest');
    }
} else {
    console.log("Invalid username or password");
}

// Ternary Operator
let loginStatus =
    username === "saad" && password === "12345"
        ? "Logged In"
        : "Login Failed";

console.log(loginStatus);