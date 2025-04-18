
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { format } from 'date-fns';
import { Heart, Clock, Activity, Brain } from "lucide-react";

type HeartRateEntry = {
  id: string;
  date: Date;
  heartRate: number;
  activity: string;
  mood: string;
};

const HeartRateTracker = () => {
  const [heartRate, setHeartRate] = useState<string>('');
  const [activity, setActivity] = useState<string>('resting');
  const [mood, setMood] = useState<string>('neutral');
  const [entries, setEntries] = useState<HeartRateEntry[]>([]);
  const { toast } = useToast();

  const handleSaveEntry = () => {
    if (!heartRate || parseInt(heartRate) <= 0) {
      toast({
        title: "Please enter a valid heart rate",
        variant: "destructive",
      });
      return;
    }

    const newEntry: HeartRateEntry = {
      id: Date.now().toString(),
      date: new Date(),
      heartRate: parseInt(heartRate),
      activity,
      mood,
    };

    setEntries([newEntry, ...entries]);
    setHeartRate('');

    toast({
      title: "Heart rate logged successfully",
      description: `${newEntry.heartRate} BPM - ${format(newEntry.date, 'PP p')}`,
    });
  };

  const getHeartRateStatus = (rate: number) => {
    if (rate < 60) return { label: "Low", color: "text-blue-600" };
    if (rate >= 60 && rate <= 100) return { label: "Normal", color: "text-green-600" };
    if (rate > 100 && rate <= 120) return { label: "Elevated", color: "text-yellow-600" };
    return { label: "High", color: "text-red-600" };
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-red-500" />
          Heart Rate Tracker
        </CardTitle>
        <CardDescription>Track your heart rate manually and monitor changes over time</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="p-4 bg-red-50 rounded-lg mb-6">
          <h3 className="font-medium mb-2 text-red-700 flex items-center gap-2">
            <Clock className="h-4 w-4" /> How to measure your pulse
          </h3>
          <ol className="space-y-2 text-sm text-red-600">
            <li>1. Place your index and middle fingers on your wrist (below the thumb) or on your neck</li>
            <li>2. Count the beats for 15 seconds</li>
            <li>3. Multiply the number by 4 to get your heart rate in beats per minute (BPM)</li>
            <li>4. Enter the number below</li>
          </ol>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="heartRate">Heart Rate (BPM)</Label>
            <Input
              id="heartRate"
              type="number"
              value={heartRate}
              onChange={(e) => setHeartRate(e.target.value)}
              placeholder="Enter BPM"
              min="30"
              max="220"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="activity">Activity Level</Label>
            <Select value={activity} onValueChange={setActivity}>
              <SelectTrigger id="activity">
                <SelectValue placeholder="Select activity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="resting">Resting</SelectItem>
                <SelectItem value="walking">Walking</SelectItem>
                <SelectItem value="post-exercise">Post-Exercise</SelectItem>
                <SelectItem value="working">Working</SelectItem>
                <SelectItem value="sleeping">Before Sleep</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="mood">Mood/Energy Level</Label>
            <Select value={mood} onValueChange={setMood}>
              <SelectTrigger id="mood">
                <SelectValue placeholder="Select mood" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="energetic">Energetic</SelectItem>
                <SelectItem value="neutral">Neutral</SelectItem>
                <SelectItem value="tired">Tired</SelectItem>
                <SelectItem value="stressed">Stressed</SelectItem>
                <SelectItem value="relaxed">Relaxed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:flex items-end">
            <Button onClick={handleSaveEntry} className="w-full mt-2">
              Log Heart Rate
            </Button>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="font-medium mb-4">Recent Entries</h3>
          {entries.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No entries yet. Start tracking your heart rate.</p>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
              {entries.map((entry) => (
                <div key={entry.id} className="p-3 border rounded-md flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="bg-red-100 p-2 rounded-full">
                      <Heart className="h-4 w-4 text-red-500" />
                    </div>
                    <div>
                      <span className={`text-lg font-semibold ${getHeartRateStatus(entry.heartRate).color}`}>
                        {entry.heartRate} BPM 
                      </span>
                      <span className="text-xs ml-2 bg-gray-100 px-2 py-1 rounded">
                        {getHeartRateStatus(entry.heartRate).label}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 flex flex-col sm:flex-row gap-3">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {format(entry.date, 'PP p')}
                    </span>
                    <span className="flex items-center gap-1">
                      <Activity className="h-3 w-3" />
                      {entry.activity}
                    </span>
                    <span className="flex items-center gap-1">
                      <Brain className="h-3 w-3" />
                      {entry.mood}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-medium mb-2 text-blue-700">Heart Rate Tips</h4>
          <ul className="space-y-2 text-sm text-blue-600">
            <li>• Normal resting heart rate for adults is 60-100 beats per minute</li>
            <li>• Athletes and physically active people may have lower resting heart rates</li>
            <li>• Consistently high resting heart rate may indicate stress or health concerns</li>
            <li>• Hydration, sleep, and stress management can help regulate heart rate</li>
            <li>• Consult a doctor if your heart rate is consistently outside normal ranges</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default HeartRateTracker;
