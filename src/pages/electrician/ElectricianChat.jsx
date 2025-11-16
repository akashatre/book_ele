import { useState } from "react";
import { Send, ArrowLeft, Image, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { mockChats, mockMessages } from "./data";
import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";
const ElectricianChat = () => {
  const [chats, setChats] = useState(mockChats);
  const [messages, setMessages] = useState(mockMessages);
  const [selectedChatId, setSelectedChatId] = useState(mockChats[0]?.id || null);

  const handleSelectChat = (id) => {
    setSelectedChatId(id);
  };
  
  const handleSendMessage = (chatId, text) => {
    const newMessage = {
      id: Date.now(),
      sender: "electrician",
      text: text,
    };
    
    // Update the messages state
    setMessages(prevMessages => ({
      ...prevMessages,
      [chatId]: [...(prevMessages[chatId] || []), newMessage]
    }));
    
    // Update the last message in the chat list
    setChats(prevChats => 
      prevChats.map(chat => 
        chat.id === chatId ? { ...chat, lastMessage: text, lastMessageTime: "Just now" } : chat
      )
    );
  };
  
  const selectedChat = chats.find(c => c.id === selectedChatId);
  const selectedMessages = messages[selectedChatId] || [];

  return (
    <div className="h-screen w-screen bg-[#F5EFE6] flex">
      {/* Desktop Layout */}
      <div className="hidden md:flex w-full h-full">
        <ChatList 
          chats={chats}
          selectedChatId={selectedChatId}
          onSelectChat={handleSelectChat}
        />
        {selectedChat ? (
          <ChatWindow 
            chat={selectedChat}
            messages={selectedMessages}
            onSendMessage={handleSendMessage}
            onBack={() => {}} // No back button on desktop
          />
        ) : (
          <div className="w-2/3 h-full flex items-center justify-center text-[#4C5A69]">
            Select a chat to start messaging
          </div>
        )}
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden w-full h-full">
        <AnimatePresence mode="wait">
          {!selectedChat ? (
            <motion.div
              key="list"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              <ChatList 
                chats={chats}
                selectedChatId={selectedChatId}
                onSelectChat={handleSelectChat}
              />
            </motion.div>
          ) : (
            <motion.div
              key="window"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              <ChatWindow 
                chat={selectedChat}
                messages={selectedMessages}
                onSendMessage={handleSendMessage}
                onBack={() => setSelectedChatId(null)} // Mobile back button
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ElectricianChat;

