// DOM Elements
const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const startButton = document.querySelector("#start-btn");
const questionText = document.querySelector("#question-text");
const answerContainer = document.querySelector("#answers-container");
const currentQuestionSpan = document.querySelector("#current-question");
const totalQuestionSpan = document.querySelector("#total-questions");
const scoreSpan = document.querySelector("#score");
const finalScoreSpan = document.querySelector("#final-score");
const maxScoreSpan = document.querySelector("#max-score");
const resultMessage = document.querySelector("#result-message");
const restartButton = document.querySelector("#restart-btn");
const progressBar = document.querySelector("#progress");

// i want to call an api for a response to get multiple choice questions

let questionsArray = [];
const getQuizQuestions = async () => {
  const response = await fetch(
    "https://opentdb.com/api.php?amount=10&type=multiple",
  );
  const jsonResponse = await response.json();
  questionsArray.push(jsonResponse);
  //   console.log(questionsArray);
};

//category
startButton.addEventListener("click", async (e) => {
  await getQuizQuestions();
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  console.log(questionsArray[0].results[0].question);
  //   questionText.textContext =
  let question = questionsArray[0].results[0].question;
  console.log(questionText.textContent);
  questionText.textContent = question;
});
