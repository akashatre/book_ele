export const FormTextarea = ({ icon, ...props }) => {
  const Icon = icon;
  return (
    <div className="relative">
      <div className="absolute top-3 left-0 pl-3 flex items-center pointer-events-none">
        <Icon size={20} className="text-[#6D94C5]" />
      </div>
      <textarea
        {...props}
        rows={4}
        className="w-full p-3 pl-10 border border-[#CBDCEB] rounded-lg outline-none text-[#345B87] focus:ring-2 focus:ring-[#6D94C5] focus:border-transparent transition-all"
      />
    </div>
  );
}
