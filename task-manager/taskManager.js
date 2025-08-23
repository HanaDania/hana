const defaultStorage = typeof localStorage !== 'undefined' ? localStorage : {
  getItem: () => null,
  setItem: () => {}
};

export default class TaskManager {
  constructor(storage = defaultStorage) {
    this.storage = storage;
    this.tasks = JSON.parse(this.storage.getItem('tasks') ?? '[]');
  }

  save() {
    this.storage.setItem('tasks', JSON.stringify(this.tasks));
  }

  addTask(text) {
    const task = { id: Date.now(), text, completed: false };
    this.tasks.push(task);
    this.save();
    return task;
  }

  toggleTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.save();
    }
    return task;
  }

  deleteTask(id) {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      const [removed] = this.tasks.splice(index, 1);
      this.save();
      return removed;
    }
    return null;
  }
}
