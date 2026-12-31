import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { severities, statuses, validateBug } from './bugs.js';

export default function BugDialog({ action, onClose, onSave, onDelete }) {
  const { mode, bug } = action;
  const deleting = mode === 'delete';
  const editing = mode === 'edit';
  const title = deleting ? 'Delete bug?' : editing ? 'Edit bug' : 'Report a bug';
  const [draft, setDraft] = useState(() => bug ?? {
    title: '', description: '', severity: '', status: 'Open',
  });
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState('');
  const dialog = useRef(null);
  const firstControl = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    firstControl.current.focus();
    return () => element.close();
  }, []);

  function change(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setSaveError('');
  }

  function submit(event) {
    event.preventDefault();
    if (deleting) {
      setSaveError(onDelete(bug.id));
      return;
    }

    const result = validateBug(draft, editing);
    setErrors(result.errors);
    const firstError = Object.keys(result.errors)[0];
    if (firstError) {
      event.currentTarget.elements.namedItem(firstError).focus();
      return;
    }
    setSaveError(onSave(result.fields, bug?.id));
  }

  function errorProps(name) {
    return {
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
    };
  }

  function fieldError(name) {
    return errors[name] && <span className="field-error" id={`${name}-error`}>{errors[name]}</span>;
  }

  return (
    <dialog ref={dialog} aria-labelledby="dialog-title"
      aria-describedby={deleting ? 'delete-copy' : undefined}
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <form onSubmit={submit} noValidate>
        <div className="dialog-header">
          <div>
            {deleting && <span className="delete-icon"><AlertTriangle size={22} aria-hidden="true" /></span>}
            <h2 id="dialog-title">{title}</h2>
            {editing && <p className="dialog-meta">{bug.id}</p>}
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close dialog">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="dialog-body">
          {deleting ? (
            <p id="delete-copy">Delete <strong>{bug.title}</strong>? This action is permanent.</p>
          ) : (
            <>
              <label htmlFor="bug-title">Title <span>{draft.title.length}/100 characters</span></label>
              <input id="bug-title" ref={firstControl} name="title" value={draft.title}
                onChange={change} required {...errorProps('title')} />
              {fieldError('title')}
              <label htmlFor="bug-description">Description <span>{draft.description.length}/500 characters</span></label>
              <textarea id="bug-description" name="description" value={draft.description}
                onChange={change} rows={4} required {...errorProps('description')} />
              {fieldError('description')}
              <label htmlFor="bug-severity">Severity</label>
              <select id="bug-severity" name="severity" value={draft.severity} onChange={change}
                required {...errorProps('severity')}>
                <option value="">Choose a severity</option>
                {severities.map((severity) => <option key={severity}>{severity}</option>)}
              </select>
              {fieldError('severity')}
              {editing && <>
                <label htmlFor="bug-status">Status</label>
                <select id="bug-status" name="status" value={draft.status} onChange={change}
                  required {...errorProps('status')}>
                  {statuses.map((status) => <option key={status}>{status}</option>)}
                </select>
                {fieldError('status')}
              </>}
            </>
          )}
          {saveError && <p role="alert" className="field-error">{saveError}</p>}
        </div>
        <div className="dialog-actions">
          <button type="button" className="secondary-button" ref={deleting ? firstControl : null}
            onClick={onClose}>Cancel</button>
          <button type="submit" className={deleting ? 'danger-button' : 'primary-button'}>
            {deleting ? 'Delete bug' : editing ? 'Save changes' : 'Create bug'}
          </button>
        </div>
      </form>
    </dialog>
  );
}
