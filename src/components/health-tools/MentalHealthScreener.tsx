
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const phq9Questions = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble falling/staying asleep, or sleeping too much",
  "Feeling tired or having little energy",
];

const gad7Questions = [
  "Feeling nervous, anxious, or on edge",
  "Not being able to stop or control worrying",
  "Worrying too much about different things",
  "Trouble relaxing",
];

const MentalHealthScreener = () => {
  const [scores, setScores] = useState<{ [key: string]: number }>({});
  const { toast } = useToast();
  
  const handleScoreChange = (question: string, score: number) => {
    setScores(prev => ({ ...prev, [question]: score }));
  };

  const calculateResults = () => {
    const phq9Score = phq9Questions.reduce((acc, q) => acc + (scores[q] || 0), 0);
    const gad7Score = gad7Questions.reduce((acc, q) => acc + (scores[q] || 0), 0);
    
    const getAssessment = (score: number) => {
      if (score <= 4) return "Minimal";
      if (score <= 9) return "Mild";
      if (score <= 14) return "Moderate";
      return "Severe";
    };

    toast({
      title: "Mental Health Assessment Results",
      description: (
        <div className="mt-2 space-y-2">
          <p>Depression (PHQ-9): {phq9Score} - {getAssessment(phq9Score)}</p>
          <p>Anxiety (GAD-7): {gad7Score} - {getAssessment(gad7Score)}</p>
          <p className="mt-4 text-sm">If you're experiencing severe symptoms, please seek professional help.</p>
        </div>
      ),
    });
  };

  const renderQuestion = (question: string) => (
    <div key={question} className="space-y-2">
      <p className="font-medium">{question}</p>
      <RadioGroup 
        onValueChange={(value) => handleScoreChange(question, Number(value))}
        className="flex space-x-4"
      >
        {[0, 1, 2, 3].map((value) => (
          <div key={value} className="flex items-center space-x-2">
            <RadioGroupItem value={value.toString()} id={`${question}-${value}`} />
            <Label htmlFor={`${question}-${value}`}>{value}</Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-purple-500" />
          Mental Health Screener
        </CardTitle>
        <CardDescription>
          Rate how often you've been bothered by the following over the past 2 weeks
          (0: Not at all, 1: Several days, 2: More than half the days, 3: Nearly every day)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-6">
          <h3 className="font-semibold">Depression Screening (PHQ-9)</h3>
          {phq9Questions.map(renderQuestion)}
        </div>
        
        <div className="space-y-6">
          <h3 className="font-semibold">Anxiety Screening (GAD-7)</h3>
          {gad7Questions.map(renderQuestion)}
        </div>

        <Button onClick={calculateResults} className="w-full">
          Get Results
        </Button>

        <div className="mt-4 p-4 bg-purple-50 rounded-lg">
          <h4 className="font-medium mb-2 text-purple-700">Mental Health Resources</h4>
          <ul className="space-y-2 text-sm text-purple-600">
            <li>• National Crisis Hotline: 988</li>
            <li>• Practice mindfulness and meditation</li>
            <li>• Maintain a regular sleep schedule</li>
            <li>• Stay connected with supportive people</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default MentalHealthScreener;
