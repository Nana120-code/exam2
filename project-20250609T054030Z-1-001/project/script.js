
(() => {
  const quizQuestions = [
    {
      question: "오산대학교 디지털콘텐츠디자인과에서는 어떤 걸 배울까요?",
      answers: ["영화 만드는 법", "게임 그래픽", "디자인웹 UI/UX", "디자인위의 모든 것"],
      correct: "디자인위의 모든 것",
    },
    {
      question: "디지털콘텐츠디자인과는 어떤 학생에게 잘 맞을까요?",
      answers: ["창의력이 넘치고 상상하는 걸 좋아하는 학생", "기술을 배우고 싶어 하는 학생", "다양한 프로젝트에 참여해보고 싶은", "학생 위의 모든 것"],
      correct: "학생 위의 모든 것",
    },
    {
      question: "디지털콘텐츠디자인과에서 배운 걸 어디에 쓸 수 있을까요?",
      answers: [
        "게임 회사 (게임 기획, 그래픽 디자인, 캐릭터 제작 등)",
        "광고 회사 (브랜딩, 마케팅 영상, 디지털 광고 제작 등)",
        "IT 스타트업 (앱 디자인 UI/UX 기획 웹 서비스 디자인 등)",
        "다양한 분야 모두 (영상, 게임, 광고, 웹 등 디지털 콘텐츠 관련 모든 산업)",
      ],
      correct: "다양한 분야 모두 (영상, 게임, 광고, 웹 등 디지털 콘텐츠 관련 모든 산업)",
    },
    {
      question: "디지털콘텐츠디자인과 수업은 어떻게 진행될까요?",
      answers: ["이론만 배우는 수업", "실습과 프로젝트 중심의 수업", "그냥 앉아서 듣기만 하는 수업", "모두 다 정답"],
      correct: "실습과 프로젝트 중심의 수업",
    },
    {
      question: "오산대학교 디지털콘텐츠디자인과는 어떤 곳일까요?",
      answers: ["감각과 상상을 깨우는 곳", "나의 창의력을 펼치는 곳", "다양한 경험으로 나를 성장시키는 곳", "위의 모든 것"],
      correct: "위의 모든 것",
    },
  ];

  let currentQuestionIndex = 0;
  let score = 0;

  const questionNumberEl = document.getElementById("question-number");
  const questionTextEl = document.getElementById("question-text");
  const answersContainer = document.querySelector("#quizgame .answers");
  const resultEl = document.getElementById("result");

  function loadQuestion() {
    const current = quizQuestions[currentQuestionIndex];
    questionNumberEl.textContent = `Question ${currentQuestionIndex + 1}:`;
    questionTextEl.textContent = current.question;
    answersContainer.innerHTML = "";
    resultEl.textContent = "";

    current.answers.forEach((answer) => {
      const btn = document.createElement("button");
      btn.classList.add("answer-btn");
      btn.setAttribute("data-answer", answer);
      btn.textContent = answer;
      btn.addEventListener("click", onAnswerSelected);
      answersContainer.appendChild(btn);
    });
  }

  function onAnswerSelected(e) {
    const selectedAnswer = e.currentTarget.getAttribute("data-answer");
    const correctAnswer = quizQuestions[currentQuestionIndex].correct;

    if (selectedAnswer === correctAnswer) {
      score++;
      resultEl.textContent = "정답입니다! 🎉";
      resultEl.style.color = "#28a745";
    } else {
      resultEl.textContent = `앗! 정답은 "${correctAnswer}".`;
      resultEl.style.color = "#dc3545";
    }

    [...answersContainer.children].forEach((btn) => {
      btn.disabled = true;
      btn.style.backgroundColor =
        btn.getAttribute("data-answer") === correctAnswer ? "#28a745" : "#dc3545";
      btn.style.color = "#fff";
    });

    setTimeout(() => {
      currentQuestionIndex++;
      if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
      } else {
        showFinalScore();
      }
    }, 1800);
  }

  function showFinalScore() {
    questionNumberEl.textContent = "Quiz Completed!";
    questionTextEl.textContent = `Your Score: ${score} / ${quizQuestions.length}`;
    answersContainer.innerHTML = "";
    resultEl.textContent =
      "없는 감각을 디자인하다 오산대학교 디지털콘텐츠디자인과에서 시작된다";

    const restartBtn = document.createElement("button");
    restartBtn.textContent = "다시 시작";
    restartBtn.classList.add("answer-btn");
    restartBtn.style.marginTop = "1.3rem";
    restartBtn.addEventListener("click", () => {
      score = 0;
      currentQuestionIndex = 0;
      loadQuestion();
      resultEl.textContent = "";
    });
    answersContainer.appendChild(restartBtn);
  }

  loadQuestion();
})();
