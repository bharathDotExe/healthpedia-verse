
import React, { useState } from 'react';
import { Calendar } from "@/components/ui/calendar";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { format, addDays, differenceInDays, addWeeks } from "date-fns";
import { Baby, CalendarDays, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

const PregnancyTracker = () => {
  const [lastPeriod, setLastPeriod] = useState<Date>();
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [currentWeek, setCurrentWeek] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);
  const { toast } = useToast();

  const calculateDueDate = () => {
    if (!lastPeriod) {
      toast({
        title: "Please select your last period date",
        variant: "destructive",
      });
      return;
    }

    // Add 280 days (40 weeks) to the first day of the last period
    const calculatedDueDate = addDays(lastPeriod, 280);
    setDueDate(calculatedDueDate);
    
    // Calculate current week
    const today = new Date();
    const daysPassed = differenceInDays(today, lastPeriod);
    const weeksPassed = Math.floor(daysPassed / 7);
    
    if (weeksPassed < 0) {
      toast({
        title: "Invalid date",
        description: "Last period date cannot be in the future",
        variant: "destructive",
      });
      return;
    }
    
    setCurrentWeek(weeksPassed > 42 ? 42 : weeksPassed);
    setProgressPercent(Math.min((weeksPassed / 40) * 100, 100));
    
    toast({
      title: "Pregnancy Tracker Results",
      description: (
        <div className="mt-2 space-y-2">
          <p>Estimated due date: {format(calculatedDueDate, 'PP')}</p>
          <p>Current week: {weeksPassed > 42 ? "Delivered" : `Week ${weeksPassed}`}</p>
        </div>
      ),
    });
  };

  const getPregnancyTrimester = (week: number) => {
    if (week < 13) return "First trimester (Weeks 1-12)";
    if (week < 28) return "Second trimester (Weeks 13-27)";
    return "Third trimester (Weeks 28-40+)";
  };

  const getTrimesterInfo = (week: number) => {
    if (week < 13) {
      return "Your baby is developing critical organs and systems. Focus on taking prenatal vitamins with folic acid and getting plenty of rest.";
    } else if (week < 28) {
      return "Baby's movements become noticeable. This is often the most comfortable trimester. Maintain a balanced diet rich in calcium and iron.";
    } else {
      return "Your baby is gaining weight rapidly and developing lungs. Prepare for delivery, rest often, and practice breathing exercises.";
    }
  };

  const getWeeklyTip = (week: number) => {
    const tips = [
      "Start taking prenatal vitamins with folic acid",
      "Schedule your first prenatal appointment",
      "Avoid alcohol, smoking, and limit caffeine",
      "Stay hydrated and rest when tired",
      "Consider sharing your news with close family",
      "You may notice breast tenderness and fatigue",
      "Baby's brain and heart are developing",
      "Morning sickness may peak around now",
      "The embryo is now officially a fetus",
      "Baby's vital organs are forming",
      "Consider genetic testing options",
      "First trimester screening may be offered",
      "Entering second trimester! Energy may improve",
      "Baby's sex may be visible on ultrasound",
      "You might start feeling baby movements",
      "Time for a second trimester ultrasound",
      "Baby can hear sounds outside the womb",
      "Your appetite may increase significantly",
      "Baby is developing a sleep-wake cycle",
      "Schedule your glucose screening test",
      "Baby is gaining weight and developing lungs",
      "Consider signing up for childbirth classes",
      "Your baby now has a chance of survival if born",
      "Prepare for the third trimester",
      "Start monitoring baby's kick counts",
      "Create your birth plan",
      "Third trimester begins! Baby's eyes can open",
      "Consider preparing your hospital bag",
      "Baby is gaining about half a pound per week",
      "Start finalizing name choices",
      "Baby is running out of room to move",
      "Take a hospital tour if available",
      "Baby's lungs are nearly fully developed",
      "Install the car seat for newborn",
      "Baby is considered early term from now",
      "Many babies are born this week",
      "Full term! Baby could arrive any day",
      "Continue light exercise to encourage labor",
      "If labor hasn't started, discuss options with doctor",
      "Baby is considered late term",
      "Most doctors won't let pregnancy go beyond 42 weeks",
      "Baby has arrived or will arrive very soon!"
    ];
    
    return tips[week < tips.length ? week : tips.length - 1];
  };

  const getMilestones = () => {
    if (!dueDate || currentWeek === 0) return [];
    
    const milestones = [
      { week: 8, title: "First Ultrasound", description: "Baby's heartbeat visible" },
      { week: 12, title: "End of First Trimester", description: "Risk of miscarriage decreases" },
      { week: 20, title: "Anatomy Scan", description: "Detailed ultrasound of baby's organs" },
      { week: 24, title: "Viability", description: "Baby has a chance of survival if born now" },
      { week: 28, title: "Third Trimester Begins", description: "Final stretch of pregnancy" },
      { week: 37, title: "Full Term", description: "Baby is considered full term" },
      { week: 40, title: "Due Date", description: "Estimated arrival date" },
    ];
    
    return milestones;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Baby className="h-5 w-5 text-pink-500" />
          Pregnancy Tracker
        </CardTitle>
        <CardDescription>Calculate your due date and track your pregnancy journey</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>First Day of Last Menstrual Period</Label>
          <Calendar
            mode="single"
            selected={lastPeriod}
            onSelect={setLastPeriod}
            className="border rounded-md"
          />
        </div>
        
        <Button onClick={calculateDueDate} className="w-full">
          Calculate Due Date
        </Button>

        {dueDate && (
          <div className="space-y-6 mt-4">
            <div className="p-4 bg-pink-50 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm text-pink-700">Estimated Due Date</h4>
                  <p className="text-lg font-semibold flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    {format(dueDate, 'PP')}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm text-pink-700">Current Progress</h4>
                  <p className="text-lg font-semibold flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {currentWeek >= 40 ? "Ready for delivery!" : `Week ${currentWeek}`}
                  </p>
                </div>
              </div>
              
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>0 weeks</span>
                  <span>{getPregnancyTrimester(currentWeek)}</span>
                  <span>40 weeks</span>
                </div>
                <Progress value={progressPercent} className="h-2" />
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-3">Current Stage: {getPregnancyTrimester(currentWeek)}</h4>
              <p className="text-sm text-gray-600 mb-4">{getTrimesterInfo(currentWeek)}</p>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h5 className="font-medium text-blue-700 mb-2">Week {currentWeek} Tip:</h5>
                <p className="text-sm text-blue-600">{getWeeklyTip(currentWeek)}</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-3">Upcoming Milestones</h4>
              <div className="space-y-3">
                {getMilestones()
                  .filter(milestone => milestone.week >= currentWeek)
                  .slice(0, 3)
                  .map((milestone, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 border rounded-md">
                      <div className="bg-pink-100 text-pink-700 font-semibold rounded-full w-9 h-9 flex items-center justify-center flex-shrink-0">
                        {milestone.week}
                      </div>
                      <div>
                        <h5 className="font-medium">{milestone.title}</h5>
                        <p className="text-sm text-gray-600">{milestone.description}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {milestone.week > currentWeek 
                            ? `In ${milestone.week - currentWeek} weeks` 
                            : 'Current milestone'}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
            
            <div className="mt-4 p-4 bg-purple-50 rounded-lg">
              <h4 className="font-medium mb-2 text-purple-700">Pregnancy Self-Care Tips</h4>
              <ul className="space-y-2 text-sm text-purple-600">
                <li>• Stay hydrated and maintain a balanced diet rich in nutrients</li>
                <li>• Take daily prenatal vitamins as recommended by your doctor</li>
                <li>• Get moderate exercise such as walking or pregnancy yoga</li>
                <li>• Attend all scheduled prenatal appointments</li>
                <li>• Rest when needed and practice stress reduction techniques</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PregnancyTracker;
