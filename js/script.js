// 1. FITUR GREETING & CUSTOM NAME (Challenge 2)
const nameInput = document.getElementById('user-name-input');
nameInput.value = localStorage.getItem('userName') || '';

function updateGreeting() {
    const now = new Date();
    
    // Jam
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    if(document.getElementById('time')) {
        document.getElementById('time').innerText = `${hours}:${minutes}:${seconds}`;
    }

    // Tanggal
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    if(document.getElementById('date')) {
        document.getElementById('date').innerText = now.toLocaleDateString('id-ID', options);
    }

    // Sapaan dengan Nama Kustom
    let greetingWord = "";
    const hourNum = now.getHours();
    if (hourNum < 12) greetingWord = "Pagi";
    else if (hourNum < 15) greetingWord = "Siang";
    else if (hourNum < 18) greetingWord = "Sore";
    else greetingWord = "Malam";

    const userName = nameInput.value || "Teman";
    document.getElementById('say-hello').innerText = `Selamat ${greetingWord}, ${userName}!`;
}

nameInput.addEventListener('input', () => {
    localStorage.setItem('userName', nameInput.value);
    updateGreeting();
});

setInterval(updateGreeting, 1000);
updateGreeting();

// 2. FITUR FOCUS TIMER & CUSTOM TIME (Challenge 3)
let timerInterval;
let timeLeft = 25 * 60; 

const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');
const customMinutesInput = document.getElementById('custom-minutes');

function updateTimerDisplay() {
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    timerDisplay.innerText = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

customMinutesInput.addEventListener('change', () => {
    if (customMinutesInput.value > 0) {
        timeLeft = customMinutesInput.value * 60;
        updateTimerDisplay();
    }
});

startBtn.addEventListener('click', () => {
    if (!timerInterval) {
        timerInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimerDisplay();
            } else {
                clearInterval(timerInterval);
                timerInterval = null;
                alert("Waktu fokus selesai!");
            }
        }, 1000);
    }
});

stopBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = (customMinutesInput.value > 0 ? customMinutesInput.value : 25) * 60;
    updateTimerDisplay();
});

// 3. FITUR TO-DO LIST
const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo-btn');
const todoList = document.getElementById('todo-list');
let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];

function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span style="${task.completed ? 'text-decoration: line-through;' : ''}" onclick="toggleTask(${index})">${task.text}</span>
            <button onclick="deleteTask(${index})">Hapus</button>
        `;
        todoList.appendChild(li);
    });
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}

addTodoBtn.addEventListener('click', () => {
    if (todoInput.value.trim() !== "") {
        tasks.push({ text: todoInput.value.trim(), completed: false });
        todoInput.value = '';
        renderTasks();
    }
});

window.toggleTask = (index) => {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
};

window.deleteTask = (index) => {
    tasks.splice(index, 1);
    renderTasks();
};
renderTasks();


// 4. FITUR QUICK LINKS
const linkNameInput = document.getElementById('link-name');
const linkUrlInput = document.getElementById('link-url');
const addLinkBtn = document.getElementById('add-link-btn');
const linksContainer = document.getElementById('links-container');
let quickLinks = JSON.parse(localStorage.getItem('myLinks')) || [];

function renderLinks() {
    linksContainer.innerHTML = '';
    quickLinks.forEach((link, index) => {
        const div = document.createElement('div');
        div.style.margin = "5px";
        div.innerHTML = `
            <a href="${link.url}" target="_blank"><button>${link.name}</button></a>
            <button onclick="deleteLink(${index})" style="color:red">x</button>
        `;
        linksContainer.appendChild(div);
    });
    localStorage.setItem('myLinks', JSON.stringify(quickLinks));
}

addLinkBtn.addEventListener('click', () => {
    let url = linkUrlInput.value.trim();
    if (linkNameInput.value && url) {
        if (!url.startsWith('http')) url = 'https://' + url;
        quickLinks.push({ name: linkNameInput.value, url: url });
        linkNameInput.value = ''; linkUrlInput.value = '';
        renderLinks();
    }
});

window.deleteLink = (index) => {
    quickLinks.splice(index, 1);
    renderLinks();
};
renderLinks();

// 5. LIGHT/DARK MODE (Challenge 1)
const themeToggle = document.getElementById('theme-toggle');

function updateThemeIcon() {
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.innerText = '🌙'; // Ikon bulan saat mode gelap aktif
    } else {
        themeToggle.innerText = '☀️'; // Ikon matahari saat mode terang aktif
    }
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    updateThemeIcon(); // Panggil fungsi untuk ganti ikon
});

// Cek tema dan ikon saat halaman pertama kali dimuat
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
}

updateThemeIcon();