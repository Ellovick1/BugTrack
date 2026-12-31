import { useEffect, useRef, useState } from 'react';
import {
  Bug, CheckCircle2, CircleDot, Clock3, Database, LayoutGrid, ListFilter,
  Pencil, Plus, Search, Trash2,
} from 'lucide-react';
import starterBugs from '../bugtrack-starter-data.json';
import BugDialog from './BugDialog.jsx';
import { countBugs, filterBugs, readTracker, saveBug, severities, statuses, storageKey } from './bugs.js';

const emptyFilters = { query: '', severity: '', status: '' };
const starterTracker = { bugs: starterBugs, nextNumber: starterBugs.length + 1 };
const metrics = [
  { label: 'Total', title: 'Total bugs', icon: Bug, tone: 'blue' },
  { label: 'Open', title: 'Open', icon: CircleDot, tone: 'orange' },
  { label: 'In progress', title: 'In progress', icon: Clock3, tone: 'purple' },
  { label: 'Resolved', title: 'Resolved', icon: CheckCircle2, tone: 'green' },
];
const formatDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

function loadTracker() {
  try {
    return { data: readTracker(window.localStorage, starterBugs), warning: '' };
  } catch {
    return {
      data: starterTracker,
      warning: 'Saved bugs could not be loaded. Sample bugs are shown. Check browser storage and reload before editing.',
    };
  }
}

function Badge({ value, type }) {
  return <span className={`badge ${type}-${value.toLowerCase().replace(' ', '-')}`}>
    <span aria-hidden="true" />{value}
  </span>;
}

