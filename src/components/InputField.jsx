export default function InputField({
  label,
  required,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
}) {
  return (
    <div className="field-group">
      <label className="field-label" htmlFor={name}>
        {label}
        {required && <span className="required">*</span>}
      </label>
      <input
        id={name}
        name={name}
        className="text-input"
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  )
}
