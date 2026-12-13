console.log("App is running");

let exercises = [];
let currentPage = 1;
const itemsPerPage = 15;

// Filtering
const filterSelect = document.getElementById('filter-select');
const exerciseCount = document.getElementById('exercise-count')

// API handling
const loadingMsg = document.getElementById('loading-message')
const errorMsg = document.getElementById('error-message')
const emptyMsg = document.getElementById('empty-message')

// Exercise list
const exerciseList = document.getElementById('exercise-list')

// Pagination
const prevBtn = document.getElementById('prev-page')
const nextBtn = document.getElementById('next-page')
const currPage = document.getElementById('page-info')




async function getExercises() {
    try {
        const response = await axios.get(`https://wger.de/api/v2/exerciseinfo/`)

        const results = response.data.results;

        // create a new array that returns properties we need from results and returns an object
        const exerciseInfo = results.map((exercise) => {
            // get english
            const english = exercise.translations.find((tr) => {
                return tr.language === 2;
            })

            // get equipment
            const equipment = exercise.equipment.map((eq) => {
                return eq.name;
            })

            const muscle = exercise.muscles.map((m) => {
                return m.name_en;
            })

            // exercise item object
            const exerciseItem = {
                name: english.name,
                equipment: equipment,
                muscle: muscle
            }
            return exerciseItem

        })

        exercises = exerciseInfo

        loadingMsg.hidden = false;
        console.log(exercises);

        renderExercise(exercises);
        loadingMsg.hidden = true;


    }
    catch (error) {
        if (error.response && error.response.status === 404) {
            errorMsg.hidden = false;
        } else if (error.response) {
            emptyMsg.hidden = false;
        } else {
            errorMsg.textContent = `Network error: ${error.message}`
            error.hidden = false;
        }

    }
}

getExercises()





// create an individual list element
function createExerciseElement(exercise) {
    // const { }

    const exerciseEl = document.createElement('li');

    // To Do: Use data from API to place inside elements
    exerciseEl.innerHTML = `

    <h3>Excercise name_en</h3>
    <p>muscle name - muscle equipment</p>
    `

    return exerciseEl;
}


function renderExercise() {
    exerciseList.innerHTML = "";

    exercises.foreEach((exercise) => {
        exerciseList.append(createExerciseElement(exercise))
    })
}


// renderExercise()