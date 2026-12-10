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
    let email = dataObj.email;
    let number = dataObj.phone;
    let comments = dataObj.comments;
    let coffeeFlavor = dataObj.coffeeFlavor;
    let interest = dataObj.interest;

    let paragraph = document.createElement("p");

    let sentence = `Thank you ${name}! We appreciate your interest in ${interest}. Your favorite coffee flavor is ${coffeeFlavor} and your comments are ${comments}. We will soon contact you at ${email} or ${number}.`

    paragraph.textContent = sentence;
    container.appendChild(paragraph);
    document.getElementById("form").hidden = true;
}