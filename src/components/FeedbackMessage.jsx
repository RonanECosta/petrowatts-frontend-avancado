export default function FeedbackMessage({ type = 'info', title, message, onRetry }) {
    return (
        <div className={`feedback feedback-${type}`} role={type === 'error' ? 'alert' : 'status'}>
            {title && <strong>{title}</strong>}
            {message && <span>{message}</span>}
            {onRetry && <button type="button" onClick={onRetry}>Tentar novamente</button>}
        </div>
    );
}
