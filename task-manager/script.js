import TaskManager from './taskManager.js';

const manager = new TaskManager();

function render() {
  const list = document.getElementById('task-list');
  list.innerHTML = '';
  manager.tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => {
      manager.toggleTask(task.id);
      render();
    });

    const span = document.createElement('span');
    span.textContent = task.text;

    const button = document.createElement('button');
    button.textContent = 'Delete';
    button.addEventListener('click', () => {
      manager.deleteTask(task.id);
      render();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(button);
    list.appendChild(li);
  });
}

document.getElementById('task-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('task-input');
  const text = input.value.trim();
  if (text) {
    manager.addTask(text);
    input.value = '';
    render();
  }
});

document.addEventListener('DOMContentLoaded', render);
