
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { diseases } from "@/lib/data";

const commonSymptoms = [
  "Fever", "Headache", "Fatigue", "Nausea", "Cough",
  "Shortness of breath", "Chest pain", "Abdominal pain",
  "Joint pain", "Rash", "Dizziness", "Vomiting"
];

const formSchema = z.object({
  age: z.string().min(1, "Age is required"),
  gender: z.string().min(1, "Gender is required"),
  mainSymptom: z.string().min(3, "Please describe your main symptom"),
  duration: z.string().min(1, "Duration is required"),
  additionalSymptoms: z.array(z.string()).optional(),
  description: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const SymptomChecker = () => {
  const [results, setResults] = useState<Array<{name: string, likelihood: string, description: string}>>([]);
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: "",
      gender: "",
      mainSymptom: "",
      duration: "",
      additionalSymptoms: [],
      description: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    // This is a simplified algorithm to match symptoms to diseases
    // In a real application, this would be much more sophisticated
    
    const allUserSymptoms = [
      data.mainSymptom.toLowerCase(),
      ...(data.additionalSymptoms || []).map(s => s.toLowerCase()),
      ...(data.description ? data.description.toLowerCase().split(/[\s,.]+/) : [])
    ];
    
    // Score each disease based on symptom match
    const scoredDiseases = diseases.map(disease => {
      const diseaseSymptoms = disease.symptoms.map(s => s.toLowerCase());
      
      // Count matching symptoms
      const matchCount = allUserSymptoms.filter(userSymptom => 
        diseaseSymptoms.some(diseaseSymptom => 
          diseaseSymptom.includes(userSymptom) || userSymptom.includes(diseaseSymptom)
        )
      ).length;
      
      // Calculate a simplified score
      const score = matchCount / diseaseSymptoms.length;
      
      return {
        name: disease.name,
        score,
        description: disease.description
      };
    });
    
    // Sort by score and take top 3
    const topMatches = scoredDiseases
      .filter(d => d.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(match => ({
        name: match.name,
        likelihood: match.score > 0.7 ? "High" : match.score > 0.4 ? "Medium" : "Low",
        description: match.description
      }));
    
    // If no matches found, provide a default response
    if (topMatches.length === 0) {
      setResults([{
        name: "No specific match found",
        likelihood: "N/A",
        description: "Based on the information provided, we couldn't identify a specific condition. Please consult with a healthcare professional for proper diagnosis."
      }]);
    } else {
      setResults(topMatches);
    }
    
    setShowResults(true);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 animate-fade-in">
      <Card className="w-full shadow-lg">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100">
          <CardTitle className="text-2xl font-bold flex items-center gap-2 text-medico-800">
            <Search className="h-6 w-6 text-medico-600" />
            Symptom Checker
          </CardTitle>
          <CardDescription>
            Enter your symptoms to get possible conditions. This tool is for informational purposes only and does not replace medical advice.
          </CardDescription>
        </CardHeader>
        
        {!showResults ? (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <CardContent className="pt-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your age" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gender</FormLabel>
                        <FormControl>
                          <select 
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                            {...field}
                          >
                            <option value="">Select gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                          </select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="mainSymptom"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Main Symptom</FormLabel>
                      <FormControl>
                        <Input placeholder="E.g., headache, fever, cough" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration</FormLabel>
                      <FormControl>
                        <select 
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                          {...field}
                        >
                          <option value="">How long have you had symptoms?</option>
                          <option value="hours">Hours</option>
                          <option value="days">Days</option>
                          <option value="weeks">Weeks</option>
                          <option value="months">Months</option>
                        </select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="additionalSymptoms"
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel>Additional Symptoms</FormLabel>
                        <FormDescription>
                          Select any other symptoms you're experiencing
                        </FormDescription>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {commonSymptoms.map((symptom) => (
                          <FormField
                            key={symptom}
                            control={form.control}
                            name="additionalSymptoms"
                            render={({ field }) => {
                              return (
                                <FormItem
                                  key={symptom}
                                  className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(symptom)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...field.value || [], symptom])
                                          : field.onChange(
                                              field.value?.filter(
                                                (value) => value !== symptom
                                              )
                                            )
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="text-sm font-normal">
                                    {symptom}
                                  </FormLabel>
                                </FormItem>
                              )
                            }}
                          />
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Additional Details</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Provide any additional information about your symptoms or medical history"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="text-sm text-gray-500 italic">
                  <p>This tool is for informational purposes only. Always consult with a healthcare professional for medical advice.</p>
                </div>
              </CardContent>
              
              <CardFooter className="flex justify-between border-t p-6 bg-gray-50">
                <Button type="button" variant="outline" onClick={() => form.reset()}>
                  Reset
                </Button>
                <Button type="submit" className="bg-medico-600 hover:bg-medico-700">
                  Check Symptoms
                </Button>
              </CardFooter>
            </form>
          </Form>
        ) : (
          <div className="animate-fade-in">
            <CardContent className="pt-6">
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2">Possible Conditions</h3>
                <p className="text-sm text-gray-500 mb-4">
                  Based on the information you provided, here are some potential matches. This is not a diagnosis.
                </p>
                
                <div className="space-y-4">
                  {results.map((result, index) => (
                    <div key={index} className="border rounded-lg p-4 transition-all hover:shadow-md">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-medico-800 font-medium">{result.name}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          result.likelihood === "High" 
                            ? "bg-red-100 text-red-800" 
                            : result.likelihood === "Medium" 
                              ? "bg-yellow-100 text-yellow-800" 
                              : "bg-green-100 text-green-800"
                        }`}>
                          {result.likelihood} match
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{result.description}</p>
                      <div className="mt-2">
                        <Button 
                          variant="link" 
                          className="p-0 h-auto text-medico-600"
                          onClick={() => navigate(`/details/disease/${result.name.toLowerCase().replace(/\s+/g, '-')}`)}
                        >
                          Learn more
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Important:</strong> This symptom checker provides general information only. It is not a substitute for professional medical advice, diagnosis, or treatment. If you're experiencing severe symptoms, seek medical attention immediately.
                </p>
              </div>
            </CardContent>
            
            <CardFooter className="flex justify-between border-t p-6 bg-gray-50">
              <Button variant="outline" onClick={() => {
                setShowResults(false);
                form.reset();
              }}>
                Start Over
              </Button>
              <Button className="bg-medico-600 hover:bg-medico-700" onClick={() => navigate("/diseases")}>
                Browse All Conditions
              </Button>
            </CardFooter>
          </div>
        )}
      </Card>
    </div>
  );
};

export default SymptomChecker;
