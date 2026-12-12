console.log("contact page is running");

// data
let contactMsg = []


function sendMessage() {
    const firstName = document.getElementById('f-name').value.trim();
    const lastName = document.getElementById('l-name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = Number(document.getElementById('phone').value)
    const message = document.getElementById('message').value.trim()


    contactMsg.push({
        date: Date.now(),
        fname: firstName,
        lname: lastName,
        email,
        phone,
        message
    });
}


function checkMessage(fname, lname, email, message) {
    const errorMsg = []

    if (fname === "" || lname === "") {
        errorMsg.push("Enter your name")
    }
    if (message.length < 50) {
        errorMsg.push("Message must be 50 or more characters")
    }
    if (!email.contains('@') || !email.contains(.)) {
        errorMsg.push("Must use @ or . when typing email")
    }

    return errorMsg;


}