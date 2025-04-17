
import { useState } from "react";
import { Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";

type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "very-active";
type Gender = "male" | "female";

const CalorieCalculator = () => {
  const [age, setAge] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [gender, setGender] = useState<Gender>("male");
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>("moderate");
  const [calories, setCalories] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const calculateCalories = () => {
    if (!age || !weight || !height) {
      toast.error("Please enter all required fields");
      return;
    }

    const ageValue = parseInt(age);
    const weightValue = parseFloat(weight);
    const heightValue = parseFloat(height);

    if (isNaN(ageValue) || isNaN(weightValue) || isNaN(heightValue)) {
      toast.error("Please enter valid numbers");
      return;
    }

    // Harris-Benedict equation
    let bmr = 0;
    
    if (gender === "male") {
      bmr = 88.362 + (13.397 * weightValue) + (4.799 * heightValue) - (5.677 * ageValue);
    } else {
      bmr = 447.593 + (9.247 * weightValue) + (3.098 * heightValue) - (4.330 * ageValue);
    }

    // Activity multiplier
    const activityMultipliers = {
      "sedentary": 1.2,       // Little or no exercise
      "light": 1.375,         // Light exercise 1-3 days/week
      "moderate": 1.55,       // Moderate exercise 3-5 days/week
      "active": 1.725,        // Heavy exercise 6-7 days/week
      "very-active": 1.9      // Very heavy exercise, physical job or training twice a day
    };

    const calorieResult = Math.round(bmr * activityMultipliers[activityLevel]);
    setCalories(calorieResult);
    setIsAnimating(true);
    
    toast.success("Daily calorie needs calculated successfully!");
  };

  const resetForm = () => {
    setAge("");
    setWeight("");
    setHeight("");
    setGender("male");
    setActivityLevel("moderate");
    setCalories(null);
  };

  const getMealPlan = () => {
    if (!calories) return "";
    
    if (calories < 1500) {
      return "Lower Calorie Plan: Focus on nutrient-dense foods like vegetables, lean proteins, and whole grains. Consider smaller, more frequent meals to maintain energy.";
    } else if (calories < 2000) {
      return "Moderate Calorie Plan: Balance your diet with vegetables, fruits, whole grains, lean proteins, and healthy fats. Aim for 3 regular meals and 1-2 small snacks.";
    } else if (calories < 2500) {
      return "Higher Calorie Plan: Increase portions of whole grains and proteins. Include healthy fats like avocados, nuts, and olive oil. Ensure adequate protein intake for muscle maintenance.";
    } else {
      return "Very High Calorie Plan: Increase meal frequency and portion sizes. Focus on nutrient-dense foods and complex carbohydrates for sustained energy. Consider protein shakes or smoothies as supplements.";
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg">
      <CardHeader className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-t-lg">
        <div className="flex items-center gap-2">
          <Flame className="h-6 w-6 text-orange-500" />
          <CardTitle className="text-2xl text-gray-800">Calorie Needs Calculator</CardTitle>
        </div>
        <CardDescription>
          Estimate your daily calorie requirements based on your personal data
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        <div className="space-y-2">
          <Label htmlFor="gender">Gender</Label>
          <RadioGroup 
            value={gender} 
            onValueChange={(value: Gender) => setGender(value)}
            className="flex space-x-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="male" id="male" />
              <Label htmlFor="male">Male</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="female" id="female" />
              <Label htmlFor="female">Female</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label htmlFor="age">Age (years)</Label>
          <Input
            id="age"
            placeholder="e.g. 30"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            type="number"
            min="15"
            max="100"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="weight">Weight (kg)</Label>
          <Input
            id="weight"
            placeholder="e.g. 70"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            type="number"
            min="30"
            max="250"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="height">Height (cm)</Label>
          <Input
            id="height"
            placeholder="e.g. 175"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            type="number"
            min="100"
            max="250"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="activity">Activity Level</Label>
          <Select 
            value={activityLevel} 
            onValueChange={(value: ActivityLevel) => setActivityLevel(value)}
          >
            <SelectTrigger id="activity">
              <SelectValue placeholder="Select activity level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sedentary">Sedentary (Little or no exercise)</SelectItem>
              <SelectItem value="light">Light (Exercise 1-3 days/week)</SelectItem>
              <SelectItem value="moderate">Moderate (Exercise 3-5 days/week)</SelectItem>
              <SelectItem value="active">Active (Exercise 6-7 days/week)</SelectItem>
              <SelectItem value="very-active">Very Active (Physical job or 2x training)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {calories !== null && (
          <div className={`mt-6 p-4 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg text-center ${isAnimating ? 'animate-scale-in' : ''}`}>
            <h3 className="text-lg font-medium mb-2">Your Daily Calorie Needs</h3>
            <p className="text-3xl font-bold text-orange-600 mb-2">
              {calories} calories
            </p>
            <div className="mt-4 text-left">
              <h4 className="font-medium mb-2 text-gray-800">Recommended Meal Plan</h4>
              <p className="text-sm text-gray-600">{getMealPlan()}</p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={resetForm}>
          Reset
        </Button>
        <Button 
          className="bg-orange-500 hover:bg-orange-600 text-white" 
          onClick={calculateCalories}
        >
          Calculate
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CalorieCalculator;
