function showMessage() {
  alert("Thanks for checking out my project!");
}

function addProjectNote() {
  const note = document.createElement("p");
  note.innerText = "This project demonstrates DOM manipulation using JavaScript.";
  note.style.color = "green";

  document.querySelector(".project-card").appendChild(note);
}

function changeText() {
  const text = document.getElementById("textTarget");
  text.innerText = "The text has been successfully updated using JavaScript!";
}
