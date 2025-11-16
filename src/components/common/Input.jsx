const Input = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  error = "",
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {/* Label */}
      <label className="text-[#345B87] font-medium text-sm">{label}</label>

      {/* Input */}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-2 rounded-lg bg-white text-[#345B87]
          border 
          ${error ? "border-red-500 bg-red-50" : "border-[#CBDCEB]"}
          focus:outline-none focus:ring-2
          ${error ? "focus:ring-red-400" : "focus:ring-[#6D94C5]"}`}
      />

      {/* Error Message */}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default Input;
