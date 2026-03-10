export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  fullWidth = true,
  onClick,
  disabled,
}) {
  const variantClass =
    variant === 'secondary' ? 'button-secondary' : 'button-primary'

  return (
    <button
      type={type}
      className={`button ${variantClass} ${fullWidth ? 'button-fullwidth' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
