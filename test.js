'use strict';

const assert = require('node:assert/strict');
const { groupTasks, moveTask } = require('./index.js');

const tasks = Object.freeze([
  Object.freeze({ id: 'write', title: 'Write notes' }),
  Object.freeze({ id: 'review', title: 'Review notes', status: 'doing' })
]);

assert.deepEqual(groupTasks(), { todo: [], doing: [], done: [] });
const board = groupTasks(tasks);
assert.deepEqual(board.todo, [{ id: 'write', title: 'Write notes', status: 'todo' }]);
assert.deepEqual(board.doing, [tasks[1]]);
assert.deepEqual(board.done, []);
assert.notStrictEqual(board.doing[0], tasks[1]);

const moved = moveTask(tasks, 'write', 'done');
assert.equal(moved[0].status, 'done');
assert.equal(tasks[0].status, undefined);
assert.notStrictEqual(moved[1], tasks[1]);
assert.equal(groupTasks(moved).done.length, 1);
assert.deepEqual(moveTask(moved, 'write', 'done'), moved);

assert.throws(() => groupTasks(null), TypeError);
assert.throws(() => groupTasks([null]), TypeError);
assert.throws(() => groupTasks(new Array(1)), TypeError);
assert.throws(() => groupTasks([{ id: ' ', title: 'Task' }]), TypeError);
assert.throws(() => groupTasks([{ id: 'a', title: ' ' }]), TypeError);
assert.throws(() => groupTasks([{ id: 'a', title: 'Task', status: null }]), TypeError);
assert.throws(() => groupTasks([tasks[0], tasks[0]]), /Duplicate task id/);
assert.throws(() => moveTask(tasks, 'missing', 'done'), /Unknown task id/);
assert.throws(() => moveTask(tasks, 'write', 'blocked'), TypeError);

console.log('All tests passed');
