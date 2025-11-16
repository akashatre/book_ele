import { useState } from "react";
import { Send, ArrowLeft, Image, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const ClientChat = () => {
  const [message, setMessage] = useState("");

  const messages = [
    { id: 1, sender: "electrician", text: "Hello! How can I help you today?" },
    { id: 2, sender: "client", text: "My fan is not working properly." },
    { id: 3, sender: "electrician", text: "I can come today at 5 PM. Does that work?" },
  ];

  return (
    <div className="min-h-screen bg-[#F5EFE6] flex flex-col">

      {/* HEADER */}
      <div className="flex items-center gap-3 bg-white p-4 shadow-sm border-b border-[#CBDCEB]">
        <Link to="/client/dashboard">
          <ArrowLeft className="text-[#345B87]" size={22} />
        </Link>

        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/50"
            alt="electrician"
            className="w-10 h-10 rounded-full border border-[#CBDCEB]"
          />
          <div>
            <h3 className="font-bold text-[#345B87] text-sm">Rohan Electricals</h3>
            <p className="text-xs text-green-600">Online</p>
          </div>
        </div>

        <div className="ml-auto flex gap-3">
          <Phone size={20} className="text-[#345B87] cursor-pointer" />
        </div>
      </div>

      {/* CHAT WINDOW */}
      <div className="flex-1 px-4 py-3 overflow-y-auto space-y-3">

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.sender === "client" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-2 rounded-xl max-w-[70%] text-sm ${
                msg.sender === "client"
                  ? "bg-[#6D94C5] text-white"
                  : "bg-white border border-[#CBDCEB] text-[#345B87]"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

      </div>

      {/* MESSAGE INPUT BOX */}
      <div className="p-4 bg-white border-t border-[#CBDCEB] flex items-center gap-3">

        <label className="cursor-pointer">
          <Image className="text-[#345B87]" size={22} />
          <input type="file" className="hidden" />
        </label>

        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 px-4 py-2 bg-[#F5EFE6]/50 border border-[#CBDCEB] rounded-lg 
          outline-none text-sm text-[#345B87] focus:ring-2 focus:ring-[#6D94C5]"
        />

        <button className="bg-[#6D94C5] p-2 rounded-lg text-white hover:bg-[#345B87] transition">
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default ClientChat;
