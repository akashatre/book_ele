const Card = ({ children }) => {
  return (
    <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-lg 
    border border-[#E8DFCA]">
      {children}
    </div>
  );
};

export default Card;
