const container = document.querySelector(".container");
const form = document.getElementById("form");
form.addEventListener("submit", onSubmit);

function onSubmit(event) {
    event.preventDefault();
    const data = new FormData(form);
    const dataObj = Object.fromEntries(data.entries());
    console.log(dataObj);

    form.reset();
    let name = dataObj.name;

    let paragraph = document.createElement("p");

    let sentence = `Welcome, ${name}! You are logged in!`

    paragraph.textContent = sentence;
    container.appendChild(paragraph);
    document.getElementById("form").hidden = true;
}