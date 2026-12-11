// ===== 1. Select the elements we need from the DOM =====
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const counter = document.getElementById("counter");
const errorMsg = document.getElementById("error");
const emptyMsg = document.getElementById("empty");
const app = document.getElementById("app");
const swatches = document.getElementById("swatches");
const picker = document.getElementById("color-picker");

// ===== 2. Add a task (Add button click OR Enter key) =====
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const text = input.value.trim();
  if (text === "") {
    errorMsg.hidden = false;
    return;
  }

  errorMsg.hidden = true;
  addTask(text);
  input.value = "";
  input.focus();
  updateUI();
});

// Create one <li> and append it to the list
function addTask(text) {
  const li = document.createElement("li");
  li.className = "task-item";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.setAttribute("aria-label", "Mark task complete");

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text; // textContent (not innerHTML) keeps user input safe

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Remove";

  li.append(checkbox, span, deleteBtn);
  list.appendChild(li);
}

// ===== 3. Event delegation: ONE click listener on the <ul> handles every task =====
list.addEventListener("click", function (event) {
  const li = event.target.closest(".task-item");
  if (!li) return;

  if (event.target.classList.contains("delete-btn")) {
    // Play the flip-out animation first, then remove the <li> from the DOM
    li.classList.add("removing");
    li.addEventListener("animationend", function () {
      li.remove();
      updateUI();
    }, { once: true });
  } else if (event.target.classList.contains("task-text")) {
    li.querySelector("input").click(); // clicking the text toggles the checkbox
  }
});

// Checkbox change -> toggle the "completed" class
list.addEventListener("change", function (event) {
  if (event.target.type === "checkbox") {
    event.target.closest(".task-item").classList.toggle("completed", event.target.checked);
    updateUI();
  }
});

// ===== 4. Refresh the counter and the empty message =====
function updateUI() {
  const total = list.querySelectorAll(".task-item:not(.removing)").length;
  const done = list.querySelectorAll(".completed:not(.removing)").length;

  emptyMsg.hidden = total > 0;
  counter.textContent = total === 0 ? "No tasks yet" : done + " of " + total + " completed";
}

// ===== 5. Theme colour =====
// The whole design uses the CSS variable --accent, so changing it recolours everything.
function setColor(color) {
  document.documentElement.style.setProperty("--accent", color);
  picker.value = color;

  // Highlight the matching preset swatch (if any)
  swatches.querySelectorAll(".swatch").forEach(function (s) {
    s.classList.toggle("active", s.dataset.color === color);
  });

  try { localStorage.setItem("accent", color); } catch (e) { /* storage blocked: ignore */ }
}

swatches.addEventListener("click", function (event) {
  if (event.target.classList.contains("swatch")) {
    setColor(event.target.dataset.color);
  }
});
picker.addEventListener("input", function () {
  setColor(picker.value);
});

// ===== 6. 3D tilt: the card rotates a little toward the mouse =====
document.addEventListener("mousemove", function (event) {
  const x = event.clientX / window.innerWidth - 0.5;   // -0.5 (left) to 0.5 (right)
  const y = event.clientY / window.innerHeight - 0.5;  // -0.5 (top)  to 0.5 (bottom)
  app.style.transform = "rotateY(" + x * 8 + "deg) rotateX(" + -y * 8 + "deg)";
});
document.addEventListener("mouseleave", function () {
  app.style.transform = "";
});

// ===== Start =====
let saved = null;
try { saved = localStorage.getItem("accent"); } catch (e) {}
setColor(saved || "#0f766e");
updateUI();
