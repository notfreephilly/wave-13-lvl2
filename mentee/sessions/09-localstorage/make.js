// Session 09 — what you build in class, and the exercise.

console.log("make.js running");

// The task
// Make your S7/S8 page survive a refresh.

// saveItems() — setItem with JSON.stringify
// loadItems() — getItem, handle the first visit, JSON.parse
// Replace your hard-coded array with loadItems()
// saveItems() in every data-change function, after the change and before render()
// Test: add three items, mark one, delete one, refresh. Everything should still be there
// Open DevTools → Application → Local Storage and look at what you stored


// Data
const summary = document.getElementById("summary");
const songContainer = document.getElementById("song-list");
const form = document.getElementById('song-form');
const input = document.getElementById('song-title');
const numberOfPlays = document.getElementById('song-plays');
const deleteFavsBtn = document.getElementById('delete-favorites');
const favoriteAllBtn = document.getElementById('favorite-all')

// let songs = [
//     { id: 1, title: "Blue", plays: 12, isFavourite: true },
//     { id: 2, title: "Rush", plays: 40, isFavourite: false },
//     { id: 3, title: "Home", plays: 3, isFavourite: false },
// ];


// Storage
function saveSongs() {
    localStorage.setItem("songs", JSON.stringify(songs));
}

function loadSongs() {
    const saved = localStorage.getItem("tasks");

    if (saved === null) return [];

    return JSON.parse(saved);
}

let songs = loadSongs()


// Data changes

function addSongs(title, plays) {
    const newSong = {
        id: Date.now(),
        title,
        plays,
        isFavourite: false
    };

    songs.push(newSong);

    saveSongs();

    renderSongs();
}


function toggleFav(id) {
    const song = songs.find((song) => song.id === id);

    if (!song) return;

    if (song) {
        song.isFavourite = !song.isFavourite;
    }

    saveSongs();

    renderSongs()
}

function deleteSong(id) {
    songs = songs.filter((song) => song.id !== id);
    saveSongs();
    renderSongs();
}

function deleteAllFavorites() {
    songs = songs.filter((song) => !song.isFavourite);
    saveSongs();
    renderSongs();
}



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