export default function App() {
  const [{ data, warning }, setTracker] = useState(loadTracker);
  const [filters, setFilters] = useState(emptyFilters);
  const [action, setAction] = useState(null);
  const [notice, setNotice] = useState('');
  const actionTrigger = useRef(null);
  const reportButton = useRef(null);
  const counts = countBugs(data.bugs);
  const visibleBugs = filterBugs(data.bugs, filters);
  const hasFilters = Object.values(filters).some(Boolean);

  useEffect(() => {
    function syncStorage(event) {
      if (event.key === storageKey || event.key === null) setTracker(loadTracker());
    }
    window.addEventListener('storage', syncStorage);
    return () => window.removeEventListener('storage', syncStorage);
  }, []);

  function changeFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  function openDialog(event, mode, bug) {
    actionTrigger.current = event.currentTarget;
    setNotice('');
    setAction({ mode, bug });
  }

  function closeDialog() {
    setAction(null);
    requestAnimationFrame(() => (actionTrigger.current?.isConnected ? actionTrigger.current : reportButton.current)?.focus());
  }

  function updateTracker(update, message) {
    let current;
    try {
      current = readTracker(window.localStorage, starterBugs);
    } catch {
      return 'Saved bugs could not be read. Your changes were not saved.';
    }

    let next;
    try {
      next = update(current);
    } catch (error) {
      return error.message;
    }

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      return 'Changes could not be saved. Check that browser storage is available and try again.';
    }

    setTracker({ data: next, warning: '' });
    closeDialog();
    setNotice(message);
    return '';
  }

  return (
    <div className="shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark"><Bug size={23} aria-hidden="true" /></span>
          <span>BugTrack<small>Issue tracker</small></span>
        </div>
        <nav aria-label="Bug views" className="side-nav">
          <p>Bug views</p>
          {metrics.map(({ label, icon: Icon }) => {
            const active = (filters.status || 'Total') === label;
            return <button key={label} type="button" aria-pressed={active}
              onClick={() => changeFilter('status', label === 'Total' ? '' : label)}>
              {label === 'Total' ? <LayoutGrid size={17} aria-hidden="true" /> : <Icon size={17} aria-hidden="true" />}
              <span>{label === 'Total' ? 'All bugs' : label}</span><small>{counts[label]}</small>
            </button>;
          })}
        </nav>
        <div className="sidebar-footer"><Database size={16} aria-hidden="true" /> Browser storage</div>
      </aside>
      <main id="main" tabIndex={-1}>
        <div className="workspace">
          <header className="page-header">
            <div><p className="eyebrow">Workspace</p><h1>Bug overview</h1><p>Track, manage, and resolve bugs efficiently.</p></div>
            <button ref={reportButton} type="button" className="primary-button report-button"
              aria-label="Report bug"
              onClick={(event) => openDialog(event, 'create')}>
              <Plus size={19} aria-hidden="true" /> <span>New bug</span>
            </button>
          </header>
          {warning && <p role="alert" className="warning">{warning}</p>}
          <section className="metrics" aria-label="Bug metrics">
            {metrics.map(({ label, title, icon: Icon, tone }) => (
              <div className="metric" key={label}>
                <span className={`metric-icon ${tone}`}><Icon size={19} aria-hidden="true" /></span>
                <div><p>{title}</p><strong>{counts[label]}</strong></div>
              </div>
            ))}
          </section>
          <section className="register" aria-labelledby="register-title">
            <div className="register-heading">
              <span className="section-icon"><ListFilter size={19} aria-hidden="true" /></span>
              <h2 id="register-title">Bug register</h2>
            </div>
            <div className="filters" aria-label="Filter bugs" role="group">
              <div className="search-field">
                <label htmlFor="search" className="sr-only">Search by title</label>
                <Search size={18} aria-hidden="true" />
                <input id="search" type="search" placeholder="Search by title…" value={filters.query}
                  onChange={(event) => changeFilter('query', event.target.value)} />
              </div>
              <label className="sr-only" htmlFor="filter-severity">Filter by severity</label>
              <select id="filter-severity" value={filters.severity}
                onChange={(event) => changeFilter('severity', event.target.value)}>
                <option value="">All severities</option>
                {severities.map((severity) => <option key={severity}>{severity}</option>)}
              </select>
              <label className="sr-only" htmlFor="filter-status">Filter by status</label>
              <select id="filter-status" value={filters.status}
                onChange={(event) => changeFilter('status', event.target.value)}>
                <option value="">All statuses</option>
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
              {hasFilters && <button className="clear-button" type="button"
                onClick={() => { setFilters(emptyFilters); document.getElementById('search').focus(); }}>Clear filters</button>}
            </div>
            {visibleBugs.length > 0 ? (
              <table role="table" aria-labelledby="register-title">
                <thead role="rowgroup"><tr role="row">
                  <th scope="col" role="columnheader">Issue</th>
                  <th scope="col" role="columnheader">Severity</th>
                  <th scope="col" role="columnheader">Status</th>
                  <th scope="col" role="columnheader">Created</th>
                  <th scope="col" role="columnheader">Actions</th>
                </tr></thead>
                <tbody role="rowgroup">{visibleBugs.map((bug) => (
                  <tr key={bug.id} role="row">
                    <td className="issue" role="cell">
                      <span className="issue-id">{bug.id}</span>
                      <strong>{bug.title}</strong>
                      <p>{bug.description}</p>
                    </td>
                    <td role="cell"><Badge type="severity" value={bug.severity} /></td>
                    <td role="cell"><Badge type="status" value={bug.status} /></td>
                    <td role="cell" className="created"><time dateTime={bug.createdAt}>{formatDate.format(new Date(bug.createdAt))}</time></td>
                    <td role="cell" className="actions">
                      <button type="button" className="icon-button" aria-label={`Edit ${bug.id}`} title="Edit bug"
                        onClick={(event) => openDialog(event, 'edit', bug)}><Pencil size={16} aria-hidden="true" /></button>
                      <button type="button" className="icon-button delete-button" aria-label={`Delete ${bug.id}`} title="Delete bug"
                        onClick={(event) => openDialog(event, 'delete', bug)}><Trash2 size={16} aria-hidden="true" /></button>
                    </td>
                  </tr>
                ))}</tbody>
              </table>
            ) : (
              <div className="empty">
                <span className="section-icon"><Search size={21} aria-hidden="true" /></span>
                <h3>{hasFilters ? 'No matching bugs' : 'No bugs yet'}</h3>
                <p>{hasFilters ? 'Try a different title or clear your filters.' : 'Use Report bug to create your first record.'}</p>
              </div>
            )}
            <p className="register-footer" role="status">Showing {visibleBugs.length} of {data.bugs.length} {data.bugs.length === 1 ? 'bug' : 'bugs'}</p>
          </section>
          {notice && <p className="toast" role="status"><CheckCircle2 size={18} aria-hidden="true" />{notice}</p>}
        </div>
      </main>
      {action && <BugDialog action={action} onClose={closeDialog}
        onSave={(fields, id) => updateTracker(
          (tracker) => saveBug(tracker, fields, id), id ? 'Bug updated.' : 'Bug reported.',
        )}
        onDelete={(id) => updateTracker(
          (tracker) => ({ ...tracker, bugs: tracker.bugs.filter((bug) => bug.id !== id) }), 'Bug deleted.',
        )} />}
    </div>
  );
}
