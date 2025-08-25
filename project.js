function drag(ev) {
  ev.dataTransfer.setData("image", ev.target.id);
}

function allowDrop(ev) {
  ev.preventDefault();
}

function drop(ev) {
  ev.preventDefault();
  var id = ev.dataTransfer.getData("image");
  var dragged = document.getElementById(id);
  if (!ev.target.classList.contains("image")) {
    ev.target.appendChild(dragged);
  }
}

function change(){
  var element = document.getElementById("fadeElement");
  element.classList.toggle("fade-out");
}

function changeid(x) {
  x.style.transform = "translateY(-10px)";
}

function cl(x) {
  x.style.transform = "translateY(0px)";
}

function clearForm(event) {
  event.preventDefault(); // prevent form from reloading page
  document.getElementById("reviewForm").reset(); // clears all fields
}

function msg(){
  alert("Thank You for Your Response");
}