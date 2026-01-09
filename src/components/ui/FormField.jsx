export default function FormField({ label, id, children, help }) {
  return (
    <div className="mb-3">
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}
      {children}
      {help && <div className="form-text">{help}</div>}
    </div>
  );
}
