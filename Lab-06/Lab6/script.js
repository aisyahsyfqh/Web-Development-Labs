// QUESTIONS
// Stores questions, options, and correct answer index
const questions = [
{
question: "What does HTML stand for?",
options: [
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyperlinks Text Mark Language"
],
answer: 0
},
{
question: "Which language is used for styling web pages?",
options: ["HTML", "CSS", "JavaScript"],
answer: 1
},
{
question: "Which language adds interactivity to websites?",
options: ["HTML", "CSS", "JavaScript"],
answer: 2
}
];

// GLOBAL VARIABLES
let currentQuestion = 0; // Track current question index
let score = 0; // User score
let timeLeft = 10; // Time for each question
let timer; // Store setInterval reference


// SHUFFLE QUESTIONS
// Randomize questions order
function shuffleQuestions() {
questions.sort(() => Math.random() - 0.5);
}


// START TIMER
// Countdown timer for each question
function startTimer() {
timeLeft = 10;
document.getElementById("timer").innerText = "Time Left: " + timeLeft + "s";


timer = setInterval(function () {
timeLeft--;
document.getElementById("timer").innerText = "Time Left: " + timeLeft + "s";


// If time runs out, move to next question
if (timeLeft === 0) {
clearInterval(timer);
nextQuestion();
}
}, 1000);
}


// DISPLAY QUESTION
// Show question and answer buttons
function displayQuestion() {
const q = questions[currentQuestion];
document.getElementById("question").innerText = q.question;


const optionsDiv = document.getElementById("options");
optionsDiv.innerHTML = "";


// Create buttons for each option
q.options.forEach((option, index) => {
const btn = document.createElement("button");
btn.innerText = option;
btn.onclick = function () {
checkAnswer(index);
};
optionsDiv.appendChild(btn);
});


document.getElementById("feedback").innerText = "";
startTimer();
}



// CHECK ANSWER 
// Verify selected answer and update score
function checkAnswer(selectedIndex) {
clearInterval(timer);


if (selectedIndex === questions[currentQuestion].answer) {
score++;
document.getElementById("feedback").innerText = "Correct!";
document.getElementById("feedback").style.color = "green";
} else {
document.getElementById("feedback").innerText = "Incorrect!";
document.getElementById("feedback").style.color = "red";
}


document.getElementById("score").innerText = "Score: " + score;
}



// NEXT QUESTION 
// Move to next question or end quiz
function nextQuestion() {
clearInterval(timer);
currentQuestion++;


if (currentQuestion < questions.length) {
displayQuestion();
} else {
document.getElementById("quiz-container").innerHTML =
"<h2>Quiz Finished!</h2><p>Your Score: " + score + "</p>";
}
}


// START QUIZ
// Initialize quiz when page loads
function startQuiz() {
shuffleQuestions();
displayQuestion();
}


startQuiz();