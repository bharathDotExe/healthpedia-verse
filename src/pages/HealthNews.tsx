
import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HealthNews from "@/components/news/HealthNews";
import HealthTips from "@/components/tips/HealthTips";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Newspaper, Lightbulb } from "lucide-react";

const HealthNewsPage = () => {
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
              Health News & Tips
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Stay informed with the latest health news and expert tips to help you live a healthier, more balanced life.
            </p>
          </div>
          
          <Tabs defaultValue="news" className="w-full max-w-4xl mx-auto">
            <TabsList className="w-full max-w-md mx-auto mb-8 grid grid-cols-2">
              <TabsTrigger 
                value="news" 
                className="py-3 flex items-center gap-2 data-[state=active]:bg-medico-50 data-[state=active]:text-medico-700"
              >
                <Newspaper className="h-4 w-4" />
                Health News
              </TabsTrigger>
              <TabsTrigger 
                value="tips" 
                className="py-3 flex items-center gap-2 data-[state=active]:bg-yellow-50 data-[state=active]:text-yellow-700"
              >
                <Lightbulb className="h-4 w-4" />
                Health Tips
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="news" className="focus-visible:outline-none focus-visible:ring-0">
              <HealthNews />
            </TabsContent>
            
            <TabsContent value="tips" className="focus-visible:outline-none focus-visible:ring-0">
              <HealthTips />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default HealthNewsPage;
