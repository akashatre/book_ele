import { Link } from "react-router-dom";
import { User, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { itemVariants } from "../../components/common/Animation";   

const ChatList = ({ chats, selectedChatId, onSelectChat }) => {
  return (
    <div className="w-full md:w-1/3 lg:w-1/4 bg-white border-r border-[#CBDCEB] h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-[#CBDCEB] flex justify-between items-center">
        <h2 className="text-2xl font-bold text-[#345B87]">Chats</h2>
        <motion.a 
          href="/electrician/profile" 
        //   onClick={(e) => e.preventDefault()}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <User className="text-[#345B87] cursor-pointer" />
        </motion.a>
      </div>
      
      {/* Search Bar */}
      <div className="p-3">
        <div className="relative focus-within:ring-2 focus-within:ring-[#6D94C5] focus-within:border-transparent border border-[#CBDCEB] rounded-lg transition-all">
          <input 
            type="text"
            placeholder="Search chats..."
            className="w-full bg-[#F5EFE6]/70 rounded-lg pl-10 pr-4 py-2 text-sm text-[#345B87] outline-none"
          />
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6D94C5]" />
        </div>
      </div>
      
      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        <AnimatePresence>
          {chats.map((chat) => (
            <motion.div
              key={chat.id}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => onSelectChat(chat.id)}
              className={`flex items-center gap-3 p-4 cursor-pointer border-b border-[#F5EFE6] relative transition-colors`}
              whileHover={{ backgroundColor: '#F5EFE6' }}
            >
              {/* Sliding background for selection */}
              {selectedChatId === chat.id && (
                <motion.div 
                  className="absolute inset-0 bg-[#E8DFCA]" 
                  layoutId="selectedChat"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
              
              {/* Avatar with Status */}
              <div className="relative z-10 flex-shrink-0">
                <img
                  src={chat.avatar}
                  alt={chat.clientName}
                  className="w-12 h-12 rounded-full border border-[#CBDCEB]"
                />
                <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                  chat.status === 'Online' ? 'bg-green-500' : 'bg-gray-400'
                }`}></span>
              </div>
              
              {/* Text Info */}
              <div className="flex-1 min-w-0 z-10">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-[#345B87] truncate">{chat.clientName}</h3>
                  <span className="text-xs text-[#4C5A69] flex-shrink-0">{chat.lastMessageTime}</span>
                </div>
                <p className="text-sm text-[#4C5A69] truncate">{chat.lastMessage}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
export default ChatList;