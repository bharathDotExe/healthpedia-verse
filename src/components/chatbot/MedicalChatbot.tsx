
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Send, User, Bot, ArrowUp, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { searchMedicalData } from "@/lib/data";

type Message = {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
};

// Simple medical responses for common questions
const COMMON_RESPONSES: Record<string, string> = {
  "headache": "Headaches can be caused by various factors including stress, dehydration, lack of sleep, or underlying medical conditions. Try resting, staying hydrated, and taking over-the-counter pain relievers if needed. If headaches are severe or persistent, consult a healthcare provider.",
  "fever": "Fever is often a sign that your body is fighting an infection. Rest, stay hydrated, and take fever-reducing medication if needed. If fever is high (above 103°F/39.4°C), persists for more than three days, or is accompanied by severe symptoms, seek medical attention.",
  "cold": "Common colds are viral infections affecting the upper respiratory tract. Treatment focuses on relieving symptoms: rest, staying hydrated, using over-the-counter remedies, and allowing the body to fight the infection. Most colds resolve within 7-10 days.",
  "flu": "Influenza symptoms include fever, body aches, fatigue, and respiratory symptoms. Rest, fluids, and over-the-counter medications can help manage symptoms. Antiviral medications may be prescribed if diagnosed early. Annual vaccination is the best prevention.",
  "covid": "COVID-19 symptoms vary but may include fever, cough, fatigue, loss of taste/smell, and breathing difficulties. If you suspect you have COVID-19, get tested, isolate yourself, and monitor symptoms. Seek immediate medical attention if experiencing severe symptoms like difficulty breathing.",
  "diabetes": "Diabetes is a chronic condition affecting how your body processes blood sugar. Management includes monitoring blood glucose, maintaining a healthy diet, regular exercise, and possibly medication or insulin therapy. Regular check-ups with healthcare providers are essential.",
  "hypertension": "Hypertension (high blood pressure) often has no symptoms but can lead to serious health problems. Management includes regular monitoring, maintaining a healthy weight, limiting sodium, regular exercise, reducing stress, avoiding tobacco, limiting alcohol, and possibly medication.",
};

// Initial greeting message
const initialMessages: Message[] = [
  {
    id: 1,
    text: "Hello! I'm MediBot, your medical assistant. I can provide general health information. What would you like to know?",
    sender: "bot",
    timestamp: new Date(),
  },
];

const MedicalChatbot = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (input.trim() === "") return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: "user",
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Process query and generate response
    setTimeout(() => {
      const botResponse = generateResponse(input.trim().toLowerCase());
      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  const generateResponse = (query: string): string => {
    // Check for common questions in our database
    for (const [keyword, response] of Object.entries(COMMON_RESPONSES)) {
      if (query.includes(keyword)) {
        return response;
      }
    }

    // Search in our medical database
    const searchResults = searchMedicalData(query);
    
    if (searchResults.totalResults > 0) {
      let response = "Based on your query, I found some relevant information:\n\n";
      
      if (searchResults.diseases.length > 0) {
        const disease = searchResults.diseases[0];
        response += `About ${disease.name}: ${disease.description.substring(0, 150)}...\n\n`;
      }
      
      if (searchResults.medications.length > 0) {
        const medication = searchResults.medications[0];
        response += `About ${medication.name}: ${medication.description.substring(0, 150)}...\n\n`;
      }
      
      if (searchResults.viruses.length > 0) {
        const virus = searchResults.viruses[0];
        response += `About ${virus.name}: ${virus.description.substring(0, 150)}...\n\n`;
      }
      
      response += "You can check our database for more detailed information about specific conditions or medications.";
      
      return response;
    }

    // Default response when no match is found
    return "I don't have specific information about that. It's best to consult with a healthcare professional for personalized advice. You can also browse our database for information about common diseases, medications, and viruses.";
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button 
            className="h-14 w-14 rounded-full shadow-lg bg-medico-600 hover:bg-medico-700 transition-all duration-300 flex items-center justify-center"
            onClick={() => setIsOpen(true)}
          >
            <MessageSquare size={24} />
          </Button>
        </SheetTrigger>
        <SheetContent className="sm:max-w-[400px] p-0 flex flex-col h-[600px]">
          <SheetHeader className="p-4 border-b bg-gradient-to-r from-medico-50 to-blue-50">
            <div className="flex justify-between items-center">
              <SheetTitle className="flex items-center gap-2 text-medico-800">
                <Bot className="h-5 w-5 text-medico-600" />
                MediBot Assistant
              </SheetTitle>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </SheetHeader>
          
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.sender === "user"
                      ? "bg-medico-600 text-white rounded-tr-none"
                      : "bg-gray-100 text-gray-800 rounded-tl-none"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {message.sender === "bot" ? (
                      <Bot className="h-4 w-4" />
                    ) : (
                      <User className="h-4 w-4" />
                    )}
                    <span className="text-xs opacity-75">
                      {message.sender === "user" ? "You" : "MediBot"}
                    </span>
                  </div>
                  <div className="whitespace-pre-line">
                    {message.text}
                  </div>
                  <div className="text-xs opacity-50 text-right mt-1">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </CardContent>
          
          <CardFooter className="p-4 border-t">
            <div className="flex w-full items-center gap-2">
              <Input
                placeholder="Type your health question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1"
              />
              <Button
                className="bg-medico-600 hover:bg-medico-700"
                size="icon"
                onClick={handleSend}
                disabled={input.trim() === ""}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <div className="w-full text-xs text-gray-500 mt-2 text-center">
              For medical emergencies, please call emergency services immediately.
            </div>
          </CardFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MedicalChatbot;
