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

let validQuestionsArray = [];

const getQuizQuestions = async () => {
  const response = await fetch(
    "https://opentdb.com/api.php?amount=10&type=multiple",
  );
  const jsonResponse = await response.json();
  //   questionsArray.push(jsonResponse.results);
  const questions = jsonResponse.results;
  validQuestionsArray = questions.map((item) => {
    const options = [...item.incorrect_answers, item.correct_answer];
    const correct_answer = item.correct_answer;
    const correctOptions = [];
    options.forEach((option) => {
      correctOptions.push(decodeHTML(option));
    });
    console.log(correctOptions);
    correctOptions.sort(() => Math.random() - 0.5);

    return {
      question: decodeHTML(item.question),
      options: correctOptions,
      correct_answer,
    };
  });
  totalQuestionSpan.textContent = validQuestionsArray.length;
  console.log(validQuestionsArray);
  //   console.log(questionsArray);
};

function decodeHTML(html) {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = html;
  return textarea.value;
}

let currentQuestion = 0;

// function showQuestion() {
//   if (currentQuestion < validQuestionsArray.length) {
//     const current = validQuestionsArray[currentQuestion];
//     questionText.textContent = current.question;

//     answerContainer.innerHTML = "";

//     current.options.forEach((option) => {
//       let buttons = [];
//       const button = document.createElement("button");

//       button.textContent = option;
//       button.classList.add("answer-btn");
//       button.style.display = "block";
//       button.style.width = "100%";
//       button.style.marginBottom = "20px";

//       buttons.push(button);
//       console.log(button);

//       button.addEventListener("click", (e) => {
//         // e.target.textContent === current.correct_answer
//         //   ? e.target.classList.add("correct")
//         //   : e.target.classList.add("incorrect");
//         property =
//           e.target.textContent === current.correct_answer
//             ? "correct"
//             : "incorrect";
//         console.log(property);

//         setTimeout(() => {
//           e.target.classList.add(property);
//           if (property === "incorrect") {
//             buttons.forEach((button) => {
//               if (button.textContent === current.correct_answer) {
//                 button.classList.add("correct");
//               }
//             });
//           }
//           buttons = [];
//         }, 3000);
//         // console.log(e.target.textContent === current.correct_answer);
//         currentQuestion++;
//         showQuestion();
//       });

//       answerContainer.appendChild(button);
//     });
//   } else {
//     quizScreen.classList.remove("active");
//     resultScreen.classList.add("active");
//   }
// }

function showQuestion() {
  currentQuestionSpan.textContent = currentQuestion + 1;
  if (currentQuestion < validQuestionsArray.length) {
    const current = validQuestionsArray[currentQuestion];

    questionText.textContent = current.question;
    answerContainer.innerHTML = "";

    const buttons = [];

    current.options.forEach((option) => {
      const button = document.createElement("button");

      button.textContent = option;
      button.classList.add("answer-btn");
      button.style.display = "block";
      button.style.width = "100%";
      button.style.marginBottom = "20px";

      buttons.push(button);

      button.addEventListener("click", (e) => {
        buttons.forEach((button) => {
          button.disabled = true;
        });
        const property =
          e.target.textContent === current.correct_answer
            ? "correct"
            : "incorrect";

        e.target.classList.add(property);

        if (property === "incorrect") {
          buttons.forEach((button) => {
            if (button.textContent === current.correct_answer) {
              button.classList.add("correct");
            }
          });
        } else {
          scoreSpan.textContent = Number(scoreSpan.textContent) + 1;
        }

        setTimeout(() => {
          currentQuestion++;
          showQuestion();
        }, 1000);
      });

      answerContainer.appendChild(button);
    });
  } else {
    quizScreen.classList.remove("active");
    finalScoreSpan.textContent = scoreSpan.textContent;
    const finalMessage = getResultMessage(finalScoreSpan.textContent);
    resultMessage.textContent = finalMessage;
    resultScreen.classList.add("active");
  }
}

function getResultMessage(score) {
  let scorePercent = (Number(score) / validQuestionsArray.length) * 100;
  console.log(scorePercent);
  return scorePercent < 25
    ? "Better luck next time! Keep practicing."
    : scorePercent < 50
      ? "Not bad! A little more practice will help."
      : scorePercent < 75
        ? "ood job! You are getting the hang of it."
        : "Excellent! You really know your stuff!";
}

// -------Start Quiz-------

startButton.addEventListener("click", async () => {
  await getQuizQuestions();
  currentQuestion = 0;
  showQuestion();
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
});

// creating elements for answersContainer div

// Restart Quiz
restartButton.addEventListener("click", restartQuiz);

async function restartQuiz() {
  console.log("quiz restarted");
  scoreSpan.textContent = 0;
  validQuestionsArray = [];
  await getQuizQuestions();
  currentQuestion = 0;
  showQuestion();
  console.log(validQuestionsArray);
  resultScreen.classList.remove("active");
  finalScoreSpan.textContent = 0;
  quizScreen.classList.add("active");
}
