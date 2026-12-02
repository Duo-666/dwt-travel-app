import { useRef, useState } from 'react';
import { fieldIds } from '../components/FormField.jsx';

// Custom hook with everything a form needs, shared by the journey and place forms:
//   - controlled values (React state is the single source of truth)
//   - validation, worked out from the current values on every render
//   - errors shown only after a field is left ("touched") or Save is pressed
//   - focus moved to the first invalid field on Save
//   - "saving" and "save failed" states
//
// Options:
//   initialValues - starting values for every field
//   validate      - function(values) -> { field: 'error message' }
//   onSubmit      - async function(values) that saves the data
//   fieldOrder    - field names in screen order (to find the first error)
//   idPrefix      - prefix for input ids, e.g. 'trip' -> 'trip-name'
function useForm({ initialValues, validate, onSubmit, fieldOrder, idPrefix }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const formRef = useRef(null);

  const errors = validate(values);
  const errorFor = (field) => (touched[field] || submitted ? errors[field] : undefined);

  // Change one field from code (used later for GPS coordinates and photos)
  function setValue(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function handleChange(event) {
    setValue(event.target.name, event.target.value);
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setSubmitted(true);
    setSaveError('');

    const firstInvalid = fieldOrder.find((field) => errors[field]);
    if (firstInvalid) {
      // Move the keyboard / screen reader to the first problem
      formRef.current?.elements[firstInvalid]?.focus();
      return;
    }

    setSaving(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setSaveError(err.message || 'Something went wrong while saving. Try again.');
      setSaving(false);
    }
  }

  // Props shared by every input: value, handlers and accessibility links
  function inputProps(field) {
    const id = `${idPrefix}-${field}`;
    const { errorId, hintId } = fieldIds(id);
    const error = errorFor(field);
    return {
      id,
      name: field,
      value: values[field],
      onChange: handleChange,
      onBlur: handleBlur,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? errorId : hintId,
    };
  }

  return { values, setValue, errorFor, inputProps, handleSubmit, saving, saveError, formRef };
}

export default useForm;
