function showMessage(text) {

}

function addItem(text) {
  const li = document.createElement("li");
  li.textContent = text;

  document.getElementById("list").appendChild(li);
}

function clearList() {
  document.getElementById("list").innerHTML = "";
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

function setupCounter() {
  const button = document.getElementById("inc");
  const count = document.getElementById("count");

  button.addEventListener("click", () => {
    count.textContent = Number(count.textContent) + 1;
  });
}

export { showMessage, addItem, clearList, toggleDark, setupCounter };
