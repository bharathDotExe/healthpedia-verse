
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import MedicalIllustration from "@/components/home/MedicalIllustration";
import MedicalChatbot from "@/components/chatbot/MedicalChatbot";
import { Activity, Heart, Pill, Stethoscope, CheckCircle, ArrowRight, MessageSquare } from "lucide-react";
import InfoCard from "@/components/ui/InfoCard";
import { Button } from "@/components/ui/button";

const Index = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        
        {/* Medical Illustration Section */}
        <section className="py-12 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="w-full md:w-1/2 animate-fade-in">
                <h2 className="text-3xl font-bold mb-4 text-medico-800">Your Personal Health Companion</h2>
                <p className="text-gray-600 mb-6">
                  Access reliable medical information, check your symptoms, and learn about different health conditions
                  all in one place. Our tools are designed to help you make informed decisions about your health.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-green-500 h-5 w-5 flex-shrink-0" />
                    <span>Expert-reviewed health content</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-green-500 h-5 w-5 flex-shrink-0" />
                    <span>Interactive symptom checker</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-green-500 h-5 w-5 flex-shrink-0" />
                    <span>Comprehensive medical database</span>
                  </div>
                </div>
                
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button 
                    className="bg-medico-600 hover:bg-medico-700 transition-colors duration-300"
                    onClick={() => navigate("/symptom-checker")}
                  >
                    Try Symptom Checker
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-medico-200 text-medico-700 hover:bg-medico-50"
                    onClick={() => navigate("/chat-assistant")}
                  >
                    Learn About MediBot
                  </Button>
                </div>
              </div>
              
              <div className="w-full md:w-1/2">
                <MedicalIllustration />
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-12 right-0 w-64 h-64 bg-blue-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
          <div className="absolute bottom-12 left-0 w-80 h-80 bg-green-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
        </section>
        
        <Categories />
        
        {/* Tools Section */}
        <section className="py-16 bg-gradient-to-b from-white to-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl font-bold mb-4">Interactive Health Tools</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our interactive tools can help you understand your health better and provide guidance when you need it.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in overflow-hidden" style={{ animationDelay: "0.2s" }}>
                <div className="h-48 bg-gradient-to-r from-blue-400 to-medico-500 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
                      <Stethoscope size={40} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">Symptom Checker</h3>
                    <p className="text-sm text-white/80">Identify possible conditions based on your symptoms</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">
                    Our symptom checker analyzes your symptoms and provides information about possible conditions. 
                    Simply enter your symptoms and get instant feedback.
                  </p>
                  <Button 
                    className="w-full bg-medico-600 hover:bg-medico-700 group-hover:translate-y-0 translate-y-1 transition-all"
                    onClick={() => navigate("/symptom-checker")}
                  >
                    Check Symptoms
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
              
              <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in overflow-hidden" style={{ animationDelay: "0.4s" }}>
                <div className="h-48 bg-gradient-to-r from-purple-400 to-pink-500 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
                      <MessageSquare size={40} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">MediBot Assistant</h3>
                    <p className="text-sm text-white/80">Get answers to your health questions</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">
                    Our AI-powered chatbot can answer general health questions, provide information about conditions, 
                    and help you navigate our health resources.
                  </p>
                  <Button 
                    className="w-full bg-purple-600 hover:bg-purple-700 group-hover:translate-y-0 translate-y-1 transition-all"
                    onClick={() => navigate("/chat-assistant")}
                  >
                    Ask MediBot
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Featured Section */}
        <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Featured Health Topics</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Stay informed about important health issues with our expert-reviewed content.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <InfoCard 
                title="Understanding Diabetes"
                description="Learn about the different types of diabetes, risk factors, and management strategies for this common metabolic disorder."
                icon={<Activity size={24} />}
                link="/details/disease/diabetes"
              />
              
              <InfoCard 
                title="Heart Health Basics"
                description="Discover essential information about maintaining a healthy heart, recognizing warning signs, and preventive measures."
                icon={<Heart size={24} />}
                link="/details/disease/hypertension"
              />
              
              <InfoCard 
                title="Common Medications Guide"
                description="Get familiar with frequently prescribed medications, their purposes, and important safety information."
                icon={<Pill size={24} />}
                link="/medications"
              />
              
              <InfoCard 
                title="Seasonal Virus Protection"
                description="Stay protected against seasonal viruses with up-to-date information on prevention, symptoms, and treatments."
                icon={<Stethoscope size={24} />}
                link="/viruses"
              />
            </div>
          </div>
        </section>
        
        {/* Call to Action Section */}
        <section className="py-20 bg-medico-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Your Health Knowledge Journey Starts Here</h2>
            <p className="text-medico-100 max-w-2xl mx-auto mb-8">
              Explore our comprehensive resources to make informed decisions about your health and well-being.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a 
                href="/diseases" 
                className="px-6 py-3 bg-white text-medico-700 font-medium rounded-full hover:bg-medico-50 transition-colors duration-300"
              >
                Explore Diseases
              </a>
              <a 
                href="/medications" 
                className="px-6 py-3 bg-transparent border border-white text-white font-medium rounded-full hover:bg-white/10 transition-colors duration-300"
              >
                Browse Medications
              </a>
            </div>
          </div>
        </section>
      </main>
      
      {/* Chatbot component */}
      <MedicalChatbot />
      
      <Footer />
    </div>
  );
};

export default Index;
