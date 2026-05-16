const API_URL = "http://localhost:8080/api/polls";

let polls = [];

const pollTitleInput = document.getElementById("pollTitle");
const questionsBox = document.getElementById("questionsBox");
const pollsList = document.getElementById("pollsList");
const addQuestionButton = document.getElementById("addQuestionButton");
const createPollButton = document.getElementById("createPollButton");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeModalButton = document.getElementById("closeModalButton");
const toast = document.getElementById("toast");

addQuestionButton.addEventListener("click", addQuestion);
createPollButton.addEventListener("click", createPoll);
closeModalButton.addEventListener("click", closeModal);

function addQuestion() {
    const questionNumber = document.querySelectorAll(".question-card").length + 1;

    const questionCard = document.createElement("div");
    questionCard.className = "question-card";

    questionCard.innerHTML = `
        <h3>Вопрос ${questionNumber}</h3>

        <label>
            Текст вопроса
            <input class="question-input" type="text" placeholder="Например: Какой цвет вам нравится?">
        </label>

        <div class="options-box">
            <div class="option-row">
                <span class="option-marker"></span>
                <input class="option-input" type="text" placeholder="Вариант 1">
            </div>

            <div class="option-row">
                <span class="option-marker"></span>
                <input class="option-input" type="text" placeholder="Вариант 2">
            </div>
        </div>

        <div class="question-actions">
            <button class="light-button add-option-button" type="button">Добавить вариант ответа</button>
        </div>
    `;

    questionCard.querySelector(".add-option-button")
        .addEventListener("click", () => addOption(questionCard));

    questionsBox.appendChild(questionCard);
    questionCard.querySelector(".question-input").focus();
}

function addOption(questionCard) {
    const optionsBox = questionCard.querySelector(".options-box");
    const optionNumber = questionCard.querySelectorAll(".option-input").length + 1;

    const optionRow = document.createElement("div");
    optionRow.className = "option-row";

    optionRow.innerHTML = `
        <span class="option-marker"></span>
        <input class="option-input" type="text" placeholder="Вариант ${optionNumber}">
    `;

    optionsBox.appendChild(optionRow);
    optionRow.querySelector("input").focus();
}

async function createPoll() {
    const title = pollTitleInput.value.trim();

    const questions = Array.from(document.querySelectorAll(".question-card"))
        .map((questionCard) => {
            const text = questionCard.querySelector(".question-input").value.trim();
            const options = Array.from(questionCard.querySelectorAll(".option-input"))
                .map((input) => input.value.trim())
                .filter((value) => value.length > 0);

            return {
                text,
                options
            };
        })
        .filter((question) => question.text && question.options.length >= 2);

    if (!title || questions.length === 0) {
        showToast("Введите название опроса и добавьте хотя бы один вопрос с двумя вариантами ответа.", true);
        return;
    }

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            questions
        })
    });

    pollTitleInput.value = "";
    questionsBox.innerHTML = "";
    addQuestion();
    await loadPolls();
    showToast("Опрос успешно создан.");
}

async function loadPolls() {
    const response = await fetch(API_URL);
    polls = await response.json();
    renderPollsList();
}

function renderPollsList() {
    pollsList.innerHTML = "";

    if (polls.length === 0) {
        pollsList.innerHTML = '<p class="empty">Пока нет созданных опросов.</p>';
        return;
    }

    polls.forEach((poll) => {
        const pollItem = document.createElement("div");
        pollItem.className = "poll-item";

        pollItem.innerHTML = `
            <h3>${poll.title}</h3>
            <p>Количество вопросов: ${poll.questions.length}</p>
            <div class="poll-actions">
                <button class="pass-button" type="button">Пройти</button>
                <button class="secondary-button stats-button" type="button">Статистика</button>
            </div>
        `;

        pollItem.querySelector(".pass-button").addEventListener("click", () => openPassModal(poll));
        pollItem.querySelector(".stats-button").addEventListener("click", () => openStatsModal(poll));

        pollsList.appendChild(pollItem);
    });
}

function openPassModal(poll) {
    modalBody.innerHTML = "";

    const title = document.createElement("h2");
    title.textContent = `Прохождение: ${poll.title}`;
    modalBody.appendChild(title);

    poll.questions.forEach((question, questionIndex) => {
        const questionBlock = document.createElement("div");
        questionBlock.className = "modal-question";

        const questionTitle = document.createElement("h3");
        questionTitle.textContent = question.text;
        questionBlock.appendChild(questionTitle);

        question.options.forEach((option, optionIndex) => {
            const label = document.createElement("label");
            label.className = "answer-option";

            label.innerHTML = `
                <input type="radio" name="question-${questionIndex}" value="${optionIndex}">
                ${option.text}
            `;

            questionBlock.appendChild(label);
        });

        modalBody.appendChild(questionBlock);
    });

    const saveButton = document.createElement("button");
    saveButton.type = "button";
    saveButton.textContent = "Сохранить ответы";
    saveButton.addEventListener("click", () => submitAnswers(poll));

    modalBody.appendChild(saveButton);
    openModal();
}

async function submitAnswers(poll) {
    const answers = [];

    for (let i = 0; i < poll.questions.length; i++) {
        const checked = document.querySelector(`input[name="question-${i}"]:checked`);

        if (!checked) {
            showToast("Ответьте на все вопросы перед сохранением.", true);
            return;
        }

        answers.push(Number(checked.value));
    }

    await fetch(`${API_URL}/${poll.id}/submit`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            answers
        })
    });

    await loadPolls();
    closeModal();
    showToast("Опрос успешно пройден.");
}

function openStatsModal(poll) {
    modalBody.innerHTML = "";

    const title = document.createElement("h2");
    title.textContent = `Статистика: ${poll.title}`;
    modalBody.appendChild(title);

    poll.questions.forEach((question) => {
        const questionBlock = document.createElement("div");
        questionBlock.className = "modal-question";

        const questionTitle = document.createElement("h3");
        questionTitle.textContent = question.text;
        questionBlock.appendChild(questionTitle);

        question.options.forEach((option) => {
            const statRow = document.createElement("div");
            statRow.className = "stat-row";
            statRow.textContent = `${option.text}: ${option.votes} голосов`;
            questionBlock.appendChild(statRow);
        });

        modalBody.appendChild(questionBlock);
    });

    openModal();
}

function showToast(message, isError = false) {
    toast.textContent = message;
    toast.className = isError ? "toast error" : "toast";

    setTimeout(() => {
        toast.classList.add("hidden");
    }, 2600);
}

function openModal() {
    modal.classList.remove("hidden");
}

function closeModal() {
    modal.classList.add("hidden");
}

addQuestion();
loadPolls();
