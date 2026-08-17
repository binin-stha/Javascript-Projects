# Quiz Game

## Overview

This Quiz Game is a browser-based multiple-choice trivia application built with HTML, CSS, and JavaScript. It dynamically loads quiz questions from an external API, presents one question at a time, tracks the user’s score, and displays a final result message based on performance.

## Features

- Fetches fresh multiple-choice trivia questions from an external API
- Presents one question at a time with shuffled answer options
- Tracks the current question number and score in real time
- Highlights correct and incorrect answers after each selection
- Shows a final results screen with a performance-based message
- Includes a restart option to play again with a new set of questions

## API Used

This project retrieves quiz questions from the Open Trivia Database API:

- Endpoint: `https://opentdb.com/api.php?amount=10&type=multiple`

The API returns 10 multiple-choice trivia questions per game session. Each response includes one correct answer and several incorrect answers, which are decoded and shuffled before being displayed in the quiz.

## How It Works

1. The user clicks **Start Quiz** to begin the game.
2. The application sends a request to the Open Trivia Database API and stores the returned questions locally.
3. Each question is displayed with a set of randomized answer buttons.
4. When the user selects an answer, the application marks the choice as correct or incorrect.
5. If the answer is correct, the score increases by one.
6. The app automatically advances to the next question after a short delay.
7. After all 10 questions are completed, the result screen appears with the final score and a custom feedback message.
8. The user can restart the quiz to load a fresh set of questions and play again.

## Project Structure

- `index.html` — Defines the quiz layout and screen containers
- `style.css` — Handles the visual design and responsive styling
- `script.js` — Manages API requests, quiz logic, scoring, and screen transitions

## Setup

1. Clone or download the project folder.
2. Open the `Quiz Game` directory in your code editor.
3. Open `index.html` in a browser.

No additional build tools or dependencies are required.

## Usage

- Click **Start Quiz** to load questions and begin.
- Select one answer per question.
- Review your score on the final results screen.
- Click **Restart Quiz** to play again.

## Notes

Because the quiz questions are fetched from a live API, each run may generate a different set of trivia questions.
