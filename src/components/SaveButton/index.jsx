import './save-button.style.css';

export function SaveButton({ children, className = '', ...props }) {
  return (
    <button
      className={`save-button ${className}`.trim()}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
