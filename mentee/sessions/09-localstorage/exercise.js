// Change your save to localStorage.setItem("items", items) — no stringify. Add an item and reload
// Write down the exact error, and what Application shows as the stored value

// There was no error in the console, but in the Application tab inside localStorage
// I got back object Object after refresh. After trying to add more songs, that was still the
// only thing stored in localStorage.

// Put JSON.stringify back. Reload. Does it work?
// If not, why not — and what did you have to do to recover?

// Yes it did work again after putting JSON.stringify back and reloading the page.