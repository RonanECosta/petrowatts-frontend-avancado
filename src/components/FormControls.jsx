export function FormField({ label, error, children, hint }) {
    return <label className="form-field"><span>{label}</span>{hint && <small>{hint}</small>}{children}{error && <strong className="field-error">{error}</strong>}</label>;
}
export function ProgressIndicator({ value }) {
    return <div className="progress-indicator" aria-label={`${value}%`}><span style={{ width: `${value}%` }} /></div>;
}
