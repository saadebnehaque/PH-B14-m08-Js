# Module 8: Conditionals & Decision Making — Practice Tasks

## 📌 Task 1 — Comparison Operators

Take two variables `price1` and `price2`, and compare them using all comparison operators.

### Requirements
- Use:
  - `==`
  - `===`
  - `!=`
  - `!==`
  - `>`
  - `<`
  - `>=`
  - `<=`
- Print every result using `console.log()`.

---

## 📌 Task 2 — Equality vs Strict Equality

Guess the output first, then verify it using code.

### Compare
- `"5" == 5`
- `"5" === 5`

Print both results using `console.log()`.

---

## 📌 Task 3 — Rain Check

Create a variable named `isRaining`.

### Requirements
- If it is `true`, print:

```
Take an umbrella
```

Use only `if`.

---

## 📌 Task 4 — Stock Checker

Create a variable named `stock`.

### Requirements
- If `stock` is `0`, print:

```
Out of stock
```

Use only `if`.

---

## 📌 Task 5 — Positive or Negative

Create a number variable.

### Requirements
- If the number is positive, print:

```
Positive
```

- Otherwise print:

```
Negative
```

Use `if-else`.

---

## 📌 Task 6 — Leap Year Checker

Create a variable named `year`.

### Requirements
Check whether it is a leap year.

**Hint**

```javascript
year % 4 === 0
```

---

## 📌 Task 7 — Speed Checker

Create a variable named `speed`.

### Requirements
- If speed is greater than `80`, print:

```
Overspeeding
```

- Otherwise print:

```
Normal speed
```

---

## 📌 Task 8 — Entry Permission

Create two variables:

- `age`
- `hasTicket`

### Requirements

Print:

```
Entry allowed
```

Only if:
- Age is above 18
- AND the person has a ticket

Use the `&&` operator.

---

## 📌 Task 9 — Holiday Checker

Create two variables:

- `isWeekend`
- `isHoliday`

### Requirements

If either one is `true`, print:

```
No work today
```

Use the `||` operator.

---

## 📌 Task 10 — Simple Login System

Create variables:

- `username`
- `password`

### Requirements

Print:

```
Login successful
```

Only if both username and password are correct.

---

## 📌 Task 11 — Grading System

Create a variable named `marks`.

### Requirements

Build a grading system with at least **5 branches**.

Example grades:

- A+
- A
- B
- C
- F

Use `if-else if`.

---

## 📌 Task 12 — BMI Checker

Create a variable named `bmi`.

### Requirements

Determine the category:

- Underweight
- Normal
- Overweight
- Obese

Use `if-else if`.

---

## 📌 Task 13 — Season Finder

Create a variable named `month` (1–12).

### Requirements

Determine which season the month belongs to.

Example:

- Winter
- Summer
- Monsoon
- Spring
- Autumn

---

## 📌 Task 14 — Voting Eligibility (Nested if-else)

Create two variables:

- `age`
- `hasID`

### Requirements

Use nested `if-else` to determine whether someone is eligible to vote.

---

## 📌 Task 15 — Dashboard Access

Create two variables:

- `isLoggedIn`
- `isAdmin`

### Requirements

Print:

- `Admin Dashboard`
- `User Dashboard`
- `Please Login`

Use nested `if-else`.

---

## 📌 Task 16 — Even or Odd (Ternary)

Create a number variable.

### Requirements

Determine whether the number is:

- Even
- Odd

Use the ternary operator.

---

## 📌 Task 17 — Adult or Minor

Create a variable named `age`.

### Requirements

Using the ternary operator, print:

- Adult
- Minor

---

## 📌 Task 18 — Price Checker

Create a variable named `price`.

### Requirements

Using the ternary operator:

- If price is greater than `1000`

```
Expensive
```

- Otherwise

```
Affordable
```

---

## 📌 Task 19 — Permission Check

Create a variable named `hasPermission`.

### Requirements

Use the `!` operator.

If permission is not granted, print:

```
Access Denied
```

---

## 📌 Task 20 — Online Status

Create a variable named `isOnline`.

### Requirements

Use the NOT (`!`) operator.

If the user is offline, print:

```
User is offline
```

---

## 📌 Task 21 — Discount System

Create variables:

- `cartTotal`
- `isMember`

### Requirements

- If cart total is above **1000** **AND** the user is a member

```
20% Discount
```

- If cart total is above **1000** only

```
10% Discount
```

- Otherwise

```
No Discount
```

Use logical operators together with `if-else if`.

---

## 📌 Task 22 — Login + Role Check (Final Challenge)

Create variables:

- `username`
- `password`
- `role`

### Requirements

Build a complete login system.

- Verify username and password.
- If login is successful:
  - Show **Admin Panel** for admin.
  - Show **User Dashboard** for user.
- Otherwise print:

```
Invalid username or password
```

### This challenge should combine:

- Comparison Operators
- Logical Operators
- `if`
- `if-else`
- `if-else if`
- Nested Conditions
- Ternary Operator