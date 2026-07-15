const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");

for (const card of cards) {
  card.addEventListener("dragstart", dragStart);
  card.addEventListener("dragend", dragEnd);
  console.log("cards loop");
}

for (const list of lists) {
  list.addEventListener("dragover", dragOver);
  list.addEventListener("dragenter", dragEnter);
  list.addEventListener("dragleave", dragLeave);
  list.addEventListener("drop", dragDrop);
  console.log("lists loop");
}

function dragStart(event) {
  //this allows the drop location know  which element is beiong moved when you release it
  event.dataTransfer.setData("text/plain", this.id);
  console.log(event.target);
  console.log("dragStart " + this.id);
}

function dragEnd() {
  console.log("dragEnd");
}

function dragOver(event) {
  // this element is important because by default , browsers don't allow you to drop the elemenets onto other elements
  event.preventDefault();
  console.log("dragOver");
}

function dragEnter(event) {
  event.preventDefault();
  this.classList.add("over");
  console.log("dragEnter");
}

function dragLeave(event) {
  this.classList.remove("over");
  console.log("dragLeave");
}

function dragDrop(event) {
  const id = event.dataTransfer.getData("text/plain");

  const card = document.getElementById(id);
  console.log(event.target);
  this.appendChild(card);
  this.classList.remove("over");
  console.log("dragDrop");
}
