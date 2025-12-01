// --------------------------------------
// Web Dev I - Lab Assignment 4
// Prompt Quizzer – A Quiz Game
// --------------------------------------

// 1. Array of quiz questions
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "Who is the father of computer?",
        answer: "charles babbage"
    },
    {
        question: "What is the largest ocean on Earth?",
        answer: "pacific ocean"
    },
    {
        question: "What is H2O commonly known as?",
        answer: "water"
    }
];

// 2. Function to run the quiz
function runQuiz() {
    let score = 0;  // Score counter

    // Loop through each question
    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        // If user presses cancel
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        // Normalize input
        userAnswer = userAnswer.toLowerCase().trim();

        // Check answer
        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct answer! ");
        } else {
            alert(
                "Wrong answer! ❌\nCorrect answer: " + 
                quizQuestions[i].answer
            );
        }
    }

    // Final score
    alert(
        "Quiz Completed!\nYour Final Score: " + 
        score + " / " + quizQuestions.length
    );
}

// 3. Start the quiz
runQuiz();
