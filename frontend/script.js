const API_URL = "http://localhost:8080/api/polls";

async function loadPolls() {
    const response = await fetch(API_URL);
    const polls = await response.json();

    const container = document.getElementById("pollsContainer");
    container.innerHTML = "";

    if (polls.length === 0) {
        container.innerHTML = '<p class="empty">Пока нет созданных опросов.</p>';
        return;
    }

    polls.forEach((poll) => {
        const pollElement = document.createElement("div");
        pollElement.className = "poll";

        let optionsHtml = "";

        poll.options.forEach((option, index) => {
            optionsHtml += `
                <div class="option">
                    <div>
                        <strong>${option.text}</strong>
                        <div class="votes">Голосов: ${option.votes}</div>
                    </div>
                    <button onclick="vote(${poll.id}, ${index})">Голосовать</button>
                </div>
            `;
        });

        pollElement.innerHTML = `
            <h3>${poll.title}</h3>
            ${optionsHtml}
        `;

        container.appendChild(pollElement);
    });
}

async function createPoll() {
    const titleInput = document.getElementById("pollTitle");
    const optionInputs = document.querySelectorAll(".optionInput");

    const title = titleInput.value.trim();
    const options = Array.from(optionInputs)
        .map((input) => input.value.trim())
        .filter((value) => value.length > 0);

    if (!title || options.length < 2) {
        alert("Введите название опроса и минимум два варианта ответа.");
        return;
    }

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            options
        })
    });

    titleInput.value = "";
    optionInputs.forEach((input) => {
        input.value = "";
    });

    loadPolls();
}

async function vote(pollId, optionIndex) {
    await fetch(`${API_URL}/${pollId}/vote/${optionIndex}`, {
        method: "POST"
    });

    loadPolls();
}

loadPolls();
