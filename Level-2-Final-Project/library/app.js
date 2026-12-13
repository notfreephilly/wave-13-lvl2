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
    loadingMsg.hidden = false;

    try {

        const response = await axios.get(`https://wger.de/api/v2/exerciseinfo/`)

        const results = response.data.results;

        // create a new array that returns properties we need from results and returns an object
        const exerciseInfo = results.map((exercise) => {

            // get english
            const english = exercise.translations.find((tr) => {
                return tr.language === 2;
            })

            // get ID
            const workoutID = exercise.id

            // get category
            const category = exercise.category.name.toLowerCase();


            // get equipment
            const equipment = exercise.equipment.map((eq) => {
                return eq.name;
            })

            // get muscles
            const muscle = exercise.muscles.map((m) => {
                return m.name_en;
            })

            // exercise item object
            const exerciseItem = {
                id: workoutID,
                name: english.name,
                category: category,
                equipment: equipment,
                muscle: muscle,
                desc: english.description
            }

            return exerciseItem

        })

        exercises = exerciseInfo


        console.log(exercises);

        // renderExercise(exercises);


    }
    catch (error) {
        if (error.response && error.response.status === 404) {
            errorMsg.hidden = false;
        } else if (error.response) {
            emptyMsg.hidden = false;
        } else {
            errorMsg.hidden = false;
        }
        console.error(error)
        // emptyMsg.hidden = true;
        // errorMsg.hidden = true;

    }
    loadingMsg.hidden = true;
}






// create an individual list element
function createExerciseElement(exercise) {
    const { name, category, equipment, muscle, desc } = exercise;

    const exerciseEl = document.createElement('li');

    // To Do: Use data from API to place inside elements

    exerciseEl.innerHTML = `
    <h3>${name}</h3>
    <h4>${category}</h4>
    <p>${muscle} - ${equipment}</p>
    <p>${desc}</p>
    `

    return exerciseEl;
}



function filteredExercises() {
    const selected = filterSelect.value;
    const filtered = exercises.filter((e) => {
        return e.category === selected;
    })

    if (selected === "") {
        return exercises;
    };

    return filtered;
}

console.log(filteredExercises());




function renderExercise() {
    exerciseList.innerHTML = "";

    exercises.foreEach((exercise) => {
        exerciseList.append(createExerciseElement(exercise))
    })
}


renderExercise()