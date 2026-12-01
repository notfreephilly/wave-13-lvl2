// Session 08 — what you build in class, and the exercise.

console.log("make.js running");


// Data
const summary = document.getElementById("summary");
const songContainer = document.getElementById("song-list");
const form = document.getElementById('song-form');
const input = document.getElementById('song-title');
const numberOfPlays = document.getElementById('song-plays');
const deleteFavsBtn = document.getElementById('delete-favorites');
const favoriteAllBtn = document.getElementById('favorite-all')

let songs = [
    { id: 1, title: "Blue", plays: 12, isFavourite: true },
    { id: 2, title: "Rush", plays: 40, isFavourite: false },
    { id: 3, title: "Home", plays: 3, isFavourite: false },
];

// Data changes



function addSongs(title, plays) {
    const newSong = {
        id: Date.now(),
        title,
        plays,
        isFavourite: false
    };

    songs.push(newSong);

    renderSongs();
}


function toggleFav(id) {
    const song = songs.find((song) => song.id === id);

    if (!song) return;

    if (song) {
        song.isFavourite = !song.isFavourite;
    }

    renderSongs()
}

function deleteSong(id) {
    songs = songs.filter((song) => song.id !== id);
    renderSongs();
}

function deleteAllFavorites() {
    songs = songs.filter((song) => !song.isFavourite);
    renderSongs();
}

// function favoriteAllSongs() {
//     songs = songs.filter((song) => song.isFavourite);
//     renderSongs();
// }



// Drawing

function createSongElement(song) {
    const { id, title, plays, isFavourite } = song;
    const songElement = document.createElement("li");

    songElement.textContent = `${title} - ${plays} plays`

    if (isFavourite) {
        songElement.classList.add('favourite')
    }


    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = isFavourite ? "Undo" : "Favorite";
    toggleBtn.addEventListener("click", () => toggleFav(id))


    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Remove";
    deleteBtn.addEventListener("click", () => deleteSong(id));


    songElement.append(toggleBtn, deleteBtn)


    return songElement;

}





function renderSongs() {
    songContainer.textContent = "";

    if (songs.length === 0) {
        summary.textContent = "Nothing here yet";
        return;
    }


    songs.forEach((song) => {
        songContainer.append(createSongElement(song));
    });

    const favourites = songs.filter((song) => song.isFavourite).length;

    summary.textContent = `${favourites} favourites of  ${songs.length}`;
}



// Listening
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const songTitle = input.value.trim();
    const plays = Number(numberOfPlays.value);
    if (!songTitle || numberOfPlays.value.trim() === "") return;


    addSongs(songTitle, plays);

    input.value = ""
    numberOfPlays.value = ""

})


deleteFavsBtn.addEventListener("click", () => {
    deleteAllFavorites();
})

renderSongs();


// favoriteAllBtn.addEventListener('click', () => {
//     favoriteAllSongs();
// })




// The task
// Make your S7 page work. (Not your M2 app — that's homework. Same skills, different data, so you get two goes at it.)


// A form to add a new item — submit, preventDefault, .trim(), ignore empty input, clear the input afterwards
// If any field should be a number, convert it with Number()
// A button on each item that changes something about it — favourite, sold-out, checked
// A delete button on each item
// Arrange your file into the four sections: data, data changes, drawing, listening
// Every handler: change the data, then render().



// Session 08 - Exercise
// 2. Modify
// The delete all favorites button listener should go outside of the element-creating function because
// it's for all the list items on the page. If it were inside the element-creating function, it would delete everything inside that one item.
// 2. The methods used are filter() for deleted songs and find() to find matching id's to toggle the favorite button