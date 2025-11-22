let currentLanguage = "";
let currentLesson = null;
let quizData = [];
async function register() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const res = await fetch("backend/register.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  alert(data.status === "success" ? "Registration successful!" : data.message);
}
async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const res = await fetch("backend/login.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();

  if (data.status === "success") {
    document.getElementById("login-section").style.display = "none";
    document.getElementById("language-section").style.display = "block";
  } else {
    alert("Login failed: " + data.message);
  }
}
async function openLessons(language) {
  currentLanguage = language;
  document.getElementById("language-section").style.display = "none";
  document.getElementById("lessons-section").style.display = "block";
  document.getElementById("language-title").innerText =
    language.toUpperCase() + " LESSONS";

  const res = await fetch(`backend/get_lessons.php?language=${language}`);
  const lessons = await res.json();

  const container = document.getElementById("lessons-list");
  container.innerHTML = "";

  lessons.forEach((l) => {
    const div = document.createElement("div");
    div.className = "lesson-card";
    div.innerHTML = `<h3>${l.title}</h3>`;
    div.onclick = () => openLessonDetail(l);
    container.appendChild(div);
  });

  // ✅ Add Final Quiz button at the end of lessons
  const finalQuizDiv = document.createElement("div");
  finalQuizDiv.className = "lesson-card";
  finalQuizDiv.innerHTML = `<h3>🎯 Final Quiz</h3><p>Take the test after finishing all lessons!</p>`;
  finalQuizDiv.onclick = () => openFinalQuiz();
  container.appendChild(finalQuizDiv);
}

// ✅ Open a specific lesson to read
function openLessonDetail(lesson) {
  currentLesson = lesson;
  document.getElementById("lessons-section").style.display = "none";
  document.getElementById("lesson-detail").style.display = "block";
  document.getElementById("lesson-title").innerText = lesson.title;
  document.getElementById("lesson-content").innerText = lesson.content;
  document.getElementById("quiz-section").innerHTML = "";
}

// ✅ Open the final quiz (after all lessons)
async function openFinalQuiz() {
  document.getElementById("lessons-section").style.display = "none";
  document.getElementById("lesson-detail").style.display = "block";
  document.getElementById("lesson-title").innerText = "🎯 Final Quiz";
  document.getElementById("lesson-content").innerText =
    "Answer all questions from this language to test what you've learned!";

  const res = await fetch(`backend/get_quizes.php?language=${currentLanguage}`);
  quizData = await res.json();

  if (!quizData || quizData.length === 0) {
    document.getElementById("quiz-section").innerHTML =
      "<p>No quiz available yet for this language.</p>";
    return;
  }

  let content = "<h3>Final Quiz</h3>";
  quizData.forEach((q, i) => {
    content += `
      <div class="question">
        <p>${i + 1}. ${q.question}</p>
        <label><input type="radio" name="q${i}" value="A"> ${q.option_a}</label><br>
        <label><input type="radio" name="q${i}" value="B"> ${q.option_b}</label><br>
        <label><input type="radio" name="q${i}" value="C"> ${q.option_c}</label><br>
        <label><input type="radio" name="q${i}" value="D"> ${q.option_d}</label><br>
        <input type="hidden" id="ans${i}" value="${q.correct_answer}">
      </div>`;
  });

  content += `<button class="submit-btn" onclick="submitQuiz()">Submit Quiz</button>`;
  document.getElementById("quiz-section").innerHTML = content;
}

// ✅ Submit quiz answers & show score
function submitQuiz() {
  let score = 0;
  let resultHTML = "<h3>Scorecard</h3>";

  quizData.forEach((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    const correct = q.correct_answer;

    if (selected && selected.value === correct) {
      score++;
      resultHTML += `<p>✅ Q${i + 1}: Correct</p>`;
    } else {
      resultHTML += `<p>❌ Q${i + 1}: Wrong (Correct: ${correct})</p>`;
    }
  });

  resultHTML += `<h4>Total Score: ${score}/${quizData.length}</h4>`;
  document.getElementById("quiz-section").innerHTML = resultHTML;
}

// ✅ Back navigation
function backToLanguages() {
  document.getElementById("lessons-section").style.display = "none";
  document.getElementById("language-section").style.display = "block";
}

function backToLessons() {
  document.getElementById("lesson-detail").style.display = "none";
  document.getElementById("lessons-section").style.display = "block";
}

// ✅ Logout
function logout() {
  document.getElementById("language-section").style.display = "none";
  document.getElementById("login-section").style.display = "block";
}
