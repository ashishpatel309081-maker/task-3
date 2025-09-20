const questions = [
  { q: "The sky is blue.", a: true },
  { q: "2 + 2 = 5.", a: false }
];
let current = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("question").innerText = questions[current].q;
}

function answer(ans) {
  if (ans === questions[current].a) score++;
  current++;
  if (current < questions.length) loadQuestion();
  else document.getElementById("quiz-container").innerHTML = `Score: ${score}`;
}

loadQuestion();



