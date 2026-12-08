// JavaScript Console Quiz Game
// Run: open browser console (F12), paste this whole file, press Enter.

// 1. Quiz questions array: each item has a question and an answer
const quizQuestions = [
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which language is used to style web pages?", answer: "css" },
  { question: "Which keyword declares a constant in JavaScript?", answer: "const" },
  { question: "Which method converts a string to lowercase?", answer: "tolowercase" },
  { question: "Which symbol is used for single-line comments in JavaScript?", answer: "//" },
  { question: "What is the capital of India?", answer: "new delhi" }
];

// 2. Function that runs the whole quiz
function runQuiz() {
  // 3. Score starts at zero
  let score = 0;

  // 4. Loop through each question
  for (let i = 0; i < quizQuestions.length; i++) {
    // 5. Ask the question and store the response
    const response = prompt("Q" + (i + 1) + ". " + quizQuestions[i].question);

    // 6. Normalize input (cancel returns null, so fall back to empty string)
    const userAnswer = (response || "").toLowerCase().trim();

    // 7. Check the answer and 8. give immediate feedback
    if (userAnswer === quizQuestions[i].answer) {
      score++;
      alert("Correct!");
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  // 9. Show the final score
  alert("Quiz finished! Your score: " + score + " / " + quizQuestions.length);
  console.log("Final score: " + score + " / " + quizQuestions.length);
}

// 10. Start the quiz
runQuiz();