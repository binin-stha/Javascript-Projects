# Smart Tip Calculator

## Overview

Smart Tip Calculator is a simple browser-based utility that calculates the tip amount, total bill, and per-person share based on a user-entered bill amount, tip percentage, and number of people. The project is built with HTML, CSS, and JavaScript and is designed to provide fast, clear, and user-friendly bill splitting.

## Features

- Calculates tip amount from a bill total and selected tip percentage
- Computes the final bill including tip
- Splits the total evenly among multiple people
- Displays validation messages when required input is missing
- Provides a reset option to clear the current result and start again
- Uses a clean, responsive layout for a straightforward user experience

## How It Works

1. The user enters the bill amount, desired tip percentage, and number of people.
2. When the form is submitted, JavaScript intercepts the default page refresh behavior.
3. The application validates the bill amount before running calculations.
4. If the input is valid, the app calculates:
   - the tip amount
   - the total bill including tip
   - the amount each person should pay
5. The calculated values are displayed in the result section.
6. If the bill amount is missing or zero, an error message is shown instead of the results.
7. The reset button clears the current result view so the user can perform a new calculation.

## Project Structure

- `index.html` — Contains the calculator form, result area, and error message container
- `style.css` — Defines the visual styling and layout
- `script.js` — Handles form submission, validation, calculations, and result rendering

## Setup

1. Download or clone the project folder.
2. Open the `Smart Tip Calculator` directory in your code editor.
3. Open `index.html` in a web browser.

No additional dependencies or build tools are required.

## Usage

- Enter the bill amount.
- Select or enter the tip percentage.
- Enter the number of people sharing the bill.
- Click **Calculate** to view the results.
- Click **Reset** to clear the current output.

## Calculation Logic

- Tip Amount = Bill Amount × Tip Percentage
- Total Bill = Bill Amount + Tip Amount
- Bill Per Person = Total Bill ÷ Number of People

## Notes

Input fields include minimum values to help guide valid entries, and the application uses client-side JavaScript for instant feedback without page reloads.
