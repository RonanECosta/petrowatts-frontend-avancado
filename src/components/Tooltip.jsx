export default function Tooltip({ text, children }) {
  return <span className="tooltip-wrap">{children}<span className="tooltip" role="tooltip">{text}</span></span>;
}
