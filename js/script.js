const questions = [
  {
    q: "Which symbol is used for single-line comments in JavaScript?",
    options: ["</>", "//", "/* */", "#"],
    answer: "//"
  },
  {
    q: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "int", "string", "float"],
    answer: "var"
  },
  {
    q: "Which company developed JavaScript?",
    options: ["Google", "Netscape", "Microsoft", "Apple"],
    answer: "Netscape"
  },
  {
    q: "Which method is used to write content in the browser?",
    options: ["console.log()", "document.write()", "alert()", "prompt()"],
    answer: "document.write()"
  },
  {
    q: "Which data type is NOT supported in JavaScript?",
    options: ["Number", "Boolean", "Float", "Undefined"],
    answer: "Float"
  },
  {
    q: "Which operator is used to compare both value and type?",
    options: ["==", "=", "===", "!="],
    answer: "==="
  },
  {
    q: "Which function converts JSON data to JavaScript object?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
    answer: "JSON.parse()"
  },
  {
    q: "Which event occurs when a user clicks on an HTML element?",
    options: ["onmouseover", "onchange", "onclick", "onload"],
    answer: "onclick"
  },
  {
    q: "How do you declare a JavaScript function?",
    options: [
      "function myFunc()",
      "function = myFunc()",
      "create myFunc()",
      "def myFunc()"
    ],
    answer: "function myFunc()"
  },
  {
    q: "Which keyword is used to stop a loop in JavaScript?",
    options: ["exit", "stop", "break", "return"],
    answer: "break"
  }
];

let currentIndex = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const listEl = document.getElementById("questionList");
let userAnswers = new Array(questions.length).fill(null);


function loadQuestion(index) {
  questionEl.innerText = questions[index].q;
  optionsEl.innerHTML = "";

  questions[index].options.forEach(opt => {
    optionsEl.innerHTML += `
      <label>
        <input type="radio" name="option"> ${opt}
      </label>
    `;
  });

  document.querySelectorAll(".q-list button").forEach((btn, i) => {
    btn.classList.toggle("active", i === index);
  });
}

function nextQuestion() {
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    loadQuestion(currentIndex);
  }
}

function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    loadQuestion(currentIndex);
  }
}

function createQuestionButtons() {
  questions.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.innerText = i + 1;
    btn.onclick = () => {
      currentIndex = i;
      loadQuestion(currentIndex);
    };
    listEl.appendChild(btn);
  });
}
const timer = document.querySelector('.timer');
    let count = 0;
    let min = 0;
    let intervalId = setInterval(() => {
        let prefix = '';
        ++count;

        let minText = '';
        if (min < 10) {
            minText = `0${min}:`
        } else {
            minText = min;
        }

        if (count < 10) {
            if(min < 10){
                prefix = `0${min}:0`;
            }else{
                prefix = `${min}:0`;
            }
            prefix += count;
        } else {
            prefix = minText + count;
        }
        timer.textContent = prefix;
        if (count == 60) {
            count = 0;
            min++;
        }
    }, 1000)
    

createQuestionButtons();
loadQuestion(currentIndex);

function loadQuestion(index) {
  questionEl.innerText = questions[index].q;
  optionsEl.innerHTML = "";

  questions[index].options.forEach(opt => {
    const checked = userAnswers[index] === opt ? "checked" : "";
    optionsEl.innerHTML += `
      <label>
        <input type="radio" name="option" value="${opt}" ${checked}
          onchange="saveAnswer('${opt}')">
        ${opt}
      </label>
    `;
  });

  document.querySelectorAll(".q-list button").forEach((btn, i) => {
    btn.classList.toggle("active", i === index);
  });
}

function saveAnswer(answer) {
  userAnswers[currentIndex] = answer;
}

function submitQuiz() {
  let score = 0;

  questions.forEach((q, i) => {
    if (userAnswers[i] === q.answer) {
      score++;
    }
  });

  alert(
    `Quiz Completed 🎉\n\n` +
    `Correct Answers: ${score}\n` +
    `Total Questions: ${questions.length}\n\n` +
    `Your Score: ${score}/${questions.length}`
  );
}
document.querySelector(".center").innerHTML = `
  <h2>Result</h2>
  <p>You scored <strong>${score}</strong> out of <strong>${questions.length}</strong></p>
`;


