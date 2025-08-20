let tasks = [];

const addTask = () => {
    const taskInput = document.getElementById('taskInput');
    const text = taskInput.value.trim();

    if (text) {
        tasks.push({ text: text, completed: false });
        updateTasksList();
        taskInput.value = "";
    }
};

const toggleTaskComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;

    if (tasks[index].completed) {
        confetti({
            particleCount: 120,
            spread: 70,
            origin: { y: 0.6 }
        });
    }

    updateTasksList();
};

const deleteTask = (index) => {
    tasks.splice(index, 1);
    updateTasksList();
};

const editTask = (index) => {
    const newText = prompt("Edit your task:", tasks[index].text);
    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        updateTasksList();
    }
};

const resetTasks = () => {
    tasks = [];
    updateTasksList();
    hideCelebration();
};

const hideCelebration = () => {
    const celebration = document.getElementById("celebration");
    celebration.classList.add("hidden");
    celebration.setAttribute("aria-hidden", "true");
};

const updateStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;

    document.getElementById("numbers").innerText = `${completed} / ${total}`;

    const progress = document.getElementById("progress");
    progress.style.width = total === 0 ? "0%" : `${(completed / total) * 100}%`;

    const message = document.getElementById("message");
    if (total === 0) {
        message.innerText = "Add some tasks!";
    } else if (completed === 0) {
        message.innerText = "Keep it up!";
    } else if (completed < total) {
        message.innerText = "Great job! Keep going!";
    } else if (completed === total && total > 0) {
        message.innerText = "All tasks done! 🎯";

        confetti({
            particleCount: 350,
            spread: 100,
            origin: { y: 0.6 }
        });

        const celebration = document.getElementById("celebration");
        celebration.classList.remove("hidden");
        celebration.setAttribute("aria-hidden", "false");

        setTimeout(() => {
            hideCelebration();
        }, 4000);
    }
};

const updateTasksList = () => {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const listItem = document.createElement('li');

        listItem.innerHTML = `
            <div class="taskItem">
                <div class="task ${task.completed ? 'completed' : ''}">
                    <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""}/>
                    <p>${task.text}</p>
                </div>
                <div class="icons">
                    <img src="edit.png" alt="edit" onClick="editTask(${index})"/>
                    <img src="bin.png" alt="delete" onClick="deleteTask(${index})"/>
                </div>
            </div>
        `;

        listItem.querySelector(".checkbox").addEventListener("change", () => toggleTaskComplete(index));
        taskList.append(listItem);
    });

    updateStats();
};

document.getElementById('newTask').addEventListener('click', function(e){
    e.preventDefault();
    addTask();
});

const celebration = document.getElementById("celebration");

if (celebration) {
    celebration.addEventListener("click", (e) => {
        if (e.target === celebration) hideCelebration();
    });
}

updateTasksList();
