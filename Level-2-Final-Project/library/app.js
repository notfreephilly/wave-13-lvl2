console.log("App is running");

let exercises = [];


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
let currentPage = 1;
const itemsPerPage = 10;
let totalExercises;
let nextPage;
let prevPage;
const prevBtn = document.getElementById('prev-page')
const nextBtn = document.getElementById('next-page')
const currPage = document.getElementById('page-info')




async function getExercises() {
    loadingMsg.hidden = false;

    try {
        const response = await axios.get(`https://wger.de/api/v2/exerciseinfo/?limit=10&offset=0`)

        // Destructuring and reassigning for pagination use
        const { count, previous, next } = response.data;

        const results = response.data.results;
        // Using the results from the API to create an object from the necessary properties
        // the reassigning the exercises array to a new array that holds the newly created objects
        // then we render the objects afterwards :)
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

            // get image
            const image = exercise.images.map((img) => {
                return img.image;
            })

            // exercise item object
            const exerciseItem = {
                id: workoutID,
                name: english.name,
                category: category,
                equipment: equipment,
                muscle: muscle,
                desc: english.description,
                image: image,
            }

            return exerciseItem

        })

        exercises = exerciseInfo

        renderExercise()

        // reassign variable to destructured values
        totalExercises = count;
        nextPage = next;
        prevPage = previous;

        console.log("total items: ", totalExercises);
        console.log("next page url: ", nextPage);
        console.log("previous page url: ", prevPage);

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
    const { name, category, equipment, muscle, desc, image } = exercise;

    // Variable to check conditions in the exercise element
    const hasEquipment = equipment.length > 0;
    const hasMuscles = muscle.length > 0;
    const hasDescription = desc !== "";


    // Creating the list element and adding html elements
    const exerciseEl = document.createElement('li');

    exerciseEl.innerHTML = `
    <h2>${name}</h2>
    <img src="${image}"></img>
    <h4>${category}</h4>
    <p>${hasMuscles ? muscle : "Full body"} - ${hasEquipment ? equipment : "Equipment optional"}</p>
    <p>${hasDescription ? desc : "No description"}</p>
    `

    return exerciseEl;
}



function filteredExercises() {
    const selected = filterSelect.value;
    if (selected === "") {
        return exercises;
    };

    const filtered = exercises.filter((e) => {
        return e.category === selected;
    })


    return filtered;
}

// console.log(filteredExercises());




function renderExercise() {

    exerciseList.innerHTML = "";

    const filtered = filteredExercises()

    filtered.forEach((exercise) => {
        exerciseList.append(createExerciseElement(exercise))
    })
}

filterSelect.addEventListener('change', renderExercise)


getExercises()