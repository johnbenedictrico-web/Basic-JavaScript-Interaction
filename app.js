function postAnnouncement() {
    // get input value
    let message = document.getElementById("messageInput").value;

    // check if empty
    if (message.trim() === "") {
        alert("Please enter a message!");
        return;
    }

    // display message
    document.getElementById("outputBox").innerText = message;

    // clear input
    document.getElementById("messageInput").value = "";
}