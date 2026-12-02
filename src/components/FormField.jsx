// One labelled form field: label, the input itself (passed as children),
// and either an error message or a hint underneath.
// The ids it builds are used by the input's aria-describedby, so screen readers
// read the error or hint together with the field.
export function fieldIds(id) {
  return { errorId: `${id}-error`, hintId: `${id}-hint` };
}

function FormField({ id, label, required = false, error, hint, children }) {
  const { errorId, hintId } = fieldIds(id);

  return (
    <div className={`field${error ? ' field--invalid' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {required && (
          <span className="field__required" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>

      {children}

      {error ? (
        <p id={errorId} className="field__error" role="alert">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="field__hint">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export default FormField;
