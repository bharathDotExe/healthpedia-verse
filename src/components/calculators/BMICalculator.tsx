
import { useState, useEffect } from "react";
import { Calculator } from "lucide-react";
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
import { toast } from "sonner";

const BMICalculator = () => {
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<string>("");
  const [isAnimating, setIsAnimating] = useState(false);

  const calculateBMI = () => {
    if (!height || !weight) {
      toast.error("Please enter both height and weight");
      return;
    }

    const weightValue = parseFloat(weight);
    const heightValue = parseFloat(height);

    if (isNaN(weightValue) || isNaN(heightValue)) {
      toast.error("Please enter valid numbers");
      return;
    }

    let bmiValue: number;

    if (unit === "metric") {
      // Weight in kg, height in cm
      bmiValue = weightValue / Math.pow(heightValue / 100, 2);
    } else {
      // Weight in lb, height in inches
      bmiValue = (weightValue * 703) / Math.pow(heightValue, 2);
    }

    bmiValue = parseFloat(bmiValue.toFixed(1));
    setBmi(bmiValue);
    setCategory(getBMICategory(bmiValue));
    setIsAnimating(true);
    
    // Trigger success toast
    toast.success("BMI calculated successfully!");
  };

  const getBMICategory = (bmiValue: number): string => {
    if (bmiValue < 18.5) return "Underweight";
    if (bmiValue < 25) return "Normal weight";
    if (bmiValue < 30) return "Overweight";
    if (bmiValue < 35) return "Obesity (Class 1)";
    if (bmiValue < 40) return "Obesity (Class 2)";
    return "Extreme obesity (Class 3)";
  };

  const resetForm = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setCategory("");
  };

  const getCategoryColor = (): string => {
    switch (category) {
      case "Underweight":
        return "text-blue-500";
      case "Normal weight":
        return "text-green-500";
      case "Overweight":
        return "text-yellow-500";
      case "Obesity (Class 1)":
      case "Obesity (Class 2)":
      case "Extreme obesity (Class 3)":
        return "text-red-500";
      default:
        return "";
    }
  };

  useEffect(() => {
    if (isAnimating) {
      const timeout = setTimeout(() => {
        setIsAnimating(false);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [isAnimating]);

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg">
      <CardHeader className="bg-gradient-to-r from-medico-50 to-blue-50 rounded-t-lg">
        <div className="flex items-center gap-2">
          <Calculator className="h-6 w-6 text-medico-600" />
          <CardTitle className="text-2xl text-medico-800">BMI Calculator</CardTitle>
        </div>
        <CardDescription>
          Calculate your Body Mass Index to check if your weight is healthy
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        <div className="space-y-2">
          <Label htmlFor="unit">Unit System</Label>
          <Select value={unit} onValueChange={(value: "metric" | "imperial") => setUnit(value)}>
            <SelectTrigger id="unit">
              <SelectValue placeholder="Select unit system" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="metric">Metric (kg, cm)</SelectItem>
              <SelectItem value="imperial">Imperial (lb, in)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="height">
            Height {unit === "metric" ? "(cm)" : "(inches)"}
          </Label>
          <Input
            id="height"
            placeholder={unit === "metric" ? "e.g. 175" : "e.g. 69"}
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            type="number"
            min="1"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="weight">
            Weight {unit === "metric" ? "(kg)" : "(lb)"}
          </Label>
          <Input
            id="weight"
            placeholder={unit === "metric" ? "e.g. 70" : "e.g. 154"}
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            type="number"
            min="1"
          />
        </div>

        {bmi !== null && (
          <div className={`mt-6 p-4 bg-gray-50 rounded-lg text-center ${isAnimating ? 'animate-scale-in' : ''}`}>
            <h3 className="text-lg font-medium mb-2">Your BMI Result</h3>
            <p className="text-3xl font-bold text-medico-600 mb-2">
              {bmi}
            </p>
            <p className={`text-lg font-medium ${getCategoryColor()}`}>
              {category}
            </p>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={resetForm}>
          Reset
        </Button>
        <Button 
          className="bg-medico-600 hover:bg-medico-700" 
          onClick={calculateBMI}
        >
          Calculate
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BMICalculator;
