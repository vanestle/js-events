const output = document.getElementById("output");

const show = (msg) => output.textContent = msg;

// Click Event
document.getElementById("clickBtn").addEventListener("click", () => {
  show("Button was clicked!");
});

// Input Event
document.getElementById("textInput").addEventListener("input", (e) => {
  show(`You typed: ${e.target.value}`);
});

// Change Event
document.getElementById("selectBox").addEventListener("change", (e) => {
  show(`You selected: ${e.target.value}`);
});

// Keyup Event
document.getElementById("keyInput").addEventListener("keyup", (e) => {
  show(`Last key pressed: ${e.key}`);
});

// Form Submit Event
document.getElementById("myForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("nameInput").value;
  show(`Form submitted! Hello, ${name}!`);
});

// Mouseover & Mouseout Event
const hoverBox = document.getElementById("hoverBox");

hoverBox.addEventListener("mouseover", () => {
  hoverBox.style.backgroundColor = "#2c3e50";
  hoverBox.style.color = "white";
  hoverBox.textContent = "Mouse is over me!";
});

hoverBox.addEventListener("mouseout", () => {
  hoverBox.style.backgroundColor = "#f0f4f8";
  hoverBox.style.color = "#333";
  hoverBox.textContent = "Hover over me!";
});

// Focus & Blur Event
document.querySelectorAll("input[type='text']").forEach(input => {
  input.addEventListener("focus", () => {
    show(`Input focused: ${input.placeholder}`);
  });
  input.addEventListener("blur", () => {
    show(`Input lost focus: ${input.placeholder}`);
  });
});