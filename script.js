document.addEventListener("DOMContentLoaded", function () {
    const container = document.querySelector(".container");
    let studentName = "";
    let grade = "";
    let score = 0;
    let trialCount = 0;
    const maxTrials = 10;
    let questionNumber = 0;
    let timer;
    let timeLeft = 120; 

    function showWelcomeScreen() {
        container.innerHTML = `
            <h2>Math Fun Zone 🤗</h2>
            <label for="studentName">Enter Your Name:</label>
            <input type="text" id="studentName" placeholder="Your name">
            <label for="gradeSelect">Select Your Grade:</label>
            <select id="gradeSelect">
                <option value="">--Select Grade--</option>
                <option value="1">Grade 1</option>
                <option value="2">Grade 2</option>
                <option value="3">Grade 3</option>
                <option value="4">Grade 4</option>
                <option value="5">Grade 5</option>
            </select>
            <button id="welcomeButton">Start</button>
        `;
        document.getElementById("welcomeButton").addEventListener("click", showBeginScreen);
    }

    function showBeginScreen() {
        studentName = document.getElementById("studentName").value.trim();
        grade = document.getElementById("gradeSelect").value;

        if (!studentName || !grade) {
            alert("Please enter your name and select a grade.");
            return;
        }

        container.innerHTML = `
            <h2>Welcome, ${studentName}! 🎉</h2>
            <button id="beginGame">Begin</button>
        `;
        document.getElementById("beginGame").addEventListener("click", startGame);
    }

    function startGame() {
        container.innerHTML = `
            <h2>Math Fun Zone 🤗</h2>
            <p id="timer" style="font-size: 18px; font-weight: bold; color: red;">Time Left: 10:00</p>
            <p id="questionNumber" style="font-size: 18px; font-weight: bold;">Question: 1</p>
            <p id="question" style="font-size: 24px; font-weight: bold;"></p>
            <input type="number" id="answer" placeholder="Enter your answer">
            <button id="submitAnswer">Submit</button>
            <p id="feedback"></p>
            <p id="scoreDisplay">Score: 0/${maxTrials}</p>
        `;
        document.getElementById("submitAnswer").addEventListener("click", checkAnswer);
        
        startTimer();
        generateQuestion();
    }

    function startTimer() {
        timer = setInterval(function () {
            let minutes = Math.floor(timeLeft / 60);
            let seconds = timeLeft % 60;
            document.getElementById("timer").innerText = `Time Left: ${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
            if (timeLeft <= 0) {
                clearInterval(timer);
                endGame();
            }
            timeLeft--;
        }, 1000);
    }

    function generateQuestion() {
        if (trialCount >= maxTrials) {
            endGame();
            return;
        }
        let num1, num2, operator, answer;
        const operations = getOperationsForGrade(grade);
        operator = operations[Math.floor(Math.random() * operations.length)];
        [num1, num2] = getNumbersForGrade(grade, operator);
        answer = calculateAnswer(num1, num2, operator);
        
        questionNumber = trialCount + 1;
        document.getElementById("questionNumber").innerText = `Question: ${questionNumber}`;
        document.getElementById("question").innerText = `${num1} ${operator} ${num2} = ?`;
        document.getElementById("answer").dataset.correctAnswer = answer;
    }

    function checkAnswer() {
        const answerInput = document.getElementById("answer");
        const feedback = document.getElementById("feedback");
        const userAnswer = parseInt(answerInput.value.trim(), 10);
        const correctAnswer = parseInt(answerInput.dataset.correctAnswer, 10);

        if (!isNaN(userAnswer) && userAnswer === correctAnswer) {
            score++;
            feedback.innerText = "Correct! ✅";
            feedback.style.color = "green";
            trialCount++;
            document.getElementById("scoreDisplay").innerText = `Score: ${score}/${maxTrials}`;
            generateQuestion();
        } else {
            feedback.innerText = `Wrong ❌ The correct answer was ${correctAnswer}.`;
            feedback.style.color = "red";
            trialCount++;
            document.getElementById("scoreDisplay").innerText = `Score: ${score}/${maxTrials}`;
            setTimeout(() => {
                feedback.innerText = "";
                generateQuestion();
            }, 1500);
        }
        answerInput.value = "";
    }

    function endGame() {
        clearInterval(timer);
        container.innerHTML = `<h2>Game Over!</h2>
            <p>${studentName}, your final score is ${score}/${maxTrials}</p>`;
    }

    function getOperationsForGrade(grade) {
        switch (grade) {
            case "1": return ["+", "-"];
            case "2": return ["+", "-", "*"];
            case "3": return ["+", "-", "*"];
            case "4": return ["+", "-", "*", "/"];
            case "5": return ["+", "-", "*", "/"];
            default: return [];
        }
    }

    function getNumbersForGrade(grade, operator) {
        let num1, num2;
        do {
            switch (grade) {
                case "1":
                    num1 = randomInt(1, 9);
                    num2 = randomInt(1, 9);
                    break;
                case "2":
                    num1 = randomInt(10, 99);
                    num2 = operator === "*" ? randomInt(1, 9) : randomInt(10, 99);
                    break;
                case "3":
                    num1 = randomInt(10, 999);
                    num2 = operator === "*" ? randomInt(10, 99) : randomInt(10, 999);
                    break;
                case "4":
                case "5":
                    num1 = randomInt(10, 999);
                    num2 = randomInt(10, 99);
                    break;
            }
        } while ((operator === "-" && num1 < num2) || (operator === "/" && num1 % num2 !== 0));
        return [num1, num2];
    }

    function calculateAnswer(num1, num2, operator) {
        switch (operator) {
            case "+": return num1 + num2;
            case "-": return num1 - num2;
            case "*": return num1 * num2;
            case "/": return num1 / num2;
            default: return 0;
        }
    }

    function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    showWelcomeScreen();
});
