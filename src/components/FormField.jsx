import { cloneElement } from 'react';

export default function FormField({ name, label, error, children }) {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      {cloneElement(children, {
        id: name, name,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? name + '-error' : undefined,
      })}
      {error && <span id={name + '-error'} className="field-error">{error}</span>}
    </div>
  );
}
