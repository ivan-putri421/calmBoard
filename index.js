'use strict';

const STATUSES = ['todo', 'doing', 'done'];

function checkStatus(status) {
  if (!STATUSES.includes(status)) {
    throw new TypeError('Status must be todo, doing, or done');
  }
}

function copyTasks(tasks) {
  if (!Array.isArray(tasks)) throw new TypeError('Tasks must be an array');
  const ids = new Set();

  return Array.from(tasks, (task) => {
    if (!task || typeof task.id !== 'string' || !task.id.trim()) {
      throw new TypeError('Each task needs a nonempty string id');
    }
    if (typeof task.title !== 'string' || !task.title.trim()) {
      throw new TypeError('Each task needs a nonempty title');
    }
    if (ids.has(task.id)) throw new Error(`Duplicate task id: ${task.id}`);
    ids.add(task.id);
    const status = task.status === undefined ? 'todo' : task.status;
    checkStatus(status);
    return { ...task, status };
  });
}

function groupTasks(tasks = []) {
  const board = { todo: [], doing: [], done: [] };
  for (const task of copyTasks(tasks)) board[task.status].push(task);
  return board;
}

function moveTask(tasks, id, status) {
  checkStatus(status);
  const result = copyTasks(tasks);
  const task = result.find((item) => item.id === id);
  if (!task) throw new Error(`Unknown task id: ${id}`);
  task.status = status;
  return result;
}

module.exports = { groupTasks, moveTask };
