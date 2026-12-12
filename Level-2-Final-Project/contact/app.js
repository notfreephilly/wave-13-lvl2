console.log("contact page is running");

// data
const form = document.getElementById('form')
let contactMsg = []


function addMessage() {
    const firstName = document.getElementById('f-name').value.trim();
    const lastName = document.getElementById('l-name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = Number(document.getElementById('phone').value)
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
}


function checkMessage(fname, lname, email, phone, message) {
    const errorMsg = []

    if (fname === "" || lname === "") {
        errorMsg.push("Enter your name")
    }
    if (message.length < 50) {
        errorMsg.push("Message must be 50 or more characters")
    }
    if (!email.includes('@') || !email.includes('.')) {
        errorMsg.push("Must use @ or . when typing email")
    }

    if (isNaN(phone) === false) {
        errorMsg.push("Use number digits only")
    }

    return errorMsg;

}

function saveMessage(contactData, errorMsg, event) {
    if (!errorMsg) {
        return;
    }

    localStorage.setItem("contactData", JSON.stringify(contactData));
    alert("Message delivered!");
    event.target.reset() // reset the form after save
}

function loadMessage() {
    const parsedData = JSON.parse(localStorage.getItem("contactData"));
    if (parsedData !== null) {
        contactMsg = parsedData;
    }

    return parsedData;
}

contactMsg = loadMessage()


form.addEventListener('submit', (event) => {
    event.preventDefault();
    const msg = addMessage();
    console.log(msg);
    saveMessage(contactMsg, msg, event)
})