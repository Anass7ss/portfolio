function sendMail() {
    let parms = {
        name: document.getElementById("name").value,
        email : document.getElementById("email").value,   
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
    }
    emailjs.send("service_5lu2qlm", "template_7ituq39", parms).then(alert("Email sent successfully!"))
}