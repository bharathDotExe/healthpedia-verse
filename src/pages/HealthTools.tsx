
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calculator, Flame, Heart, Brain, Bandage, Stethoscope } from "lucide-react";
import PeriodTracker from "@/components/health-tools/PeriodTracker";
import MentalHealthScreener from "@/components/health-tools/MentalHealthScreener";
import FirstAidHelper from "@/components/health-tools/FirstAidHelper";
import BMICalculator from "@/components/calculators/BMICalculator";
import CalorieCalculator from "@/components/calculators/CalorieCalculator";
import { useQueryParams } from "@/hooks/use-query-params";

const HealthTools = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const query = useQueryParams();
  const [activeTab, setActiveTab] = useState("bmi");
  
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Set active tab based on URL parameters
    const tabFromUrl = query.get("tab");
    if (tabFromUrl && ["bmi", "calories", "period", "mental", "firstaid"].includes(tabFromUrl)) {
      setActiveTab(tabFromUrl);
    }
  }, [location.search]);

  // Handle tab change and update URL
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    navigate(`/health-tools?tab=${value}`, { replace: true });
  };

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
          
          {/* 3D-like decorative elements */}
          <div className="absolute top-40 right-10 w-64 h-64 bg-blue-200 rounded-full filter blur-3xl opacity-10 animate-pulse" style={{ animationDuration: '15s' }}></div>
          <div className="absolute top-80 left-10 w-80 h-80 bg-purple-200 rounded-full filter blur-3xl opacity-10 animate-pulse" style={{ animationDuration: '20s' }}></div>
          
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full max-w-4xl mx-auto relative z-10">
            <div className="w-full overflow-auto scrollbar-hide mb-8">
              <TabsList className="w-full max-w-full grid grid-cols-5 h-auto p-1">
                <TabsTrigger 
                  value="bmi" 
                  className="py-3 flex flex-col items-center gap-2 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                >
                  <Calculator className="h-5 w-5" />
                  <span className="text-xs md:text-sm">BMI</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="calories" 
                  className="py-3 flex flex-col items-center gap-2 data-[state=active]:bg-orange-50 data-[state=active]:text-orange-700"
                >
                  <Flame className="h-5 w-5" />
                  <span className="text-xs md:text-sm">Calories</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="period" 
                  className="py-3 flex flex-col items-center gap-2 data-[state=active]:bg-pink-50 data-[state=active]:text-pink-700"
                >
                  <Heart className="h-5 w-5" />
                  <span className="text-xs md:text-sm">Period</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="mental" 
                  className="py-3 flex flex-col items-center gap-2 data-[state=active]:bg-purple-50 data-[state=active]:text-purple-700"
                >
                  <Brain className="h-5 w-5" />
                  <span className="text-xs md:text-sm">Mental</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="firstaid" 
                  className="py-3 flex flex-col items-center gap-2 data-[state=active]:bg-red-50 data-[state=active]:text-red-700"
                >
                  <Bandage className="h-5 w-5" />
                  <span className="text-xs md:text-sm">First Aid</span>
                </TabsTrigger>
              </TabsList>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 transition-all duration-300 animate-fade-in">
              <TabsContent value="bmi" className="focus-visible:outline-none focus-visible:ring-0 mt-2">
                <BMICalculator />
              </TabsContent>
              
              <TabsContent value="calories" className="focus-visible:outline-none focus-visible:ring-0 mt-2">
                <CalorieCalculator />
              </TabsContent>
              
              <TabsContent value="period" className="focus-visible:outline-none focus-visible:ring-0 mt-2">
                <PeriodTracker />
              </TabsContent>
              
              <TabsContent value="mental" className="focus-visible:outline-none focus-visible:ring-0 mt-2">
                <MentalHealthScreener />
              </TabsContent>
              
              <TabsContent value="firstaid" className="focus-visible:outline-none focus-visible:ring-0 mt-2">
                <FirstAidHelper />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default HealthTools;
