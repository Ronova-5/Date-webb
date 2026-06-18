emailjs.init("LTjFwRPZlChlRxe0P");
const app = document.getElementById("app");

let page = 1;

let yesSize = 1;
let msgIndex = 0;

let answers = {
    day: "",
    time: "",
    activity: "",
    food: ""
};

/* ================= LOAD SAVED DATA ================= */
let saved = JSON.parse(localStorage.getItem("dateAnswers"));

if (saved) {
    answers = saved.answers || answers;
    yesSize = 1; // ✅ FIXED: always start normal size
    msgIndex = saved.msgIndex || 0;
}

/* ================= MESSAGES ================= */
const messages = [
    "Will you go out with me? 💗",
    "No? 🤨",
    "rude.",
    "be serious.",
    "try again.",
    "are u sure?",
    "that's kinda mean.",
    "i spent time making this yk.",
    "r u testing if i programmed this correctly?",
    "🙄",
    "fine. the yes button is bigger now."
];

/* ================= SAVE SYSTEM ================= */
function saveData() {
    localStorage.setItem("dateAnswers", JSON.stringify({
        answers,
        msgIndex,
        yesSize
    }));
}

/* ================= MAIN RENDER ================= */
function render() {

    // ================= PAGE 1 =================
    if (page === 1) {
        app.innerHTML = `
        <div class="page pink">

            <div class="progress">Step 1 of 4</div>

            <h1>${messages[msgIndex]}</h1>

            <div class="buttons">

                <button id="yesBtn" style="transform:scale(${yesSize})">
                    YES 💖
                </button>

                <button id="noBtn">
                    NO 😒
                </button>

            </div>

        </div>
        `;

        const yesBtn = document.getElementById("yesBtn");
        const noBtn = document.getElementById("noBtn");

        yesBtn.onclick = () => {

            msgIndex = 0;

            saveData();
            page = 2;

            setTimeout(() => {
                render();
            }, 0);
        };

        noBtn.onclick = () => {

            if (msgIndex < messages.length - 1) {
                msgIndex++;
            }

            yesSize += 0.15;

            const maxX = window.innerWidth - 120;
            const maxY = window.innerHeight - 120;

            const noX = Math.random() * maxX;
            const noY = Math.random() * maxY;

            noBtn.style.position = "fixed";
            noBtn.style.left = noX + "px";
            noBtn.style.top = noY + "px";

            const mainText = document.querySelector("h1");
            mainText.textContent = messages[msgIndex];

            yesBtn.style.transform = `scale(${yesSize})`;

            saveData();
        };
    }

    // ================= PAGE 2 =================
    if (page === 2) {
        app.innerHTML = `
        <div class="page purple">

            <div class="progress">Step 2 of 4</div>

            <h1>hehe request accepted i knew u would say yes😏</h1>

            <div class="options">

                <h3>Day</h3>

                <button onclick="setSelected('day','Friday',this)">Friday</button>
                <button onclick="setSelected('day','Saturday',this)">Saturday</button>

                <h3>Time</h3>

                <select id="time">
                    ${generateTimes()}
                </select>

                <br><br>

                <button class="next" onclick="goPage3()">Next</button>

            </div>

        </div>
        `;
    }

    // ================= PAGE 3 =================
    if (page === 3) {
        app.innerHTML = `
        <div class="page turquoise">

            <div class="progress">Step 3 of 4</div>

            <h1>What should we do?</h1>

            <div class="options">

                <button onclick="setSelected('activity','🎮 Arcade / Games / Escape Rooms',this)">🎮 Arcade / Games / Escape Rooms</button>
                <button onclick="setSelected('activity','🍽️ Dinner',this)">🍽️ Dinner</button>
                <button onclick="setSelected('activity','🎬 Movie',this)">🎬 Movie</button>
                <button onclick="setSelected('activity','🛋️ Chill',this)">🛋️ Chill</button>
                <button onclick="setSelected('activity','🚶 Go for a walk',this)">🚶 Go for a walk</button>
                <button onclick="setSelected('activity','😎 Surprise me',this)">😎 Surprise me</button>

            </div>

            <button class="next" onclick="page=4; saveData(); render()">Next</button>

        </div>
        `;
    }

    // ================= PAGE 4 =================
    if (page === 4) {
        app.innerHTML = `
        <div class="page peach">

            <div class="progress">Step 4 of 4</div>

            <h1>you like eating together soo pick what we're having</h1>

            <div class="options">

                <button onclick="setSelected('food','🍔 Casual food',this)">🍔 Casual food</button>
                <button onclick="setSelected('food','🍝 Nice dinner',this)">🍝 Nice dinner</button>
                <button onclick="setSelected('food','☕ Coffee/Matcha & dessert',this)">☕ Coffee/Matcha & dessert</button>
                <button onclick="setSelected('food','🥐 Baked goods',this)">🥐 Baked goods</button>
                <button onclick="setSelected('food','🤝 We’ll figure it out',this)">🤝 We'll figure it out together</button>

            </div>

            <button class="next" onclick="showSummary()">Finish 💌</button>

        </div>
        `;
    }

    // ================= PAGE 5 =================
    if (page === 5) {
        app.innerHTML = `
        <div class="page blue">

            <div class="summary-card">

                <h1>Date Summary✨</h1>

                <p>📅 Day: ${answers.day}</p>
                <p>🕒 Time: ${answers.time}</p>
                <p>🎮 Activity: ${answers.activity}</p>
                <p>🍽️ Food: ${answers.food}</p>

            </div>

            <button class="send" onclick="sendToRero()">Send to Rero 💌</button>

        </div>
        `;
    }
}

render();

/* ================= FUNCTIONS ================= */

function setSelected(type, value, el) {

    answers[type] = value;

    const container = el.parentElement;
    const buttons = container.querySelectorAll("button");

    buttons.forEach(b => b.classList.remove("selected"));
    el.classList.add("selected");

    saveData();
}

function goPage3() {
    answers.time = document.getElementById("time").value;
    saveData();
    page = 3;
    render();
}

function showSummary() {
    page = 5;
    saveData();
    render();
}

function generateTimes() {
    let times = "";

    for (let h = 17; h <= 21; h++) {
        times += `<option>${h}:00</option>`;
        times += `<option>${h}:30</option>`;
    }

    return times;
}

function sendToRero() {

    const templateParams = {
        day: answers.day,
        time: answers.time,
        activity: answers.activity,
        food: answers.food
    };

    emailjs.send(
        "service_gp241yj",
        "template_x4olp1e",
        templateParams
    )
    .then(() => {
        alert("Sent to Rero 💌");
        console.log("Email sent successfully");
    })
    .catch((error) => {
        alert("Something went wrong 😭");
        console.log(error);
    });
}