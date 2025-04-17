
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bandage } from "lucide-react";

const firstAidGuides = {
  burns: {
    title: "Burns Treatment",
    steps: [
      "Cool the burn under running water for at least 10 minutes",
      "Remove any jewelry or tight items",
      "Cover with sterile gauze or clean cloth",
      "Do not apply ice directly",
      "Seek medical attention for severe burns"
    ],
    image: "/placeholder.svg"
  },
  cuts: {
    title: "Cuts and Wounds",
    steps: [
      "Clean your hands thoroughly",
      "Stop the bleeding using direct pressure",
      "Clean the wound with water",
      "Apply antibiotic ointment",
      "Cover with a sterile bandage"
    ],
    image: "/placeholder.svg"
  },
  unconscious: {
    title: "Unconscious Person",
    steps: [
      "Check for responsiveness",
      "Call emergency services (911)",
      "Check breathing",
      "Place in recovery position if breathing",
      "Begin CPR if not breathing"
    ],
    image: "/placeholder.svg"
  }
};

const FirstAidHelper = () => {
  const [selectedGuide, setSelectedGuide] = React.useState<keyof typeof firstAidGuides | null>(null);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bandage className="h-5 w-5 text-red-500" />
          First Aid Helper
        </CardTitle>
        <CardDescription>Step-by-step first aid instructions for common emergencies</CardDescription>
      </CardHeader>
      <CardContent>
        {!selectedGuide ? (
          <div className="grid gap-4">
            {Object.entries(firstAidGuides).map(([key, guide]) => (
              <Button
                key={key}
                variant="outline"
                className="w-full justify-start text-left"
                onClick={() => setSelectedGuide(key as keyof typeof firstAidGuides)}
              >
                {guide.title}
              </Button>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <Button 
              variant="ghost" 
              onClick={() => setSelectedGuide(null)}
              className="mb-4"
            >
              ← Back to all guides
            </Button>
            
            <h3 className="text-lg font-semibold">{firstAidGuides[selectedGuide].title}</h3>
            
            <img
              src={firstAidGuides[selectedGuide].image}
              alt={firstAidGuides[selectedGuide].title}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            
            <ScrollArea className="h-[200px] rounded-md border p-4">
              <ol className="space-y-4">
                {firstAidGuides[selectedGuide].steps.map((step, index) => (
                  <li key={index} className="flex gap-2">
                    <span className="font-bold">{index + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </ScrollArea>

            <div className="mt-4 p-4 bg-red-50 rounded-lg">
              <p className="text-red-600 text-sm font-medium">
                Always call emergency services (911) for serious medical emergencies.
                This guide is for informational purposes only.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FirstAidHelper;
