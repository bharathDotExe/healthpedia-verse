
import { useState } from "react";
import { Lightbulb, ChevronRight, Heart, Brain, Salad, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Tip {
  id: number;
  title: string;
  content: string;
  category: "nutrition" | "fitness" | "mental" | "sleep";
  icon: React.ReactNode;
}

// Sample tips data
const tips: Tip[] = [
  {
    id: 1,
    title: "Stay Hydrated",
    content: "Drink at least 8 glasses of water daily to maintain proper hydration levels and support bodily functions.",
    category: "nutrition",
    icon: <Salad className="h-10 w-10 text-green-500" />
  },
  {
    id: 2,
    title: "Regular Exercise",
    content: "Aim for at least 150 minutes of moderate-intensity exercise per week to improve cardiovascular health.",
    category: "fitness",
    icon: <Heart className="h-10 w-10 text-red-500" />
  },
  {
    id: 3,
    title: "Mindful Breaks",
    content: "Take short mindfulness breaks throughout your day to reduce stress and improve mental clarity.",
    category: "mental",
    icon: <Brain className="h-10 w-10 text-purple-500" />
  },
  {
    id: 4,
    title: "Balanced Diet",
    content: "Incorporate a variety of fruits, vegetables, lean proteins, and whole grains into your daily meals.",
    category: "nutrition",
    icon: <Salad className="h-10 w-10 text-green-500" />
  },
  {
    id: 5,
    title: "Consistent Sleep",
    content: "Maintain a regular sleep schedule with 7-9 hours of quality sleep each night for optimal health.",
    category: "sleep",
    icon: <Moon className="h-10 w-10 text-blue-500" />
  },
  {
    id: 6,
    title: "Strength Training",
    content: "Include strength training exercises at least twice a week to build muscle and improve bone density.",
    category: "fitness",
    icon: <Heart className="h-10 w-10 text-red-500" />
  },
  {
    id: 7,
    title: "Digital Detox",
    content: "Take regular breaks from screens and digital devices to reduce eye strain and improve mental well-being.",
    category: "mental",
    icon: <Brain className="h-10 w-10 text-purple-500" />
  },
  {
    id: 8,
    title: "Sleep Environment",
    content: "Create a cool, dark, and quiet sleeping environment to improve sleep quality and duration.",
    category: "sleep",
    icon: <Moon className="h-10 w-10 text-blue-500" />
  },
];

const HealthTips = () => {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredTips = activeTab === "all" 
    ? tips 
    : tips.filter(tip => tip.category === activeTab);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-yellow-500" />
          <h2 className="text-2xl font-bold text-medico-800">Health Tips</h2>
        </div>
        <Button 
          variant="ghost" 
          className="text-medico-600 hover:text-medico-700 hover:bg-medico-50"
          onClick={() => window.location.href = "/health-tips"}
        >
          View All <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full max-w-md mx-auto mb-6 bg-gray-100 p-1">
          <TabsTrigger
            value="all"
            className="flex-1 data-[state=active]:bg-white data-[state=active]:text-medico-700"
          >
            All Tips
          </TabsTrigger>
          <TabsTrigger
            value="nutrition"
            className="flex-1 data-[state=active]:bg-white data-[state=active]:text-green-600"
          >
            Nutrition
          </TabsTrigger>
          <TabsTrigger
            value="fitness"
            className="flex-1 data-[state=active]:bg-white data-[state=active]:text-red-600"
          >
            Fitness
          </TabsTrigger>
          <TabsTrigger
            value="mental"
            className="flex-1 data-[state=active]:bg-white data-[state=active]:text-purple-600"
          >
            Mental
          </TabsTrigger>
          <TabsTrigger
            value="sleep"
            className="flex-1 data-[state=active]:bg-white data-[state=active]:text-blue-600"
          >
            Sleep
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTips.map((tip) => (
              <Card 
                key={tip.id} 
                className="overflow-hidden hover:shadow-md transition-shadow group animate-fade-in h-full"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      {tip.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg group-hover:text-medico-600 transition-colors">
                        {tip.title}
                      </CardTitle>
                      <CardDescription>
                        {tip.category.charAt(0).toUpperCase() + tip.category.slice(1)}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{tip.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default HealthTips;
