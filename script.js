const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const clearAllBtn = document.getElementById("clear-all");
const stats = document.getElementById("stats");
const filterBtns = document.querySelectorAll(".filter-btn");

document.addEventListener("DOMContentLoaded", loadTodos);
addBtn.addEventListener("click", addTodo);
input.addEventListener("keypress", e => { if (e.key === "Enter") addTodo(); });
clearAllBtn.addEventListener("click", clearAll);
filterBtns.forEach(btn => btn.addEventListener("click", () => applyFilter(btn)));

function addTodo() {
    const task = input.value.trim();
    if (task === "") return;
    const todo = { text: task, completed: false };
    createTodoElement(todo);
    saveTodo(todo);
    input.value = "";
    updateStats();
}

function createTodoElement(todo) {
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("completed");

    const taskText = document.createElement("span");
    taskText.textContent = todo.text;
    taskText.classList.add("task-text");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔️";
    completeBtn.classList.add("btn", "complete-btn");
    completeBtn.addEventListener("click", () => {
        li.classList.toggle("completed");
        toggleTodo(todo.text);
        updateStats();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑️";
    delBtn.classList.add("btn", "delete-btn");
    delBtn.addEventListener("click", () => {
        li.remove();
        removeTodo(todo.text);
        updateStats();
    });

    li.appendChild(completeBtn);
    li.appendChild(taskText);
    li.appendChild(delBtn);
    todoList.appendChild(li);
}

function saveTodo(todo) {
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.forEach(todo => createTodoElement(todo));
    updateStats();
}

function removeTodo(taskText) {
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos = todos.filter(t => t.text !== taskText);
    localStorage.setItem("todos", JSON.stringify(todos));
}

function toggleTodo(taskText) {
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos = todos.map(t => t.text === taskText ? { ...t, completed: !t.completed } : t);
    localStorage.setItem("todos", JSON.stringify(todos));
}

function clearAll() {
    todoList.innerHTML = "";
    localStorage.removeItem("todos");
    updateStats();
}

function updateStats() {
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const pending = total - completed;
    stats.textContent = `Total: ${total} | Completed: ${completed} | Pending: ${pending}`;
}

function applyFilter(btn) {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    const todos = document.querySelectorAll("#todo-list li");

    todos.forEach(li => {
        switch (filter) {
            case "all": li.style.display = "flex"; break;
            case "pending": li.style.display = li.classList.contains("completed") ? "none" : "flex"; break;
            case "completed": li.style.display = li.classList.contains("completed") ? "flex" : "none"; break;
        }
    });
}
