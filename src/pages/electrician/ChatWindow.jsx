import { useState, useRef, useEffect } from "react";
import { Send, ArrowLeft, Image, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { itemVariants } from "../../components/common/Animation";

const ChatWindow = ({ chat, messages, onSendMessage, onBack }) => {
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (message.trim() === "") return;
    onSendMessage(chat.id, message);
    setMessage("");
  };

  return (
    <div className="w-full md:w-2/3 lg:w-3/4 h-full flex flex-col bg-[#F5EFE6]">
      {/* HEADER */}
      <div className="flex items-center gap-3 bg-white p-4 shadow-sm border-b border-[#CBDCEB]">
        {/* Mobile Back Button */}
        <button onClick={onBack} className="md:hidden text-[#345B87]">
          <ArrowLeft size={22} />
        </button>

        <img
          src={chat.avatar}
          alt={chat.clientName}
          className="w-10 h-10 rounded-full border border-[#CBDCEB]"
        />
        <div>
          <h3 className="font-bold text-[#345B87] text-sm">
            {chat.clientName}
          </h3>
          <p
            className={`text-xs ${
              chat.status === "Online" ? "text-green-600" : "text-gray-500"
            }`}
          >
            {chat.status}
          </p>
        </div>
        <div className="ml-auto">
          {/* <Phone size={20} className="text-[#345B87] cursor-pointer" /> */}
        </div>
      </div>

      {/* CHAT MESSAGES */}
      <div className="flex-1 px-4 py-3 overflow-y-auto space-y-3">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className={`flex ${
                msg.sender === "electrician" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-xl shadow-sm max-w-[70%] text-sm ${
                  msg.sender === "electrician"
                    ? "bg-[#6D94C5] text-white rounded-br-none"
                    : "bg-white border border-[#CBDCEB] text-[#345B87] rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* INPUT BAR */}
      <div className="p-4 bg-white border-t border-[#CBDCEB] flex items-center gap-3">
        <label className="cursor-pointer">
          <Image className="text-[#6D94C5] hover:text-[#345B87]" size={22} />
          <input type="file" className="hidden" />
        </label>
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          className="flex-1 px-4 py-2 bg-[#F5EFE6]/50 border border-[#CBDCEB] 
            rounded-lg outline-none text-sm text-[#345B87] focus:ring-2 focus:ring-[#6D94C5]"
        />
        <motion.button
          onClick={handleSend}
          className="bg-[#6D94C5] p-2.5 rounded-lg text-white hover:bg-[#345B87] transition shadow"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Send size={18} />
        </motion.button>
      </div>
    </div>
  );
};
export default ChatWindow;
