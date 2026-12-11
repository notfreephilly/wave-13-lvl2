console.log(('app is running'));

let myWorkouts = []
// MY WORKOUTS SECTION VARIABLES
// Button element
const createWorkoutBtn = document.getElementById('create-workout-btn');
// My workouts section container
const myWorkoutsContainer = document.getElementById('my-workouts');
// My workouts list
const myWorkoutsList = document.getElementById('my-workouts-list')



let suggestedExercises = [];
// SUGGESTED EXERCISES SECTION VARIABLES
// Suggested exercises container
const suggestedContainer = document.getElementById('suggested-exercises')
// suggested exercises list
const suggestedList = document.getElementById('suggested-exercises-list')




// LOGGED WORKOUTS SECTION VARIABLES
// Filter select dropdown
const filterSelect = document.getElementById('filter-select')
// Title list
let titleList = []
const loggedTitle = document.getElementById('title-list')
// Type list
let typeList = []
const loggedType = document.getElementById('type-list')
// Duration list
let durationList = []
const loggedDuration = document.getElementById('duration-list')
// Date list
let dateList = []
const loggedDate = document.getElementById('date-list')







function createWorkoutCard() {
    const card = document.createElement('div')
    card.classList.add('card')

    card.innerHTML = `
    <h2>Create Workout</h2>
    <label for="card-title">Workout Name:</label>
    <input type="text" id="card-title" required>
    <label for="card-select">Workout Type</label>
    <select id="card-select">
    <option>--- Select ---</option>
    <option value="abs">Abs</option>
    <option value="arms">Arms</option>
    <option value="back">Back</option>
    <option value="calves">Calves</option>
    <option value="cardio">Cardio</option>
    <option value="chest">Chest</option>
    <option value="legs">Legs</option>
    <option value="shoulders">Shoulders</option>
    </select>
    <label for="card-duration">Duration:</label>
    <input type="number" id="card-duration" min="0" max="180">
    <textarea id="card-notes" placeholder="Type here" rows="5" cols="75"></textarea>
    <div class="card-btns">
    <button id="create-save">Save</button>
    <button id="create-cancel">Cancel</button>
    </div>
    `


    const saveBtn = card.querySelector('#create-save');
    const cancelBtn = card.querySelector('#create-cancel')



    // Save created workout
    saveBtn.addEventListener('click', (event) => {

        event.preventDefault();
        const workoutInfo = {
            id: Date.now(),
            name: card.querySelector('#card-title').value.trim(),
            type: card.querySelector('#card-select').value,
            duration: Number(card.querySelector('#card-duration').value),
            notes: card.querySelector('#card-notes').value
        };


        myWorkouts.push(workoutInfo);
        // save to local storage
        saveMyWorkout()
        render();

        card.remove();
    })


    // Cancel created workout
    cancelBtn.addEventListener('click', () => {
        card.remove()
    })


    return card;

}


function loadMyWorkouts() {
    const saved = localStorage.getItem('workoutInfo');

    if (saved === null) {
        return [];
    }

    const parsedWorkouts = JSON.parse(saved);
    return parsedWorkouts;
}

myWorkouts = loadMyWorkouts()





function render() {
    myWorkoutsList.textContent = ""

    myWorkouts.forEach((workout) => {
        myWorkoutsList.append(createWorkoutElement(workout))
    })

    totalWorkouts();
}


function deleteWorkout(id) {
    myWorkouts = myWorkouts.filter((workout) => workout.id !== id);
    saveMyWorkout()
    render();
}


function saveMyWorkout() {
    const saved = localStorage.setItem("workoutInfo", JSON.stringify(myWorkouts));
    return saved;
}





function startWorkoutCard(workout) {
    const { id, name, type, duration } = workout;

    const card = document.createElement('div')
    card.classList.add('card')

    card.innerHTML = `
    <span id="timer"></span>
    <h2 id="name"></h2>
    <h4 id="type"></h4>

    <button id="create-finish">Finish</button>
    <button id="create-cancel">Cancel</button>
    </div>
    `
    const cancelBtn = card.querySelector('#create-cancel')

    card.querySelector('#timer').textContent = duration;
    card.querySelector('#name').textContent = name;
    card.querySelector('#type').textContent = type;

    // Finish workout button
    // Needs to:
    // push workout title, type, duration, and date into respective arrays
    // save, render, remove card - then populate in logged workouts



    // Cancel workout button
    cancelBtn.addEventListener('click', () => {
        card.remove();
    })


    return card;
}



function createWorkoutElement(workout) {
    const { id, name, type, duration } = workout;

    const item = document.createElement('li')
    item.textContent = name;

    const deleteBtn = document.createElement('button')
    deleteBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`
    deleteBtn.addEventListener('click', () => deleteWorkout(id))

    const startBtn = document.createElement('button')
    startBtn.innerHTML = `<i class="fa-solid fa-play"></i>`
    startBtn.addEventListener('click', () => {
        const card = startWorkoutCard(workout);
        document.body.appendChild(card);
    })

    item.append(startBtn)
    item.append(deleteBtn);
    return item;
}


// Tracking total workouts function
function totalWorkouts() {
    const len = myWorkouts.length;
    document.querySelector('#workout-total').textContent = len + ' workouts tracked so far!'
}

render()


// Triggers create workout card pop up
createWorkoutBtn.addEventListener('click', () => {
    const card = createWorkoutCard();
    document.body.appendChild(card);
})
