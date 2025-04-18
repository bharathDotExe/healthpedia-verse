
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calculator, Flame, Heart, Brain, Bandage, Stethoscope, Activity, Baby, Utensils, Globe } from "lucide-react";
import PeriodTracker from "@/components/health-tools/PeriodTracker";
import MentalHealthScreener from "@/components/health-tools/MentalHealthScreener";
import FirstAidHelper from "@/components/health-tools/FirstAidHelper";
import BMICalculator from "@/components/calculators/BMICalculator";
import CalorieCalculator from "@/components/calculators/CalorieCalculator";
import HeartRateTracker from "@/components/health-tools/HeartRateTracker";
import PregnancyTracker from "@/components/health-tools/PregnancyTracker";
import DietRecommendation from "@/components/health-tools/DietRecommendation";
import LanguageTranslator from "@/components/health-tools/LanguageTranslator";
import { useQueryParams } from "@/hooks/use-query-params";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const HealthTools = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const query = useQueryParams();
  const [activeTab, setActiveTab] = useState("bmi");
  
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Set active tab based on URL parameters
    const tabFromUrl = query.get("tab");
    if (tabFromUrl && ["bmi", "calories", "period", "mental", "firstaid", "heartrate", "pregnancy", "diet", "language"].includes(tabFromUrl)) {
      setActiveTab(tabFromUrl);
    }
  }, [location.search]);

  // Handle tab change and update URL
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    navigate(`/health-tools?tab=${value}`, { replace: true });
  };

  const tools = [
    {
      id: "bmi",
      label: "BMI Calculator",
      icon: <Calculator className="h-5 w-5" />,
      description: "Calculate your Body Mass Index and get personalized health recommendations",
      color: "bg-blue-50 text-blue-700",
      hoverColor: "hover:bg-blue-100",
      iconBg: "bg-blue-100"
    },
    {
      id: "calories",
      label: "Calorie Calculator",
      icon: <Flame className="h-5 w-5" />,
      description: "Find out your daily calorie needs based on your lifestyle",
      color: "bg-orange-50 text-orange-700",
      hoverColor: "hover:bg-orange-100",
      iconBg: "bg-orange-100"
    },
    {
      id: "heartrate",
      label: "Heart Rate Tracker",
      icon: <Activity className="h-5 w-5" />,
      description: "Track your heart rate measurements over time",
      color: "bg-red-50 text-red-700",
      hoverColor: "hover:bg-red-100",
      iconBg: "bg-red-100"
    },
    {
      id: "period",
      label: "Period Tracker",
      icon: <Heart className="h-5 w-5" />,
      description: "Track your menstrual cycle and get predictions for future dates",
      color: "bg-pink-50 text-pink-700",
      hoverColor: "hover:bg-pink-100",
      iconBg: "bg-pink-100"
    },
    {
      id: "pregnancy",
      label: "Pregnancy Tracker",
      icon: <Baby className="h-5 w-5" />,
      description: "Calculate your due date and track your pregnancy journey",
      color: "bg-purple-50 text-purple-700",
      hoverColor: "hover:bg-purple-100",
      iconBg: "bg-purple-100"
    },
    {
      id: "mental",
      label: "Mental Health",
      icon: <Brain className="h-5 w-5" />,
      description: "Take a quick mental health assessment and get personalized guidance",
      color: "bg-indigo-50 text-indigo-700",
      hoverColor: "hover:bg-indigo-100",
      iconBg: "bg-indigo-100"
    },
    {
      id: "diet",
      label: "Diet Recommendations",
      icon: <Utensils className="h-5 w-5" />,
      description: "Get personalized diet suggestions based on your health goals",
      color: "bg-green-50 text-green-700",
      hoverColor: "hover:bg-green-100",
      iconBg: "bg-green-100"
    },
    {
      id: "firstaid",
      label: "First Aid Helper",
      icon: <Bandage className="h-5 w-5" />,
      description: "Get instant first aid instructions for various emergencies",
      color: "bg-rose-50 text-rose-700",
      hoverColor: "hover:bg-rose-100",
      iconBg: "bg-rose-100"
    },
    {
      id: "language",
      label: "Language Translator",
      icon: <Globe className="h-5 w-5" />,
      description: "Translate medical terms and phrases to different languages",
      color: "bg-violet-50 text-violet-700",
      hoverColor: "hover:bg-violet-100",
      iconBg: "bg-violet-100"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12 md:py-20 bg-gradient-to-b from-blue-50 via-white to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-medico-800 mb-4">
              Interactive Health Tools
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Use our interactive tools to track health metrics, assess your well-being, and access first aid information.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {tools.map((tool) => (
              <motion.div
                key={tool.id}
                className={`rounded-xl p-6 ${tool.color} transition-all duration-300 cursor-pointer ${tool.hoverColor} transform perspective-1000`}
                whileHover={{ 
                  scale: 1.02,
                  rotateX: 5,
                  rotateY: 5,
                  transition: { duration: 0.2 }
                }}
                onClick={() => handleTabChange(tool.id)}
              >
                <div className={`${tool.iconBg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  {tool.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{tool.label}</h3>
                <p className="text-sm mb-4 opacity-90">{tool.description}</p>
                <Button 
                  variant="secondary" 
                  className={`w-full justify-center ${tool.color} border-none`}
                  onClick={() => handleTabChange(tool.id)}
                >
                  Open
                </Button>
              </motion.div>
            ))}
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 transition-all duration-300">
            <Tabs value={activeTab} onValueChange={handleTabChange}>
              <TabsList className="hidden">
                {tools.map(tool => (
                  <TabsTrigger key={tool.id} value={tool.id}>
                    {tool.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              <TabsContent value="bmi" className="mt-2">
                <BMICalculator />
              </TabsContent>
              
              <TabsContent value="calories" className="mt-2">
                <CalorieCalculator />
              </TabsContent>
              
              <TabsContent value="period" className="mt-2">
                <PeriodTracker />
              </TabsContent>
              
              <TabsContent value="mental" className="mt-2">
                <MentalHealthScreener />
              </TabsContent>
              
              <TabsContent value="firstaid" className="mt-2">
                <FirstAidHelper />
              </TabsContent>
              
              <TabsContent value="heartrate" className="mt-2">
                <HeartRateTracker />
              </TabsContent>
              
              <TabsContent value="pregnancy" className="mt-2">
                <PregnancyTracker />
              </TabsContent>
              
              <TabsContent value="diet" className="mt-2">
                <DietRecommendation />
              </TabsContent>
              
              <TabsContent value="language" className="mt-2">
                <LanguageTranslator />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default HealthTools;
