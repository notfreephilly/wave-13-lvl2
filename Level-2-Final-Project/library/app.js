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


// async function fetchExercises() {

//     try {
//         const response = await axios.get(`https://wger.de/api/v2/exercise/muscles`)
//         console.log(response.data);

//     }




//     catch (error) {

//     }
// }



function createExerciseRow(exercise) {
    const exerciseRow = document.createElement('li');

    exerciseRow.innerHTML = ``
}
