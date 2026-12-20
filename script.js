const STORAGE_KEY = "todos";



const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const errorMessage = document.getElementById("error-message");
const list = document.getElementById("todo-list");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clear-completed");



function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  input.classList.add("invalid");
}

function hideError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
  input.classList.remove("invalid");
}



function createTodoItem(text, completed = false) {
  const li = document.createElement("li");
  if (completed) {
    li.classList.add("completed");
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.type = "button";
  deleteBtn.textContent = "✕";

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  return li;
}


form.addEventListener("submit", (event) => {
  event.preventDefault();


  const text = input.value.trim();

  
  if (text === "") {
    showError("veuillez entrer une tache.");
    return;
  }

  hideError();
  const newTask = createTodoItem(text);
  list.appendChild(newTask);
  input.value = "";
  input.focus();
  updateCounter();
  saveTodos();
});




list.addEventListener("click", (event) => {

  if (event.target.classList.contains("delete-btn")) {
    event.target.closest("li").remove();
    updateCounter();
    saveTodos();
  }
});

list.addEventListener("change", (event) => {
  
  if (event.target.type === "checkbox") {
    event.target.closest("li").classList.toggle("completed", event.target.checked);
    updateCounter();
    saveTodos();
  }
});



function updateCounter() {
  
  const remaining = list.querySelectorAll("li:not(.completed)").length;

  if ( remaining <= 1) {
    counter.textContent = remaining + " tâche restante";
  } else {
    counter.textContent = remaining + " tâches restantes";
  }
}



clearBtn.addEventListener("click", () => {
  
  const completedTasks = list.querySelectorAll("li.completed");
  completedTasks.forEach((task) => {
    task.remove();
  });

  updateCounter();
  saveTodos();
});




function saveTodos() {
 
  const todos = [];

  list.querySelectorAll("li").forEach((li) => {
    todos.push ({
      text: li.querySelector(".todo-text").textContent,
      completed: li.classList.contains("completed"),
    });
  })
  localStorage.setItem(STORAGE_KEY,JSON.stringify(todos));
}

function loadTodos() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return; // rien n'a encore été sauvegardé

  try {
    const todos =JSON.parse(raw);
    todos.forEach((todo) => {
      list.appendChild(createTodoItem(todo.text,todo.completed));
    });
  } catch (error) {
    console.error("Données invalides : ",error);
    localStorage.removeItem(STORAGE_KEY);
  }
  
}

loadTodos();
updateCounter();