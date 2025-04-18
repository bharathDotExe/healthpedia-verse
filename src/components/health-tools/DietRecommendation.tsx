
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Utensils, Scale, Salad, Info } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

type DietGoal = 'weight-loss' | 'weight-gain' | 'maintenance' | 'diabetes' | 'arthritis' | 'jaundice' | 'loose-motion';

const DietRecommendation = () => {
  const [age, setAge] = useState<string>('');
  const [gender, setGender] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [activityLevel, setActivityLevel] = useState<string>('moderate');
  const [dietGoal, setDietGoal] = useState<DietGoal>('maintenance');
  const [allergies, setAllergies] = useState<string[]>([]);
  const [vegetarian, setVegetarian] = useState<boolean>(false);
  const [showResults, setShowResults] = useState<boolean>(false);
  const { toast } = useToast();

  const generateDietPlan = () => {
    if (!age || !gender || !weight || !height || !activityLevel) {
      toast({
        title: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }

    setShowResults(true);
    toast({
      title: "Diet plan generated",
      description: "Your personalized diet recommendations are ready!",
    });
  };

  const toggleAllergy = (allergy: string) => {
    if (allergies.includes(allergy)) {
      setAllergies(allergies.filter(a => a !== allergy));
    } else {
      setAllergies([...allergies, allergy]);
    }
  };

  const getDietTips = () => {
    switch (dietGoal) {
      case 'weight-loss':
        return {
          title: "Weight Loss Diet Recommendations",
          description: "A calorie deficit diet with focus on protein and fiber-rich foods",
          tips: [
            "Create a modest calorie deficit of 500-750 calories per day",
            "Focus on lean proteins like chicken, fish, tofu, and legumes",
            "Include plenty of non-starchy vegetables with each meal",
            "Choose complex carbohydrates like whole grains, sweet potatoes",
            "Stay hydrated with water and herbal teas",
            "Limit added sugars and processed foods",
          ],
          meals: [
            {
              name: "Breakfast",
              suggestions: "Greek yogurt with berries and nuts, Vegetable omelet with whole grain toast, Overnight oats with almond milk"
            },
            {
              name: "Lunch",
              suggestions: "Large salad with grilled chicken and olive oil dressing, Lentil soup with vegetable side, Tuna wrap with whole grain tortilla"
            },
            {
              name: "Dinner",
              suggestions: "Baked fish with roasted vegetables, Turkey or bean chili with mixed greens, Stir-fried tofu with vegetables and brown rice"
            },
            {
              name: "Snacks",
              suggestions: "Apple with small handful of nuts, Vegetable sticks with hummus, Greek yogurt with cinnamon"
            }
          ]
        };
      case 'weight-gain':
        return {
          title: "Weight Gain Diet Recommendations",
          description: "A calorie surplus diet rich in nutrients and healthy fats",
          tips: [
            "Aim for a calorie surplus of 300-500 calories per day",
            "Eat larger portions and increase meal frequency",
            "Focus on nutrient-dense foods, not empty calories",
            "Include healthy fats from nuts, avocados, olive oil",
            "Consume protein with each meal to support muscle growth",
            "Consider smoothies for an easy way to increase calories"
          ],
          meals: [
            {
              name: "Breakfast",
              suggestions: "Oatmeal made with whole milk, topped with banana, nuts and honey, Eggs with whole grain toast and avocado, Smoothie with fruit, yogurt, milk and nut butter"
            },
            {
              name: "Lunch",
              suggestions: "Sandwich on whole grain bread with lean meat, cheese and avocado, Rice bowl with beans, vegetables and chicken/tofu, Pasta with olive oil, vegetables and protein source"
            },
            {
              name: "Dinner",
              suggestions: "Salmon with quinoa and roasted vegetables, Lean steak with baked potato and sautéed greens, Chicken thighs with sweet potato and steamed broccoli"
            },
            {
              name: "Snacks",
              suggestions: "Trail mix with dried fruits and nuts, Yogurt with granola and fruit, Cottage cheese with pineapple, Protein shake with fruit and milk"
            }
          ]
        };
      case 'diabetes':
        return {
          title: "Diabetes Management Diet",
          description: "A diet focused on blood sugar control and overall health",
          tips: [
            "Monitor carbohydrate intake and choose complex carbs",
            "Maintain consistent meal timing to stabilize blood sugar",
            "Increase fiber intake through vegetables, fruits, and whole grains",
            "Choose low glycemic index foods",
            "Limit added sugars and highly processed foods",
            "Stay well-hydrated with water"
          ],
          meals: [
            {
              name: "Breakfast",
              suggestions: "Vegetable egg white omelet with a slice of whole grain toast, Steel-cut oatmeal with cinnamon and a small amount of fruit, Greek yogurt with nuts and berries"
            },
            {
              name: "Lunch",
              suggestions: "Lentil soup with a side salad dressed with olive oil, Grilled chicken salad with mixed greens and vinaigrette, Quinoa bowl with vegetables and lean protein"
            },
            {
              name: "Dinner",
              suggestions: "Baked fish with steamed vegetables and a small portion of brown rice, Turkey meatballs with zucchini noodles, Tofu and vegetable stir-fry with minimal sauce"
            },
            {
              name: "Snacks",
              suggestions: "Small apple with a tablespoon of almond butter, Vegetable sticks with hummus, Hard-boiled egg, Small handful of nuts"
            }
          ]
        };
      case 'arthritis':
        return {
          title: "Anti-Inflammatory Diet for Arthritis",
          description: "Foods that may help reduce inflammation and joint pain",
          tips: [
            "Include omega-3 rich foods like fatty fish (salmon, sardines)",
            "Consume colorful fruits and vegetables rich in antioxidants",
            "Include anti-inflammatory spices like turmeric and ginger",
            "Limit foods that may trigger inflammation (red meat, processed foods)",
            "Choose olive oil as your primary fat source",
            "Consider limiting nightshade vegetables if they trigger symptoms"
          ],
          meals: [
            {
              name: "Breakfast",
              suggestions: "Chia seed pudding with berries, Turmeric smoothie with pineapple and ginger, Steel-cut oatmeal with walnuts and fresh fruit"
            },
            {
              name: "Lunch",
              suggestions: "Mediterranean salad with olive oil, lemon, and chickpeas, Lentil soup with turmeric and vegetables, Grilled salmon with steamed greens"
            },
            {
              name: "Dinner",
              suggestions: "Baked fish with herb sauce and roasted sweet potatoes, Stir-fried vegetables with ginger and turmeric, Brown rice bowl with beans, avocado, and greens"
            },
            {
              name: "Snacks",
              suggestions: "Walnuts and cherries, Green tea with honey, Pineapple with a sprinkle of cinnamon, Celery sticks with almond butter"
            }
          ]
        };
      case 'jaundice':
        return {
          title: "Diet Recommendations for Jaundice Recovery",
          description: "Foods to support liver function and recovery",
          tips: [
            "Stay well-hydrated with water, coconut water, and lemon water",
            "Choose easily digestible foods that don't strain the liver",
            "Include foods rich in vitamins and antioxidants",
            "Limit fat intake, especially saturated and trans fats",
            "Avoid alcohol completely",
            "Include natural liver-supporting foods like beetroot and carrots"
          ],
          meals: [
            {
              name: "Breakfast",
              suggestions: "Fresh fruit juice (apple, papaya), Plain oatmeal with honey, Vegetable smoothie with spinach and apple"
            },
            {
              name: "Lunch",
              suggestions: "Steamed vegetables with lemon juice, Clear vegetable soup, Light khichdi (rice and lentils)"
            },
            {
              name: "Dinner",
              suggestions: "Steamed fish with minimal spices, Vegetable soup with brown rice, Light dal (lentil soup) with steamed rice"
            },
            {
              name: "Snacks",
              suggestions: "Fresh fruit like papaya or apple, Vegetable juice (beetroot, carrot), Coconut water, Lemon water with honey"
            }
          ]
        };
      case 'loose-motion':
        return {
          title: "BRAT Diet for Digestive Issues",
          description: "Foods that help firm stools and are gentle on the digestive system",
          tips: [
            "Follow the BRAT diet: Bananas, Rice, Applesauce, Toast",
            "Stay hydrated with water and clear broths",
            "Avoid dairy, spicy foods, and high-fat foods temporarily",
            "Introduce foods gradually as symptoms improve",
            "Choose cooked vegetables over raw ones",
            "Consider probiotics once acute symptoms resolve"
          ],
          meals: [
            {
              name: "Breakfast",
              suggestions: "Plain toast with a small amount of honey, Rice porridge (congee), Banana (ripe but still firm)"
            },
            {
              name: "Lunch",
              suggestions: "Plain white rice with small amount of boiled chicken, Vegetable broth with white rice, Plain baked potato"
            },
            {
              name: "Dinner",
              suggestions: "Plain pasta with olive oil, Boiled white rice with steamed carrots, Baked chicken (no skin) with white rice"
            },
            {
              name: "Snacks",
              suggestions: "Applesauce, Plain crackers, Banana, Rice cakes"
            }
          ]
        };
      default:
        return {
          title: "Balanced Diet Recommendations",
          description: "A balanced diet for overall health and wellbeing",
          tips: [
            "Aim for a variety of foods from all food groups",
            "Include at least 5 portions of fruits and vegetables daily",
            "Choose whole grains over refined grains",
            "Include lean proteins from various sources",
            "Limit added sugars, salt, and unhealthy fats",
            "Stay well-hydrated throughout the day"
          ],
          meals: [
            {
              name: "Breakfast",
              suggestions: "Whole grain cereal with milk and fruit, Eggs with whole grain toast and avocado, Greek yogurt with berries and nuts"
            },
            {
              name: "Lunch",
              suggestions: "Sandwich on whole grain bread with lean protein and vegetables, Grain bowl with mixed vegetables and protein, Hearty vegetable soup with whole grain roll"
            },
            {
              name: "Dinner",
              suggestions: "Baked fish with roasted vegetables and quinoa, Stir-fry with lean protein and plenty of vegetables, Bean chili with mixed greens"
            },
            {
              name: "Snacks",
              suggestions: "Fruit with a handful of nuts, Vegetable sticks with hummus, Greek yogurt, Hard-boiled egg"
            }
          ]
        };
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Utensils className="h-5 w-5 text-green-500" />
          Diet Recommendation Tool
        </CardTitle>
        <CardDescription>Get personalized diet suggestions based on your health goals</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {!showResults ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Enter your age"
                  min="1"
                  max="120"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select value={gender} onValueChange={setGender}>
                  <SelectTrigger id="gender">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="Enter weight in kg"
                  min="1"
                  max="300"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="Enter height in cm"
                  min="50"
                  max="250"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="activity">Activity Level</Label>
              <Select value={activityLevel} onValueChange={setActivityLevel}>
                <SelectTrigger id="activity">
                  <SelectValue placeholder="Select activity level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">Sedentary (little or no exercise)</SelectItem>
                  <SelectItem value="light">Light (exercise 1-3 days/week)</SelectItem>
                  <SelectItem value="moderate">Moderate (exercise 3-5 days/week)</SelectItem>
                  <SelectItem value="active">Active (exercise 6-7 days/week)</SelectItem>
                  <SelectItem value="very-active">Very Active (hard exercise daily)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Diet Goal</Label>
              <RadioGroup value={dietGoal} onValueChange={(value) => setDietGoal(value as DietGoal)} className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="weight-loss" id="weight-loss" />
                  <Label htmlFor="weight-loss" className="font-normal">Weight Loss</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="weight-gain" id="weight-gain" />
                  <Label htmlFor="weight-gain" className="font-normal">Weight Gain</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="maintenance" id="maintenance" />
                  <Label htmlFor="maintenance" className="font-normal">Maintenance</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="diabetes" id="diabetes" />
                  <Label htmlFor="diabetes" className="font-normal">Diabetes Management</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="arthritis" id="arthritis" />
                  <Label htmlFor="arthritis" className="font-normal">Arthritis</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="jaundice" id="jaundice" />
                  <Label htmlFor="jaundice" className="font-normal">Jaundice Recovery</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="loose-motion" id="loose-motion" />
                  <Label htmlFor="loose-motion" className="font-normal">Digestive Issues</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label>Dietary Preferences & Restrictions</Label>
              <div className="flex items-center space-x-2 mb-2">
                <Checkbox id="vegetarian" checked={vegetarian} onCheckedChange={(checked) => setVegetarian(checked as boolean)} />
                <label htmlFor="vegetarian" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Vegetarian
                </label>
              </div>
              
              <Label className="mt-4 mb-2 block">Allergies & Intolerances</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {['Dairy', 'Nuts', 'Eggs', 'Soy', 'Wheat', 'Seafood'].map((allergy) => (
                  <div key={allergy} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`allergy-${allergy.toLowerCase()}`} 
                      checked={allergies.includes(allergy.toLowerCase())} 
                      onCheckedChange={() => toggleAllergy(allergy.toLowerCase())}
                    />
                    <label 
                      htmlFor={`allergy-${allergy.toLowerCase()}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {allergy}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={generateDietPlan} className="w-full">
              Generate Diet Recommendations
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold">{getDietTips().title}</h3>
              <Button variant="outline" onClick={() => setShowResults(false)}>
                Edit Info
              </Button>
            </div>
            
            <p className="text-gray-600">{getDietTips().description}</p>
            
            <Tabs defaultValue="meal-plan">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="meal-plan">Meal Plan</TabsTrigger>
                <TabsTrigger value="tips">Dietary Tips</TabsTrigger>
                <TabsTrigger value="foods">Recommended Foods</TabsTrigger>
              </TabsList>
              
              <TabsContent value="meal-plan" className="space-y-4 mt-4">
                {getDietTips().meals.map((meal, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Utensils className="h-4 w-4 text-green-500" />
                      {meal.name}
                    </h4>
                    <p className="text-sm text-gray-600">{meal.suggestions}</p>
                  </div>
                ))}
              </TabsContent>
              
              <TabsContent value="tips" className="mt-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <ul className="space-y-2">
                    {getDietTips().tips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="bg-green-100 text-green-700 rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <span className="text-green-800">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>
              
              <TabsContent value="foods" className="mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-3 text-green-700">Foods to Include</h4>
                    <ul className="space-y-1 text-sm">
                      {dietGoal === 'weight-loss' && (
                        <>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Leafy greens (spinach, kale)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Lean proteins (chicken, fish, tofu)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> High-fiber fruits (berries, apples)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Whole grains (oats, brown rice)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Low-fat dairy or alternatives</li>
                        </>
                      )}
                      {dietGoal === 'weight-gain' && (
                        <>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Protein-rich foods (meat, beans)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Starchy vegetables (potatoes, corn)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Healthy fats (avocado, nuts, olive oil)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Full-fat dairy products</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Whole grain breads and pastas</li>
                        </>
                      )}
                      {dietGoal === 'diabetes' && (
                        <>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Non-starchy vegetables</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Whole grains (in moderation)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Lean proteins</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Healthy fats (nuts, olive oil)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Low glycemic index fruits</li>
                        </>
                      )}
                      {dietGoal === 'arthritis' && (
                        <>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Fatty fish (salmon, sardines)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Colorful fruits and vegetables</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Olive oil</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Nuts and seeds</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Anti-inflammatory spices (turmeric, ginger)</li>
                        </>
                      )}
                      {dietGoal === 'jaundice' && (
                        <>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Fresh fruits (papaya, apple)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Vegetables (carrot, beetroot)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Whole grains (in moderation)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Clear broths</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Fresh fruit juices</li>
                        </>
                      )}
                      {dietGoal === 'loose-motion' && (
                        <>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Bananas</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> White rice</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Applesauce</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Toast (plain)</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Clear broths</li>
                        </>
                      )}
                      {dietGoal === 'maintenance' && (
                        <>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Variety of fruits and vegetables</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Whole grains</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Lean proteins</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Healthy fats</li>
                          <li className="flex items-center gap-2"><Salad className="h-4 w-4 text-green-500" /> Low-fat dairy or alternatives</li>
                        </>
                      )}
                    </ul>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-3 text-red-700">Foods to Limit</h4>
                    <ul className="space-y-1 text-sm">
                      {dietGoal === 'weight-loss' && (
                        <>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Processed foods</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Added sugars and sweets</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Refined carbohydrates</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> High-fat dairy products</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Alcohol</li>
                        </>
                      )}
                      {dietGoal === 'weight-gain' && (
                        <>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Low-calorie foods as main meals</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Diet or "light" products</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Excessive caffeine</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Smoking</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Excessive alcohol</li>
                        </>
                      )}
                      {dietGoal === 'diabetes' && (
                        <>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Added sugars and sweets</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Refined carbohydrates</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Sweetened beverages</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Processed meats</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Excessive alcohol</li>
                        </>
                      )}
                      {dietGoal === 'arthritis' && (
                        <>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Processed foods</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Red meats</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Added sugars</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Alcohol</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Potentially nightshade vegetables</li>
                        </>
                      )}
                      {dietGoal === 'jaundice' && (
                        <>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Alcohol (avoid completely)</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Fatty foods</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Fried foods</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Processed foods</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Spicy foods</li>
                        </>
                      )}
                      {dietGoal === 'loose-motion' && (
                        <>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Dairy products</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Fatty or fried foods</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Spicy foods</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Raw vegetables</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Caffeine and alcohol</li>
                        </>
                      )}
                      {dietGoal === 'maintenance' && (
                        <>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Excessive processed foods</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Added sugars</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Trans fats</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Excessive sodium</li>
                          <li className="flex items-center gap-2"><Info className="h-4 w-4 text-red-500" /> Excessive alcohol</li>
                        </>
                      )}
                    </ul>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="mt-4 p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium mb-2 text-green-700">Important Note</h4>
              <p className="text-sm text-green-600">
                These diet recommendations are general guidelines based on your provided information. Individual nutritional needs can vary. Please consult with a registered dietitian or healthcare provider before making significant changes to your diet, especially if you have underlying health conditions.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DietRecommendation;
