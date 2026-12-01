// Session 08 — the line-ordering puzzle.

console.log("parsons.js running");

// Goal: Create a submit event listener that collects the user's input, validates it, adds a task, and clears the input field without reloading the page.

// Y   addTask(title, prioritySelect.value);
// X   const title = input.value;

// const form = document.querySelector("#task-form");
// const input = document.querySelector("#task-input");
// const prioritySelect = document.querySelector("#priority-select");
// const list = document.querySelector("#task-list");

// const tasks = [];

// function addTask(title, priority) {
//     tasks.push({
//         id: Date.now(),
//         title,
//         priority,
//         isDone: false,
//     });

//     render();
// }



// function render() {
//     list.textContent = "";
//     tasks.forEach((task) => {
//         const item = document.createElement("li");

//         const priorityLabel =
//             task.priority === 1 ? "Urgent" : task.priority === 2 ? "Normal" : "Low";

//         item.textContent = `${task.title} - ${priorityLabel}`;

//         list.append(item);
//     });
// }



// form.addEventListener("submit", (event) => {
//     event.preventDefault();
//     const title = input.value.trim();
//     if (!title) return;


//     addTask(title, Number(prioritySelect.value));


//     input.value = "";
// });





// Parsons problem #2
// Goal: Create a function that receives a task ID, removes the corresponding task from the array, and updates the webpage to reflect the change.

// A   function deleteTask(id) {
// B   tasks = tasks.filter((task) => task.id !== id);
// C   render();
// D   }


// X   tasks.filter((task) => task.id !== id);
// Y   item.remove();

// let tasks = [
//   { id: 1, title: "Buy milk", isDone: false },
//   { id: 2, title: "Call bank", isDone: false },
//   { id: 3, title: "Pay rent", isDone: false }
// ];

// const list = document.querySelector("#task-list");

// function createTaskElement({ id, title }) {
//   const item = document.createElement("li");
//   item.textContent = title;

//   const button = document.createElement("button");
//   button.textContent = "Delete";

//   button.addEventListener("click", () => {
//     deleteTask(id);
//   });

//   item.append(button);

//   return item;
// }

// function render() {
//   list.textContent = "";

//   tasks.forEach((task) => {
//     list.append(createTaskElement(task));
//   });
// }

// /// function deleteTask
// function deleteTask(id) {
//     tasks = tasks.filter((task) => task.id !== id);
//     render();
// }

// render();


function createTaskElement(task) {
    const { id, title } = task;

    const item = document.createElement("li");
    item.textContent = title;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteTask(id));

    item.append(deleteButton);
    return item;
}
