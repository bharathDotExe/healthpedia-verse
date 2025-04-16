
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BMICalculator from "@/components/calculators/BMICalculator";
import CalorieTracker from "@/components/trackers/CalorieTracker";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calculator, Flame } from "lucide-react";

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
              Use our interactive tools to track health metrics, calculate important values, and make informed decisions about your well-being.
            </p>
          </div>
          
          <Tabs defaultValue="bmi" className="w-full max-w-4xl mx-auto">
            <TabsList className="w-full max-w-md mx-auto mb-8 grid grid-cols-2">
              <TabsTrigger 
                value="bmi" 
                className="py-3 flex items-center gap-2 data-[state=active]:bg-medico-50 data-[state=active]:text-medico-700"
              >
                <Calculator className="h-4 w-4" />
                BMI Calculator
              </TabsTrigger>
              <TabsTrigger 
                value="calories" 
                className="py-3 flex items-center gap-2 data-[state=active]:bg-orange-50 data-[state=active]:text-orange-700"
              >
                <Flame className="h-4 w-4" />
                Calorie Tracker
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="bmi" className="focus-visible:outline-none focus-visible:ring-0">
              <BMICalculator />
            </TabsContent>
            
            <TabsContent value="calories" className="focus-visible:outline-none focus-visible:ring-0">
              <CalorieTracker />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default HealthTools;
