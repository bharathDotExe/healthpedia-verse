
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import Doctor3DModel from "@/components/chatbot/Doctor3DModel";

interface DoctorChatButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

const DoctorChatButton = ({ onClick, isOpen }: DoctorChatButtonProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full shadow-lg transition-all duration-300 ${
        isOpen ? "w-12 h-12 bg-gray-500 rotate-45" : "w-16 h-16 bg-medico-600 hover:bg-medico-700"
      }`}
      aria-label={isOpen ? "Close chat" : "Open chat"}
    >
      {isOpen ? (
        <span className="text-white text-xl font-bold">×</span>
      ) : (
        <div className="relative w-full h-full">
          <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
            <Doctor3DModel size={64} />
          </div>
          <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <MessageCircle className="text-white" size={24} />
          </div>
        </div>
      )}
    </button>
  );
};

export default DoctorChatButton;
