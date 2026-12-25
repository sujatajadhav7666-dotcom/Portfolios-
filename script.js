
function sendMessage(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;

    document.getElementById("result").innerText =
        "Thank you, " + name + "! Your message is ready.";

    document.querySelector("form").reset();
}
