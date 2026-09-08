// Dark Mode
const darkToggleBtn = document.getElementById('dark-toggle-btn');
darkToggleBtn.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
});

// Color Picker
const colorPicker = document.getElementById('bg-color-picker');
const hexLabel = document.getElementById('hex-label');
colorPicker.addEventListener('input', (e) => {
  hexLabel.innerText = e.target.value;
  document.querySelectorAll('.text-blue-600, .dark\\:text-blue-400').forEach(el => el.style.color = e.target.value);
});

// Keyboard Detector
window.addEventListener('keydown', (e) => {
  document.getElementById('key-val').innerText = e.key === ' ' ? 'Space' : e.key;
  document.getElementById('code-val').innerText = e.code;
  document.getElementById('keycode-val').innerText = e.keyCode;
});

// TODO List
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const taskText = todoInput.value.trim();
  if (!taskText) return;

  const li = document.createElement('li');
  li.className = 'flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-100 dark:border-gray-700';
  
  const span = document.createElement('span');
  span.className = 'text-sm text-gray-700 dark:text-gray-200 cursor-pointer';
  span.innerText = taskText;
  span.onclick = () => span.classList.toggle('line-through');

  const delBtn = document.createElement('button');
  delBtn.className = 'text-xs text-red-500 hover:text-red-700 font-medium px-2 py-1';
  delBtn.innerText = 'Delete';
  delBtn.onclick = () => li.remove();

  li.appendChild(span);
  li.appendChild(delBtn);
  todoList.appendChild(li);

  todoInput.value = '';
});