import test from 'node:test';
import assert from 'node:assert';
import TaskManager from './taskManager.js';

function createStorage() {
  const store = {};
  return {
    getItem: key => (key in store ? store[key] : null),
    setItem: (key, value) => { store[key] = value; }
  };
}

test('add and toggle task', () => {
  const storage = createStorage();
  const manager = new TaskManager(storage);
  const task = manager.addTask('test');
  assert.strictEqual(manager.tasks.length, 1);
  assert.strictEqual(task.text, 'test');
  assert.strictEqual(task.completed, false);
  manager.toggleTask(task.id);
  assert.strictEqual(manager.tasks[0].completed, true);
});

test('delete task', () => {
  const storage = createStorage();
  const manager = new TaskManager(storage);
  const task1 = manager.addTask('a');
  const task2 = manager.addTask('b');
  const removed = manager.deleteTask(task1.id);
  assert.strictEqual(removed.id, task1.id);
  assert.strictEqual(manager.tasks.length, 1);
  assert.strictEqual(manager.tasks[0].id, task2.id);
});
