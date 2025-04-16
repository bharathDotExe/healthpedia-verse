
import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, MessageSquare, ThumbsUp, Zap, AlertCircle, HelpCircle } from "lucide-react";

const ChatAssistantPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <section className="py-16 px-4 bg-gradient-to-b from-white to-blue-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-medico-800 mb-4">Medical Chat Assistant</h1>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our AI-powered medical chatbot is designed to provide general health information 
                and answer common medical questions. It's available 24/7 to help you understand 
                health topics better.
              </p>
            </div>
            
            <div className="max-w-3xl mx-auto">
              <Card className="shadow-lg border-blue-100 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-medico-50 to-blue-50 border-b">
                  <div className="flex items-center gap-2">
                    <Bot className="h-6 w-6 text-medico-600" />
                    <CardTitle>MediBot Assistant</CardTitle>
                  </div>
                  <CardDescription>
                    Your AI health companion for reliable medical information
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="w-full md:w-1/2 animate-fade-in">
                      <div className="bg-gray-100 rounded-xl p-6 h-[300px] overflow-y-auto relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <MessageSquare className="h-16 w-16 text-medico-200 mx-auto mb-4" />
                            <p className="text-gray-500">
                              The chat interface is available from any page via the chat button in the bottom right corner
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="w-full md:w-1/2 space-y-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
                      <h3 className="text-xl font-bold text-medico-800">How MediBot Can Help You</h3>
                      
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <div className="bg-medico-100 p-2 rounded-full">
                            <ThumbsUp className="h-5 w-5 text-medico-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">General Health Information</h4>
                            <p className="text-sm text-gray-600">Access reliable information about common health conditions and symptoms</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3">
                          <div className="bg-medico-100 p-2 rounded-full">
                            <Zap className="h-5 w-5 text-medico-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">Quick Answers</h4>
                            <p className="text-sm text-gray-600">Get immediate responses to your health-related questions</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-3">
                          <div className="bg-medico-100 p-2 rounded-full">
                            <HelpCircle className="h-5 w-5 text-medico-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">Guidance</h4>
                            <p className="text-sm text-gray-600">Receive suggestions on when to seek professional medical advice</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-4 text-sm">
                        <div className="flex items-start gap-2">
                          <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                          <p className="text-yellow-800">
                            MediBot provides general information only and is not a substitute for professional medical advice, diagnosis, or treatment.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default ChatAssistantPage;
