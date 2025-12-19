const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

let todos = [];

// Fetch and display todos
async function fetchTodos() {
  const response = await fetch('/api/todos');
  todos = await response.json();
  renderTodos();
}

// Render todos to the DOM
function renderTodos() {
  todoList.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = todo.completed ? 'completed' : '';
    li.innerHTML = `
      <span>${todo.text}</span>
      <button class="delete-btn" data-id="${todo.id}">Delete</button>
    `;
    todoList.appendChild(li);
  });
}

// Add new todo
todoForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (text) {
    const response = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    if (response.ok) {
      todoInput.value = '';
      fetchTodos();
    }
  }
});

// Delete todo
todoList.addEventListener('click', async (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const id = e.target.dataset.id;
    const response = await fetch(`/api/todos/${id}`, { method: 'DELETE' });
    if (response.ok) {
      fetchTodos();
    }
  }
});

// Initial load
fetchTodos();