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

let loggedWorkouts = []
// Filter select dropdown
const filterSelect = document.getElementById('filter-select')
const loggedWorkoutList = document.getElementById('logged-workouts-list')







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
    <label for="card-duration">Duration: (minutes)</label>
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



function loadLoggedWorkouts() {
    const saved = localStorage.getItem('loggedWorkouts');

    if (saved === null) {
        return [];
    }

    const parseLoggedWorkouts = JSON.parse(saved);
    return parseLoggedWorkouts;
}

loggedWorkouts = loadLoggedWorkouts()



function render() {
    myWorkoutsList.textContent = ""

    myWorkouts.forEach((workout) => {
        myWorkoutsList.append(createWorkoutElement(workout))
    })

    totalWorkouts();
}


// Render logged workouts
function renderLogged() {
    loggedWorkoutList.textContent = ""

    const filteredWorkouts = filterLoggedType()
    filteredWorkouts.forEach((workout) => {
        loggedWorkoutList.append(createLoggedElement(workout))
    })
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

function saveFinishedWorkout() {
    const saved = localStorage.setItem("loggedWorkouts", JSON.stringify(loggedWorkouts));
    return saved;
}

function filterLoggedType() {
    const selected = filterSelect.value; // get value for selected option
    const filteredType = loggedWorkouts.filter((workout) => {
        return workout.type === selected;
    })


    // return all log workouts if no option is selected
    if (selected === "") {
        return loggedWorkouts;
    }

    return filteredType;
}




function startWorkoutCard(workout) {
    const { id, name, type, duration, notes } = workout;
    const card = document.createElement('div')
    card.classList.add('card')

    card.innerHTML = `
    <h2 id="name"></h2>


    <span>Time:</span>
    <span id="time-display"></span>
    <button id="start-time"></button>


    <h3>Category</h3>
    <h4 id="type"></h4>

    <h3>Workout details:</h3>
    <p id="notes"></p>

    <button id="create-finish">Finish</button>
    <button id="create-cancel">Cancel</button>
    </div>
    `

    const cancelBtn = card.querySelector('#create-cancel')
    const finishBtn = card.querySelector('#create-finish')
    const startBtn = card.querySelector('#start-time')
    const timeDisplay = card.querySelector('#time-display');

    card.querySelector('#name').textContent = name;
    card.querySelector('#type').textContent = type;
    card.querySelector('#notes').textContent = notes

    startBtn.innerHTML = `<i class="fa-solid fa-play"></i>`
    timeDisplay.textContent = "00:00"


    // Timer variables
    const target = duration * 60; // time in minutes
    let elapsed = 0;
    let timer;
    let isRunning = false;

    // Format elapsed time
    function formatTime(seconds) {
        const m = String(Math.floor(seconds / 60)).padStart(2, "0")
        const s = String(seconds % 60).padStart(2, "0");

        return `${m}:${s}`;
    }

    // pause or stop timer
    function stopTimer() {
        clearInterval(timer);
        isRunning = false;

        startBtn.innerHTML = `<i class="fa-solid fa-play"></i>`
    }


    // start or pause workout
    startBtn.addEventListener('click', () => {
        if (isRunning) {
            stopTimer();
            return;
        }

        if (isNaN(target) || target <= 0 || elapsed >= target) {
            return;
        }

        isRunning = true;
        startBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`

        timer = setInterval(() => {
            elapsed++;

            timeDisplay.textContent = formatTime(elapsed)

            if (elapsed >= target) {
                stopTimer()
            }
        }, 1000);
    })


    // Finish workout button
    // Needs to:
    // save, render, remove card - then populate in logged workouts
    finishBtn.addEventListener('click', (event) => {
        event.preventDefault();

        stopTimer();

        const finishedWorkout = {
            id: Date.now(),
            name,
            type,
            duration: elapsed,
            date: new Intl.DateTimeFormat('en-US', { dateStyle: 'long' }).format(new Date())
        }


        loggedWorkouts.push(finishedWorkout);
        saveFinishedWorkout()
        renderLogged();
        card.remove();
    })


    // Cancel workout button
    cancelBtn.addEventListener('click', () => {
        stopTimer();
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

function createLoggedElement(workout) {
    const { name, type, duration, date } = workout;
    const item = document.createElement('li')
    item.classList.add('logged-workout-item')

    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;

    const values = [
        name,
        type,
        `${minutes}m ${seconds}s`,
        date
    ]

    values.forEach((value) => {
        const span = document.createElement('span');
        span.textContent = value;
        item.appendChild(span)
    })
    return item;

}


// Tracking total workouts function
function totalWorkouts() {
    const len = loggedWorkouts.length;
    document.querySelector('#workout-total').textContent = len + ' workouts logged so far!'
}



// Triggers create workout card pop up
createWorkoutBtn.addEventListener('click', () => {
    const card = createWorkoutCard();
    document.body.appendChild(card);
})

// Filter logged workouts listener
filterSelect.addEventListener('change', renderLogged)



render()
renderLogged()
