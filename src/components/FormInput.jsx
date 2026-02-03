function FormInput({ label, value, onChange }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input value={value} onChange={onChange} />
    </div>
  );
}

export default FormInput;
