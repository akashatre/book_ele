const Button = ({ title, onClick, type = "button", filled = true }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full py-3 rounded-lg font-semibold transition 
        ${filled 
          ? "bg-[#6D94C5] text-white hover:bg-[#345B87]" 
          : "bg-[#CBDCEB] text-[#345B87] hover:bg-[#B3CDE2]"
        }`}
    >
      {title}
    </button>
  );
};

export default Button;
