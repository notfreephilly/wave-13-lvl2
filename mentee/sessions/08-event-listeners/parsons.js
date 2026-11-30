// Session 08 — the line-ordering puzzle.

console.log("parsons.js running");

// Goal: Create a submit event listener that collects the user's input, validates it, adds a task, and clears the input field without reloading the page.

// Y   addTask(title, prioritySelect.value);
// X   const title = input.value;

const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const prioritySelect = document.querySelector("#priority-select");
const list = document.querySelector("#task-list");

const tasks = [];

function addTask(title, priority) {
    tasks.push({
        id: Date.now(),
        title,
        priority,
        isDone: false,
    });

    render();
}



function render() {
    list.textContent = "";
    tasks.forEach((task) => {
        const item = document.createElement("li");

        const priorityLabel =
            task.priority === 1 ? "Urgent" : task.priority === 2 ? "Normal" : "Low";

        item.textContent = `${task.title} - ${priorityLabel}`;

        list.append(item);
    });
}



form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = input.value.trim();
    if (!title) return;


    addTask(title, Number(prioritySelect.value));


    input.value = "";
});

