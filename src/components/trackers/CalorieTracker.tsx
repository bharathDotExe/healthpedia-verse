
import { useState } from "react";
import { Flame, PlusCircle, Trash2, Calendar } from "lucide-react";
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
import { toast } from "sonner";

interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  timestamp: Date;
}

const CalorieTracker = () => {
  const [foodName, setFoodName] = useState("");
  const [calories, setCalories] = useState("");
  const [entries, setEntries] = useState<FoodEntry[]>([]);
  const [dailyGoal] = useState(2000); // Default daily goal

  const addEntry = () => {
    if (!foodName || !calories) {
      toast.error("Please enter both food name and calories");
      return;
    }

    const caloriesNum = parseInt(calories);
    if (isNaN(caloriesNum) || caloriesNum <= 0) {
      toast.error("Please enter a valid number of calories");
      return;
    }

    const newEntry: FoodEntry = {
      id: Date.now().toString(),
      name: foodName,
      calories: caloriesNum,
      timestamp: new Date(),
    };

    setEntries([...entries, newEntry]);
    setFoodName("");
    setCalories("");
    toast.success("Food entry added!");
  };

  const removeEntry = (id: string) => {
    setEntries(entries.filter((entry) => entry.id !== id));
    toast.success("Entry removed");
  };

  const getTotalCalories = (): number => {
    return entries.reduce((total, entry) => total + entry.calories, 0);
  };

  const getCaloriesRemaining = (): number => {
    const remaining = dailyGoal - getTotalCalories();
    return remaining >= 0 ? remaining : 0;
  };

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg">
      <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 rounded-t-lg">
        <div className="flex items-center gap-2">
          <Flame className="h-6 w-6 text-orange-500" />
          <CardTitle className="text-2xl text-orange-700">Calorie Tracker</CardTitle>
        </div>
        <CardDescription>
          Track your daily calorie intake to maintain a healthy diet
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6 pt-6">
        <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
          <div>
            <p className="text-sm font-medium text-gray-500">Daily Goal</p>
            <p className="text-xl font-bold text-gray-700">{dailyGoal} cal</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Consumed</p>
            <p className="text-xl font-bold text-orange-600">{getTotalCalories()} cal</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Remaining</p>
            <p className="text-xl font-bold text-green-600">{getCaloriesRemaining()} cal</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-5 gap-4">
            <div className="col-span-3">
              <Label htmlFor="food-name">Food Item</Label>
              <Input
                id="food-name"
                placeholder="e.g. Apple"
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
              />
            </div>
            <div className="col-span-2">
              <Label htmlFor="calories">Calories</Label>
              <Input
                id="calories"
                placeholder="e.g. 95"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                type="number"
                min="1"
              />
            </div>
          </div>
          
          <Button 
            className="w-full bg-orange-500 hover:bg-orange-600" 
            onClick={addEntry}
          >
            <PlusCircle className="mr-2 h-4 w-4" /> Add Food
          </Button>
        </div>

        <div className="space-y-2">
          <h3 className="font-medium flex items-center gap-2">
            <Calendar className="h-4 w-4" /> Today's Food Log
          </h3>
          {entries.length === 0 ? (
            <p className="text-center text-gray-500 py-4">No entries yet. Add your first food item!</p>
          ) : (
            <div className="space-y-2 max-h-[240px] overflow-y-auto pr-2">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg group hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <p className="font-medium">{entry.name}</p>
                    <p className="text-xs text-gray-500">{formatTime(entry.timestamp)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-orange-600">{entry.calories} cal</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => removeEntry(entry.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                      <span className="sr-only">Remove</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CalorieTracker;
