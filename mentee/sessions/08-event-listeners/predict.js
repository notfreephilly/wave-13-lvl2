// // Session 08 — your before-class prediction snippet.

// console.log("predict.js running");


// const button = document.getElementById("btn");
// const message = document.getElementById("message");

// button.addEventListener("click", () => {
//     message.textContent = "Hello World";
// });

// // Warm up:
// // 1. What does `document.querySelector("#nope")` return when there's no such element?
// const element = document.querySelector('#nope')
// console.log(element);

// // 2. `const x = ["a","b"].forEach((letter) => letter);` — what's in `x`?
// const x = ["a", "b"].forEach((letter) => letter);

// console.log(x);

// // 3. What's the difference between `greet` and `greet()`?
// const btn = document.querySelector('#btn');

// function sum(a, b) {
//     console.log(a + b);
// }

// btn.addEventListener("click", () => sum(1, 2));

// // console.log(greet);
// // console.log(greet());

// // 4. Your `createTaskElement` has no `return`. What appears on the page?
// // function createTaskElement({ title, isDone }) {
// //     const item = document.createElement("li");

// //     item.textContent = title;

// //     if (isDone) {
// //         item.classList.add("done")
// //     }

// //     return item;
// // }

// list.append(
//     createTaskElement({
//         title: "Buy Milk",
//         isDone: true,
//     }),
// );




// // Prediction:
// // The goal is to allow a user to add a new task through a form, store it in an array of objects, and update the page dynamically.
// // A user types **"Pay rent"**, picks **Urgent** (`value="1"`), presses Enter:

// const tasks = [];

// const form = document.querySelector('#task-form');
// const input = document.getElementById('task-input');
// const prioritySelect = document.getElementById('priority-select');
// const list = document.getElementById('task-list');



// function priority({ isDone, priority }) {
//     if (isDone) {
//         return "Done"
//     }

//     if (priority === 1) {
//         return "Urgent"
//     }

//     return "To do"
// }


// function createTaskElement(task) {
//     const item = document.createElement("li")

//     item.textContent = `${task.title} - ${priority(task)}`;

//     return item;
// }


// function render() {
//     list.textContent = "";

//     tasks.forEach((task) => {
//         list.append(createTaskElement(task))
//     });

// }


// form.addEventListener("submit", (event) => {
//     event.preventDefault();

//     const title = input.value.trim();
//     const priority = Number(prioritySelect.value);

//     tasks.push({ id: Date.now(), title, isDone: false, priority });
//     render();
// });


const button = document.getElementById('btn');

let count = 0;

console.log("Set up starting");

button.addEventListener("click", () => {
    count += 1;
    console.log(`Clicked ${count}`);
})


console.log(`Set up done, clicked ${count} times`);
