export const severities = ['Low', 'Medium', 'High'];
export const statuses = ['Open', 'In progress', 'Resolved'];
export const storageKey = 'bugtrack:v1';

export function readTracker(storage, starterBugs) {
  const stored = storage.getItem(storageKey);
  return stored === null
    ? { bugs: starterBugs, nextNumber: starterBugs.length + 1 }
    : JSON.parse(stored);
}

export function validateBug(draft, editing) {
  const fields = {
    title: draft.title.trim(),
    description: draft.description.trim(),
    severity: draft.severity,
    status: editing ? draft.status : 'Open',
  };
  const errors = {};

  if (fields.title.length < 1 || fields.title.length > 100) {
    errors.title = 'Enter a title between 1 and 100 characters.';
  }
  if (fields.description.length < 1 || fields.description.length > 500) {
    errors.description = 'Enter a description between 1 and 500 characters.';
  }
  if (!severities.includes(fields.severity)) {
    errors.severity = 'Choose Low, Medium, or High.';
  }
  if (!statuses.includes(fields.status)) {
    errors.status = 'Choose a valid status.';
  }

  return { fields, errors };
}

export function saveBug(tracker, fields, id, now = new Date()) {
  if (id) {
    if (!tracker.bugs.some((bug) => bug.id === id)) {
      throw new Error('This bug was deleted. Close the form and refresh your selection.');
    }
    return {
      ...tracker,
      bugs: tracker.bugs.map((bug) => bug.id === id
        ? { ...fields, id: bug.id, createdAt: bug.createdAt }
        : bug),
    };
  }

  const newBug = {
    ...fields,
    id: 'BUG-' + String(tracker.nextNumber).padStart(3, '0'),
    status: 'Open',
    createdAt: now.toISOString(),
  };
  return { bugs: [newBug, ...tracker.bugs], nextNumber: tracker.nextNumber + 1 };
}

export function filterBugs(bugs, { query, severity, status }) {
  const search = query.trim().toLowerCase();
  return bugs.filter((bug) =>
    bug.title.toLowerCase().includes(search) &&
    (!severity || bug.severity === severity) &&
    (!status || bug.status === status)
  );
}

export function countBugs(bugs) {
  const counts = { Total: bugs.length, Open: 0, 'In progress': 0, Resolved: 0 };
  for (const bug of bugs) counts[bug.status]++;
  return counts;
}
