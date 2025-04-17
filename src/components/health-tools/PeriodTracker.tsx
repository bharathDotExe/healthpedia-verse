
import React, { useState } from 'react';
import { Calendar } from "@/components/ui/calendar";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { format, addDays } from "date-fns";
import { CalendarIcon, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const PeriodTracker = () => {
  const [lastPeriod, setLastPeriod] = useState<Date>();
  const [cycleLength, setCycleLength] = useState<number>(28);
  const { toast } = useToast();

  const calculateDates = () => {
    if (!lastPeriod) {
      toast({
        title: "Please select your last period date",
        variant: "destructive",
      });
      return;
    }

    const nextPeriod = addDays(lastPeriod, cycleLength);
    const ovulationDay = addDays(lastPeriod, Math.floor(cycleLength / 2) - 2);
    
    toast({
      title: "Period Tracker Results",
      description: (
        <div className="mt-2 space-y-2">
          <p>Next period expected: {format(nextPeriod, 'PP')}</p>
          <p>Estimated ovulation: {format(ovulationDay, 'PP')}</p>
        </div>
      ),
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-pink-500" />
          Period Tracker
        </CardTitle>
        <CardDescription>Track your menstrual cycle and fertility window</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Last Period Start Date</Label>
          <Calendar
            mode="single"
            selected={lastPeriod}
            onSelect={setLastPeriod}
            className="border rounded-md"
          />
        </div>
        
        <div className="space-y-2">
          <Label>Average Cycle Length (days)</Label>
          <Input
            type="number"
            value={cycleLength}
            onChange={(e) => setCycleLength(Number(e.target.value))}
            min={21}
            max={35}
          />
        </div>

        <Button onClick={calculateDates} className="w-full">
          Calculate
        </Button>

        <div className="mt-4 p-4 bg-pink-50 rounded-lg">
          <h4 className="font-medium mb-2 text-pink-700">Health Tips</h4>
          <ul className="space-y-2 text-sm text-pink-600">
            <li>• Stay hydrated and maintain a balanced diet</li>
            <li>• Regular exercise can help reduce menstrual pain</li>
            <li>• Track your symptoms to identify patterns</li>
            <li>• Consider taking iron supplements during menstruation</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default PeriodTracker;
