# calmBoard

- Small CommonJS helpers for task boards. No dependencies.
- Requires Node.js 18+.
- Author: David Setiawan (Sukabumi).
- Run tests: `node test.js`. Tests use no files, clocks, or randomness.

```js
const { groupTasks, moveTask } = require('./index.js');

const tasks = [{ id: 'notes', title: 'Write notes' }];
const updated = moveTask(tasks, 'notes', 'doing');
console.log(groupTasks(updated));
```

- `groupTasks(tasks = [])`: returns `todo`, `doing`, and `done` arrays.
- `moveTask(tasks, id, status)`: returns a new task array; throws for unknown IDs.
- Tasks need unique, nonempty string IDs and nonempty titles.
- Missing status defaults to `todo`; invalid statuses throw.
- Input order is preserved within columns. Inputs are not mutated.
- Task copies are shallow; nested metadata remains shared.
