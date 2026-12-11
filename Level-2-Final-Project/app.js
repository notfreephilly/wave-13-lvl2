console.log(('app is running'));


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
    saveBtn.addEventListener('click', () => {
        const workoutInfo = {
            name: card.querySelector('#card-title').value.trim(),
            type: card.querySelector('#card-select').value,
            duration: card.querySelector('#card-duration').value,
            notes: card.querySelector('#card-notes').value
        };

        // save to local storage
        localStorage.setItem("workoutInfo", JSON.stringify(workoutInfo));
        card.remove()

    })


    // Cancel created workout
    cancelBtn.addEventListener('click', () => {
        card.remove()
    })

    return card;

}


function loadWorkouts() {
    const savedWorkouts = localStorage.getItem('workoutInfo')

    if (!savedWorkouts) {
        return;
    }

    const workoutInfo = JSON.parse(savedWorkouts)


}


function addWorkoutToPage(workout) {
    // code
}





// Triggers create workout card pop up
createWorkoutBtn.addEventListener('click', () => {
    const card = createWorkoutCard();
    document.body.appendChild(card);
})
