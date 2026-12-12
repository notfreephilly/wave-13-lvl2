console.log("contact page is running");

// data
const form = document.getElementById('form')
let contactMsg = []


function addMessage() {
    const firstName = document.getElementById('f-name').value.trim();
    const lastName = document.getElementById('l-name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim() // UPDATE: to check for hyphens and parenthesis in input
    // const phone = Number(document.getElementById('phone').value)
    const message = document.getElementById('message').value.trim()

    // Validate contact form before pushing to contactMsg array
    const errors = checkMessage(firstName, lastName, email, phone, message)
    if (errors.length > 0) {
        return errors;
    }


    contactMsg.push({
        fname: firstName,
        lname: lastName,
        email,
        phone,
        message
    });

    return errors;
}


function checkMessage(fname, lname, email, phone, message) {
    const errorMsg = []

    if (fname === "" || lname === "") {
        errorMsg.push("Enter your name")
    }
    if (message.length < 10) {
        errorMsg.push("Message must be 10 or more characters")
    }
    if (!email.includes('@') || !email.includes('.')) {
        errorMsg.push("Missiing '@` or '.'")
    }
    // check if there is a value in the input
    // regex expression checks if there are no number digits
    if (phone !== "" && !/^\d+$/.test(phone)) {  // .test() returns a boolean depending if the strings match or not
        errorMsg.push("Use number digits only")
    }

    return errorMsg;

}

function saveMessage(contactData, errorMsg, event) {
    if (errorMsg.length > 0) {
        alert(errorMsg.join('\n')) // prevent save and display error message before save
        return;
    }

    localStorage.setItem("contactData", JSON.stringify(contactData));
    alert("Message saved!");
    event.target.reset() // reset the form after save
}

function loadMessage() {
    const parsedData = JSON.parse(localStorage.getItem("contactData"));
    // Fixed to return an empty string if parsed data is null
    if (parsedData === null) {
        return [];
    }

    return parsedData;
}



form.addEventListener('submit', (event) => {
    event.preventDefault();
    const msg = addMessage();
    saveMessage(contactMsg, msg, event)
})