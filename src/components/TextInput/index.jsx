import './text-input.style.css';

export function TextInput({ className = '', placeholder, ...props }) {
  return (
    <input
      className={`text-input ${className}`.trim()}
      type="text"
      placeholder={placeholder}
      aria-label={placeholder}
      {...props}
    />
  );
}
