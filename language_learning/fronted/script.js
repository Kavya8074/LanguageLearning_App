async function register() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const res = await fetch("backend/register.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    document.getElementById("login-msg").innerText =
        data.status === "success" ? "Registration successful!" : data.message;
}

async function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const res = await fetch("backend/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (data.status === "success") {
        document.getElementById("login-section").style.display = "none";
        document.getElementById("language-section").style.display = "block";
    } else {
        document.getElementById("login-msg").innerText = data.message;
    }
}

async function openSubject(language) {
    document.getElementById("language-section").style.display = "none";
    document.getElementById("subject-section").style.display = "block";
    document.getElementById("subject-title").innerText = language.toUpperCase();

    const res = await fetch(`backend/get_lessons.php?language=${language}`);
    const lessons = await res.json();

    let content = "<h3>Lessons</h3>";
    lessons.forEach(l => {
        content += `<div><h4>${l.title}</h4><p>${l.content}</p></div>`;
    });

    content += `<button onclick="loadQuiz('${language}')">Take Quiz</button>`;
    document.getElementById("content").innerHTML = content;
}

async function loadQuiz(language) {
    const res = await fetch(`backend/get_quiz.php?language=${language}`);
    const quiz = await res.json();

    let content = "<h3>Quiz</h3>";
    quiz.forEach((q, i) => {
        content += `
        <div>
            <p>${i + 1}. ${q.question}</p>
            <label><input type="radio" name="q${i}" value="A"> ${q.option_a}</label><br>
            <label><input type="radio" name="q${i}" value="B"> ${q.option_b}</label><br>
            <label><input type="radio" name="q${i}" value="C"> ${q.option_c}</label><br>
            <label><input type="radio" name="q${i}" value="D"> ${q.option_d}</label><br>
        </div>`;
    });
    content += `<button onclick="submitQuiz('${language}')">Submit Quiz</button>`;
    document.getElementById("content").innerHTML = content;
}

function backToLanguages() {
    document.getElementById("subject-section").style.display = "none";
    document.getElementById("language-section").style.display = "block";
}

function logout() {
    document.getElementById("language-section").style.display = "none";
    document.getElementById("login-section").style.display = "block";
}
