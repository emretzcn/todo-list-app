const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const count = document.getElementById("count");
const filterButtons = document.querySelectorAll(".filters button");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let filter = "all";

/* EVENTS */
addBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keydown", e => {
  if (e.key === "Enter") addTodo();
});

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    renderTodos();
  });
});

/* FUNCTIONS */
function addTodo() {
  const text = todoInput.value.trim();
  if (!text) return;

  todos.push({
    id: Date.now(),
    text,
    completed: false
  });

  todoInput.value = "";
  saveAndRender();
}

function renderTodos() {
  todoList.innerHTML = "";

  let filteredTodos = todos;
  if (filter === "active") filteredTodos = todos.filter(t => !t.completed);
  if (filter === "completed") filteredTodos = todos.filter(t => t.completed);

  filteredTodos.forEach(todo => {
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = todo.text;

    span.addEventListener("click", () => toggleTodo(todo.id));
    span.addEventListener("dblclick", () => editTodo(span, todo.id));

    const delBtn = document.createElement("button");
    delBtn.textContent = "Sil";
    delBtn.onclick = () => deleteTodo(todo.id);

    li.append(span, delBtn);
    todoList.appendChild(li);
  });

  updateCount();
}

function toggleTodo(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveAndRender();
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveAndRender();
}

function editTodo(span, id) {
  const input = document.createElement("input");
  input.value = span.textContent;
  span.replaceWith(input);
  input.focus();

  input.addEventListener("blur", () => saveEdit(input, id));
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") input.blur();
  });
}

function saveEdit(input, id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, text: input.value } : todo
  );
  saveAndRender();
}

function updateCount() {
  const active = todos.filter(t => !t.completed).length;
  count.textContent = `${active} görev kaldı`;
}

function saveAndRender() {
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

renderTodos();
