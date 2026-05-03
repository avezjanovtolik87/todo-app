
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const emptyMsg = document.getElementById('empty-msg');

let todos = [];

// SENING VAZIFANG — quyidagi funksiyalarni to'ldir:

// 1. Vazifa qo'shish
function addTodo() {
    if (matn === '') return 
  // input.value dan matn ol
  let matn = document.getElementById("todo-input").value;
  console.log(matn);
  // todos massiviga yangi object qo'sh: { id, text, done: false }
  let yangiTodo = {id: Date.now(), text:matn, done: false};
  todos = [...todos, yangiTodo];
  // renderTodos() chaqir
  renderTodos();
  input.value = '';
}

// 2. Vazifani bajarilgan/bajarilmagan qilish
function toggleTodo(id) {
  // todos massivida id ga mos elementni top
  todos = todos.map(todo => {
    if (todo.id === id) {
         // uning done qiymatini teskari qil
        todo.done = ! todo.done;
  }
   return todo;
})
  renderTodos() //chaqir
  
};

// 3. Vazifani o'chirish
function deleteTodo(id) {
  // todos massividan id ga mos elementni olib tashla
  todos = todos.filter(todo => todo.id !== id);
  // renderTodos() chaqir
  renderTodos()
};

// 4. Ekranda ko'rsatish — bu tayyor, o'zgartirma
function renderTodos() {
  todoList.innerHTML = '';
  if (todos.length === 0) {
    todoList.innerHTML = '<li class="empty">Hali vazifalar yo\'q</li>';
    return;
  }
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.innerHTML = `
      <input type="checkbox" ${todo.done ? 'checked' : ''} onchange="toggleTodo(${todo.id})" />
      <span class="${todo.done ? 'done' : ''}">${todo.text}</span>
      <button class="delete" onclick="deleteTodo(${todo.id})">O'chir</button>
    `;
    todoList.appendChild(li);
  });
}

// Tugma va Enter hodisalari — tayyor
addBtn.addEventListener('click', addTodo);
input.addEventListener('keydown', e => { if (e.key === 'Enter') addTodo(); });