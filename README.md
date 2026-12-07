# MyAccountApp — Practical Tutorial 04

**Course:** Mobile Application Development  
**Department:** Department of Statistics & Computer Science, University of Kelaniya  
**Student Number:** PS/2022/199  

---

## Overview

`MyAccountApp` is a multi-screen React Native mobile application built with **Expo** and **Expo Router**. It demonstrates client-side form handling, input validation, dynamic age calculation, parameter passing between screens, and conditional stack navigation.

---

## Key Features Implemented

1. **Account Registration Screen (`app/index.js`)**
   - Captures user details (`Username`, `Email`, `Phone Number`, `Year of Birth`, `Password`, and `Confirm Password`) using React `useState` and `TextInput`.
   - Configures appropriate input UX (`keyboardType` for email/phone/numeric inputs and `secureTextEntry` for password fields).
   - Validates that all fields are filled, passwords match, and the entered birth year is valid using React Native `Alert`.
   - Dynamically calculates the user's age from the current year and passes user parameters to the Review screen via `router.push()`.

2. **Details Review & Verification Screen (`app/review.js`)**
   - Retrieves passed route parameters using Expo Router's `useLocalSearchParams()`.
   - Displays the submitted details alongside the calculated age (`Age: [calculated age]`).
   - Allows returning to the Registration screen while preserving form state via `router.back()` (**Edit Info**).
   - Enforces a conditional age gate (**Confirm & Submit**) that blocks users under 18 with a warning `Alert` and forwards eligible users to the Success screen.

3. **Confirmation Screen (`app/success.js`)**
   - Extracts the `userName` parameter and renders a personalized account creation confirmation message.

---

## Project Structure

```text
MyAccountApp/
├── app/                  # (or src/app/)
│   ├── index.js          # Registration screen & form validation
│   ├── review.js         # Parameter review & under-18 conditional guard
│   └── success.js        # Account creation confirmation screen
├── Output_Screens/       # Screenshots of app screens and validation alerts
└── README.md             # Project documentation