
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, Brain, Bandage } from "lucide-react";
import PeriodTracker from "@/components/health-tools/PeriodTracker";
import MentalHealthScreener from "@/components/health-tools/MentalHealthScreener";
import FirstAidHelper from "@/components/health-tools/FirstAidHelper";

const HealthTools = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-medico-800 mb-4">
              Interactive Health Tools
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Use our interactive tools to track health metrics, assess your well-being, and access first aid information.
            </p>
          </div>
          
          <Tabs defaultValue="period" className="w-full max-w-4xl mx-auto">
            <TabsList className="w-full max-w-md mx-auto mb-8 grid grid-cols-3">
              <TabsTrigger 
                value="period" 
                className="py-3 flex items-center gap-2 data-[state=active]:bg-pink-50 data-[state=active]:text-pink-700"
              >
                <Heart className="h-4 w-4" />
                Period Tracker
              </TabsTrigger>
              <TabsTrigger 
                value="mental" 
                className="py-3 flex items-center gap-2 data-[state=active]:bg-purple-50 data-[state=active]:text-purple-700"
              >
                <Brain className="h-4 w-4" />
                Mental Health
              </TabsTrigger>
              <TabsTrigger 
                value="firstaid" 
                className="py-3 flex items-center gap-2 data-[state=active]:bg-red-50 data-[state=active]:text-red-700"
              >
                <Bandage className="h-4 w-4" />
                First Aid
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="period" className="focus-visible:outline-none focus-visible:ring-0">
              <PeriodTracker />
            </TabsContent>
            
            <TabsContent value="mental" className="focus-visible:outline-none focus-visible:ring-0">
              <MentalHealthScreener />
            </TabsContent>
            
            <TabsContent value="firstaid" className="focus-visible:outline-none focus-visible:ring-0">
              <FirstAidHelper />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default HealthTools;
