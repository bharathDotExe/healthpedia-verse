import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import AnimatedDoctor from "@/components/home/AnimatedDoctor";
import MedicalChatbot from "@/components/chatbot/MedicalChatbot";
import { Activity, Heart, Pill, Stethoscope, CheckCircle, ArrowRight, MessageSquare, Calculator, Newspaper, Lightbulb, Flame, Salad } from "lucide-react";
import InfoCard from "@/components/ui/InfoCard";
import { Button } from "@/components/ui/button";
import BMICalculator from "@/components/calculators/BMICalculator";
import HealthNews from "@/components/news/HealthNews";
import HealthTips from "@/components/tips/HealthTips";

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
        
        {/* Interactive Health Tools Section - Added right after Hero */}
        <section className="py-12 bg-gradient-to-b from-white to-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10 animate-fade-in">
              <h2 className="text-3xl font-bold mb-4">Interactive Health Tools</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our interactive tools can help you understand your health better and provide guidance when you need it.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in overflow-hidden" style={{ animationDelay: "0.2s" }}>
                <div className="h-36 bg-gradient-to-r from-blue-400 to-medico-500 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                      <Stethoscope size={32} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="text-lg font-bold">Symptom Checker</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-4 text-sm">
                    Identify possible conditions based on your symptoms.
                  </p>
                  <Button 
                    className="w-full bg-medico-600 hover:bg-medico-700 group-hover:translate-y-0 translate-y-1 transition-all text-sm h-9"
                    onClick={() => navigate("/symptom-checker")}
                  >
                    Check Symptoms
                    <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
              
              <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in overflow-hidden" style={{ animationDelay: "0.3s" }}>
                <div className="h-36 bg-gradient-to-r from-purple-400 to-pink-500 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                      <MessageSquare size={32} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="text-lg font-bold">MediBot Assistant</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-4 text-sm">
                    Get answers to your health questions instantly.
                  </p>
                  <Button 
                    className="w-full bg-purple-600 hover:bg-purple-700 group-hover:translate-y-0 translate-y-1 transition-all text-sm h-9"
                    onClick={() => navigate("/chat-assistant")}
                  >
                    Ask MediBot
                    <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
              
              <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in overflow-hidden" style={{ animationDelay: "0.4s" }}>
                <div className="h-36 bg-gradient-to-r from-green-400 to-teal-500 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                      <Calculator size={32} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="text-lg font-bold">BMI Calculator</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-4 text-sm">
                    Calculate your Body Mass Index to check your weight.
                  </p>
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700 group-hover:translate-y-0 translate-y-1 transition-all text-sm h-9"
                    onClick={() => navigate("/health-tools")}
                  >
                    Calculate BMI
                    <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
              
              <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in overflow-hidden" style={{ animationDelay: "0.5s" }}>
                <div className="h-36 bg-gradient-to-r from-orange-400 to-red-500 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                      <Flame size={32} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="text-lg font-bold">Calorie Tracker</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-4 text-sm">
                    Track your daily calorie intake for a healthy diet.
                  </p>
                  <Button 
                    className="w-full bg-orange-600 hover:bg-orange-700 group-hover:translate-y-0 translate-y-1 transition-all text-sm h-9"
                    onClick={() => navigate("/health-tools?tab=calories")}
                  >
                    Track Calories
                    <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-8">
              <Button 
                variant="outline" 
                className="border-medico-200 text-medico-700 hover:bg-medico-50"
                onClick={() => navigate("/health-tools")}
              >
                View All Health Tools
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
        
        {/* Medical Illustration Section - Modified to remove buttons */}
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
              </div>
              
              <div className="w-full md:w-1/2">
                <AnimatedDoctor />
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-12 right-0 w-64 h-64 bg-blue-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
          <div className="absolute bottom-12 left-0 w-80 h-80 bg-green-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
        </section>
        
        <Categories />
        
        {/* Tools Section - Keep this as it has different styling */}
        <section className="py-16 bg-gradient-to-b from-white to-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl font-bold mb-4">Interactive Health Tools</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our interactive tools can help you understand your health better and provide guidance when you need it.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in overflow-hidden" style={{ animationDelay: "0.2s" }}>
                <div className="h-36 bg-gradient-to-r from-blue-400 to-medico-500 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                      <Stethoscope size={32} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="text-lg font-bold">Symptom Checker</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-4 text-sm">
                    Identify possible conditions based on your symptoms.
                  </p>
                  <Button 
                    className="w-full bg-medico-600 hover:bg-medico-700 group-hover:translate-y-0 translate-y-1 transition-all text-sm h-9"
                    onClick={() => navigate("/symptom-checker")}
                  >
                    Check Symptoms
                    <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
              
              <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in overflow-hidden" style={{ animationDelay: "0.3s" }}>
                <div className="h-36 bg-gradient-to-r from-purple-400 to-pink-500 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                      <MessageSquare size={32} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="text-lg font-bold">MediBot Assistant</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-4 text-sm">
                    Get answers to your health questions instantly.
                  </p>
                  <Button 
                    className="w-full bg-purple-600 hover:bg-purple-700 group-hover:translate-y-0 translate-y-1 transition-all text-sm h-9"
                    onClick={() => navigate("/chat-assistant")}
                  >
                    Ask MediBot
                    <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
              
              <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in overflow-hidden" style={{ animationDelay: "0.4s" }}>
                <div className="h-36 bg-gradient-to-r from-green-400 to-teal-500 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                      <Calculator size={32} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="text-lg font-bold">BMI Calculator</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-4 text-sm">
                    Calculate your Body Mass Index to check your weight.
                  </p>
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700 group-hover:translate-y-0 translate-y-1 transition-all text-sm h-9"
                    onClick={() => navigate("/health-tools")}
                  >
                    Calculate BMI
                    <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
              
              <div className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in overflow-hidden" style={{ animationDelay: "0.5s" }}>
                <div className="h-36 bg-gradient-to-r from-orange-400 to-red-500 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                      <Flame size={32} className="text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="text-lg font-bold">Calorie Tracker</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-4 text-sm">
                    Track your daily calorie intake for a healthy diet.
                  </p>
                  <Button 
                    className="w-full bg-orange-600 hover:bg-orange-700 group-hover:translate-y-0 translate-y-1 transition-all text-sm h-9"
                    onClick={() => navigate("/health-tools?tab=calories")}
                  >
                    Track Calories
                    <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-8">
              <Button 
                variant="outline" 
                className="border-medico-200 text-medico-700 hover:bg-medico-50"
                onClick={() => navigate("/health-tools")}
              >
                View All Health Tools
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
        
        {/* Health News & Tips Section */}
        <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Health News & Tips</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Stay informed about important health issues with our expert-reviewed content.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Newspaper className="h-6 w-6 text-medico-600" />
                  <h3 className="text-xl font-bold text-medico-800">Latest Health News</h3>
                </div>
                
                <div className="space-y-4 h-[400px] overflow-y-auto pr-2">
                  {/* Sample news items */}
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                    <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Research</span>
                    <h3 className="text-lg font-medium mt-2">New Study Links Sleep Quality to Heart Health</h3>
                    <p className="text-gray-600 text-sm mt-1">Researchers found that poor sleep quality significantly increases risk of cardiovascular issues.</p>
                    <p className="text-xs text-gray-500 mt-2">April 15, 2025</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                    <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-1 rounded-full">Nutrition</span>
                    <h3 className="text-lg font-medium mt-2">FDA Approves New Food Labeling Guidelines</h3>
                    <p className="text-gray-600 text-sm mt-1">The new labels will make it easier for consumers to identify added sugars and serving sizes.</p>
                    <p className="text-xs text-gray-500 mt-2">April 12, 2025</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                    <span className="text-xs font-medium bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Mental Health</span>
                    <h3 className="text-lg font-medium mt-2">Mindfulness Practices Show Promise for Anxiety Treatment</h3>
                    <p className="text-gray-600 text-sm mt-1">Clinical trials demonstrate effectiveness of mindfulness techniques for anxiety disorders.</p>
                    <p className="text-xs text-gray-500 mt-2">April 10, 2025</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                    <span className="text-xs font-medium bg-red-100 text-red-800 px-2 py-1 rounded-full">Public Health</span>
                    <h3 className="text-lg font-medium mt-2">Seasonal Allergies Expected to Be More Severe This Year</h3>
                    <p className="text-gray-600 text-sm mt-1">Experts warn about higher pollen counts due to changing climate conditions.</p>
                    <p className="text-xs text-gray-500 mt-2">April 8, 2025</p>
                  </div>
                </div>
                
                <Button 
                  className="mt-6 bg-medico-600 hover:bg-medico-700"
                  onClick={() => navigate("/health-news")}
                >
                  View All News
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Lightbulb className="h-6 w-6 text-yellow-500" />
                  <h3 className="text-xl font-bold text-medico-800">Health Tips</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[400px] overflow-y-auto pr-2">
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-green-100 p-2 rounded-full">
                        <Salad className="h-5 w-5 text-green-500" />
                      </div>
                      <h3 className="font-medium">Stay Hydrated</h3>
                    </div>
                    <p className="text-gray-600 text-sm">Drink at least 8 glasses of water daily to maintain proper hydration levels.</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-red-100 p-2 rounded-full">
                        <Heart className="h-5 w-5 text-red-500" />
                      </div>
                      <h3 className="font-medium">Regular Exercise</h3>
                    </div>
                    <p className="text-gray-600 text-sm">Aim for at least 150 minutes of moderate-intensity exercise per week.</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <Activity className="h-5 w-5 text-blue-500" />
                      </div>
                      <h3 className="font-medium">Control Stress</h3>
                    </div>
                    <p className="text-gray-600 text-sm">Practice stress-reduction techniques like meditation or deep breathing.</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-purple-100 p-2 rounded-full">
                        <Pill className="h-5 w-5 text-purple-500" />
                      </div>
                      <h3 className="font-medium">Take Vitamins</h3>
                    </div>
                    <p className="text-gray-600 text-sm">Consult your doctor about appropriate vitamin supplements for your needs.</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-green-100 p-2 rounded-full">
                        <Salad className="h-5 w-5 text-green-500" />
                      </div>
                      <h3 className="font-medium">Balanced Diet</h3>
                    </div>
                    <p className="text-gray-600 text-sm">Include a variety of fruits, vegetables, lean proteins, and whole grains in your diet.</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <Activity className="h-5 w-5 text-blue-500" />
                      </div>
                      <h3 className="font-medium">Sleep Well</h3>
                    </div>
                    <p className="text-gray-600 text-sm">Aim for 7-9 hours of quality sleep each night for optimal health.</p>
                  </div>
                </div>
                
                <Button 
                  className="mt-6 bg-yellow-500 hover:bg-yellow-600"
                  onClick={() => navigate("/health-news?tab=tips")}
                >
                  View All Tips
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        {/* Featured Section */}
        <section className="py-16 bg-gradient-to-b from-white to-blue-50">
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
