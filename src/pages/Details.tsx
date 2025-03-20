
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { diseases, medications, viruses, Disease, Medication, Virus } from "@/lib/data";
import { 
  ChevronRight, 
  Heart, 
  Pill, 
  Bug, // Using Bug icon instead of Virus
  ChevronLeft, 
  AlertCircle, 
  CheckCircle, 
  ShieldAlert,
  Info,
  Clock,
  Thermometer,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

type ItemType = "disease" | "medication" | "virus";

const Details = () => {
  const { type, id } = useParams<{ type: ItemType; id: string }>();
  const navigate = useNavigate();
  const [item, setItem] = useState<Disease | Medication | Virus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setError(null);

    if (!type || !id) {
      setError("Invalid URL parameters");
      setLoading(false);
      return;
    }

    let foundItem = null;

    switch (type) {
      case "disease":
        foundItem = diseases.find(d => d.id === id);
        break;
      case "medication":
        foundItem = medications.find(m => m.id === id);
        break;
      case "virus":
        foundItem = viruses.find(v => v.id === id);
        break;
      default:
        setError(`Invalid type: ${type}`);
    }

    if (!foundItem) {
      setError(`${type} not found: ${id}`);
    } else {
      setItem(foundItem);
    }

    setLoading(false);
  }, [type, id]);

  const getItemColorClass = (): string => {
    switch (type) {
      case "disease":
        return "text-red-500 bg-red-50";
      case "medication":
        return "text-green-500 bg-green-50";
      case "virus":
        return "text-purple-500 bg-purple-50";
      default:
        return "text-medico-500 bg-medico-50";
    }
  };

  const getItemIcon = () => {
    switch (type) {
      case "disease":
        return <Heart size={24} />;
      case "medication":
        return <Pill size={24} />;
      case "virus":
        return <Bug size={24} />; // Using Bug icon instead of Virus
      default:
        return <Info size={24} />;
    }
  };

  const getBreadcrumbPath = (): string => {
    switch (type) {
      case "disease":
        return "/diseases";
      case "medication":
        return "/medications";
      case "virus":
        return "/viruses";
      default:
        return "/";
    }
  };

  const getBreadcrumbTitle = (): string => {
    switch (type) {
      case "disease":
        return "Diseases";
      case "medication":
        return "Medications";
      case "virus":
        return "Viruses";
      default:
        return "Home";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-32 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-medico-100 mx-auto flex items-center justify-center mb-4 animate-pulse-soft">
              {getItemIcon()}
            </div>
            <p className="text-gray-600">Loading information...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-32 flex items-center justify-center">
          <div className="text-center max-w-md px-4">
            <div className="w-16 h-16 rounded-full bg-red-100 mx-auto flex items-center justify-center mb-4">
              <AlertCircle size={24} className="text-red-500" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Information Not Found</h2>
            <p className="text-gray-600 mb-6">{error || "The requested information could not be found."}</p>
            <button 
              onClick={() => navigate(getBreadcrumbPath())}
              className="px-6 py-2 bg-medico-500 text-white rounded-full hover:bg-medico-600 transition-colors"
            >
              Go Back
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Render based on item type
  if (type === "disease") {
    const disease = item as Disease;
    
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-24">
          {/* Header */}
          <section className="py-8 bg-gradient-to-b from-red-50 to-white">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center text-sm text-gray-600 mb-4">
                  <Link to="/" className="hover:text-medico-600">Home</Link>
                  <ChevronRight size={14} className="mx-2" />
                  <Link to="/diseases" className="hover:text-medico-600">Diseases</Link>
                  <ChevronRight size={14} className="mx-2" />
                  <span className="text-gray-900 font-medium">{disease.name}</span>
                </div>
                
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getItemColorClass()}`}>
                    {getItemIcon()}
                  </div>
                  <div className="ml-4">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{disease.name}</h1>
                    <p className="text-gray-600">Disease Information</p>
                  </div>
                </div>
                
                <div className="flex overflow-x-auto pb-2 mb-6 gap-2">
                  <button 
                    onClick={() => setActiveTab("overview")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "overview" ? "bg-red-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Overview
                  </button>
                  <button 
                    onClick={() => setActiveTab("symptoms")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "symptoms" ? "bg-red-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Symptoms
                  </button>
                  <button 
                    onClick={() => setActiveTab("causes")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "causes" ? "bg-red-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Causes
                  </button>
                  <button 
                    onClick={() => setActiveTab("precautions")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "precautions" ? "bg-red-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Prevention
                  </button>
                  <button 
                    onClick={() => setActiveTab("treatment")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "treatment" ? "bg-red-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Treatment
                  </button>
                </div>
              </div>
            </div>
          </section>
          
          {/* Content */}
          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8">
                {activeTab === "overview" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">About {disease.name}</h2>
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      {disease.description}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                      <div className="p-6 bg-gray-50 rounded-xl">
                        <div className="flex items-center mb-4">
                          <Thermometer size={20} className="text-red-500 mr-2" />
                          <h3 className="text-lg font-medium">Key Symptoms</h3>
                        </div>
                        <ul className="space-y-2">
                          {disease.symptoms.slice(0, 4).map((symptom, index) => (
                            <li key={index} className="flex items-start">
                              <span className="text-red-500 mr-2 mt-1">•</span>
                              <span>{symptom}</span>
                            </li>
                          ))}
                          {disease.symptoms.length > 4 && (
                            <li className="text-sm text-gray-500 italic">
                              + {disease.symptoms.length - 4} more symptoms
                            </li>
                          )}
                        </ul>
                      </div>
                      
                      <div className="p-6 bg-gray-50 rounded-xl">
                        <div className="flex items-center mb-4">
                          <ShieldAlert size={20} className="text-red-500 mr-2" />
                          <h3 className="text-lg font-medium">Preventive Measures</h3>
                        </div>
                        <ul className="space-y-2">
                          {disease.precautions.slice(0, 4).map((precaution, index) => (
                            <li key={index} className="flex items-start">
                              <span className="text-red-500 mr-2 mt-1">•</span>
                              <span>{precaution}</span>
                            </li>
                          ))}
                          {disease.precautions.length > 4 && (
                            <li className="text-sm text-gray-500 italic">
                              + {disease.precautions.length - 4} more precautions
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
                
                {activeTab === "symptoms" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">Symptoms of {disease.name}</h2>
                    <p className="text-gray-700 mb-6">
                      The following symptoms may indicate {disease.name}. Note that symptoms can vary in severity and not all individuals will experience all symptoms.
                    </p>
                    
                    <div className="bg-red-50 p-6 rounded-xl mb-6">
                      <div className="flex items-center mb-4">
                        <AlertCircle size={20} className="text-red-500 mr-2" />
                        <p className="text-red-700 font-medium">
                          If you experience severe symptoms, seek medical attention immediately.
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {disease.symptoms.map((symptom, index) => (
                        <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
                          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                            <span className="text-red-500 font-medium">{index + 1}</span>
                          </div>
                          <div>
                            <p className="text-gray-800">{symptom}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeTab === "causes" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">Causes of {disease.name}</h2>
                    <p className="text-gray-700 mb-6">
                      {disease.name} can be caused by various factors. Understanding these causes can help in prevention and management.
                    </p>
                    
                    <div className="space-y-4">
                      {disease.causes.map((cause, index) => (
                        <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
                          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                            <span className="text-amber-500 font-medium">{index + 1}</span>
                          </div>
                          <div>
                            <p className="text-gray-800">{cause}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeTab === "precautions" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">Prevention of {disease.name}</h2>
                    <p className="text-gray-700 mb-6">
                      Taking these preventive measures can help reduce the risk of developing {disease.name} or manage its progression.
                    </p>
                    
                    <div className="space-y-4">
                      {disease.precautions.map((precaution, index) => (
                        <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
                          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                            <CheckCircle size={16} className="text-green-500" />
                          </div>
                          <div>
                            <p className="text-gray-800">{precaution}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeTab === "treatment" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">Treatment Options for {disease.name}</h2>
                    <p className="text-gray-700 mb-6">
                      The treatment approach for {disease.name} may vary based on individual factors, severity, and medical history. Always consult with a healthcare professional for personalized advice.
                    </p>
                    
                    <div className="bg-blue-50 p-6 rounded-xl mb-6">
                      <div className="flex items-center mb-4">
                        <Info size={20} className="text-blue-500 mr-2" />
                        <p className="text-blue-700 font-medium">
                          Treatment information is for general knowledge only and not a substitute for professional medical advice.
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {disease.treatmentOptions.map((treatment, index) => (
                        <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                            <span className="text-blue-500 font-medium">{index + 1}</span>
                          </div>
                          <div>
                            <p className="text-gray-800">{treatment}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
          
          {/* Back Button */}
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
              <Link 
                to="/diseases" 
                className="inline-flex items-center text-gray-600 hover:text-medico-600 transition-colors"
              >
                <ChevronLeft size={16} className="mr-1" /> Back to all diseases
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  } else if (type === "medication") {
    const medication = item as Medication;
    
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-24">
          {/* Header */}
          <section className="py-8 bg-gradient-to-b from-green-50 to-white">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center text-sm text-gray-600 mb-4">
                  <Link to="/" className="hover:text-medico-600">Home</Link>
                  <ChevronRight size={14} className="mx-2" />
                  <Link to="/medications" className="hover:text-medico-600">Medications</Link>
                  <ChevronRight size={14} className="mx-2" />
                  <span className="text-gray-900 font-medium">{medication.name}</span>
                </div>
                
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getItemColorClass()}`}>
                    {getItemIcon()}
                  </div>
                  <div className="ml-4">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{medication.name}</h1>
                    <p className="text-gray-600">Medication Information</p>
                  </div>
                </div>
                
                <div className="flex overflow-x-auto pb-2 mb-6 gap-2">
                  <button 
                    onClick={() => setActiveTab("overview")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "overview" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Overview
                  </button>
                  <button 
                    onClick={() => setActiveTab("usage")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "usage" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Usage
                  </button>
                  <button 
                    onClick={() => setActiveTab("side-effects")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "side-effects" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Side Effects
                  </button>
                  <button 
                    onClick={() => setActiveTab("precautions")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "precautions" ? "bg-green-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Precautions
                  </button>
                </div>
              </div>
            </div>
          </section>
          
          {/* Content */}
          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8">
                {activeTab === "overview" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">About {medication.name}</h2>
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      {medication.description}
                    </p>
                    
                    <div className="bg-green-50 p-6 rounded-xl mb-6">
                      <div className="flex items-center mb-2">
                        <Info size={20} className="text-green-600 mr-2" />
                        <p className="text-green-800 font-medium">
                          Dosage Information
                        </p>
                      </div>
                      <p className="text-gray-700">
                        {medication.dosageInfo}
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                      <div className="p-6 bg-gray-50 rounded-xl">
                        <div className="flex items-center mb-4">
                          <Clock size={20} className="text-green-600 mr-2" />
                          <h3 className="text-lg font-medium">When To Use</h3>
                        </div>
                        <ul className="space-y-2">
                          {medication.whenToUse.slice(0, 4).map((use, index) => (
                            <li key={index} className="flex items-start">
                              <span className="text-green-500 mr-2 mt-1">•</span>
                              <span>{use}</span>
                            </li>
                          ))}
                          {medication.whenToUse.length > 4 && (
                            <li className="text-sm text-gray-500 italic">
                              + {medication.whenToUse.length - 4} more uses
                            </li>
                          )}
                        </ul>
                      </div>
                      
                      <div className="p-6 bg-gray-50 rounded-xl">
                        <div className="flex items-center mb-4">
                          <AlertCircle size={20} className="text-amber-500 mr-2" />
                          <h3 className="text-lg font-medium">Side Effects</h3>
                        </div>
                        <ul className="space-y-2">
                          {medication.sideEffects.slice(0, 4).map((effect, index) => (
                            <li key={index} className="flex items-start">
                              <span className="text-amber-500 mr-2 mt-1">•</span>
                              <span>{effect}</span>
                            </li>
                          ))}
                          {medication.sideEffects.length > 4 && (
                            <li className="text-sm text-gray-500 italic">
                              + {medication.sideEffects.length - 4} more side effects
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
                
                {activeTab === "usage" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">How to Use {medication.name}</h2>
                    <p className="text-gray-700 mb-6">
                      {medication.usageInstructions}
                    </p>
                    
                    <div className="bg-blue-50 p-6 rounded-xl mb-6">
                      <div className="flex items-start mb-2">
                        <Info size={20} className="text-blue-500 mr-2 mt-1" />
                        <div>
                          <p className="text-blue-700 font-medium">Important Dosage Information</p>
                          <p className="text-gray-700 mt-1">{medication.dosageInfo}</p>
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-4">When To Use {medication.name}</h3>
                    <div className="space-y-4 mb-8">
                      {medication.whenToUse.map((use, index) => (
                        <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
                          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                            <CheckCircle size={16} className="text-green-500" />
                          </div>
                          <div>
                            <p className="text-gray-800">{use}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeTab === "side-effects" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">Side Effects of {medication.name}</h2>
                    <p className="text-gray-700 mb-6">
                      Like all medications, {medication.name} may cause side effects, although not everyone experiences them. Contact your healthcare provider if you experience any severe or persistent side effects.
                    </p>
                    
                    <div className="bg-amber-50 p-6 rounded-xl mb-6">
                      <div className="flex items-center mb-2">
                        <AlertCircle size={20} className="text-amber-500 mr-2" />
                        <p className="text-amber-700 font-medium">
                          Seek immediate medical attention if you experience severe allergic reactions or serious side effects.
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {medication.sideEffects.map((effect, index) => (
                        <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
                          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                            <span className="text-amber-500 font-medium">{index + 1}</span>
                          </div>
                          <div>
                            <p className="text-gray-800">{effect}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeTab === "precautions" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">Precautions When Taking {medication.name}</h2>
                    <p className="text-gray-700 mb-6">
                      Before taking {medication.name}, be aware of these important precautions and safety considerations.
                    </p>
                    
                    <div className="bg-red-50 p-6 rounded-xl mb-6">
                      <div className="flex items-center mb-2">
                        <ShieldAlert size={20} className="text-red-500 mr-2" />
                        <p className="text-red-700 font-medium">
                          Always consult your healthcare provider before starting, stopping, or changing the dosage of any medication.
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {medication.precautions.map((precaution, index) => (
                        <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
                          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                            <AlertCircle size={16} className="text-red-500" />
                          </div>
                          <div>
                            <p className="text-gray-800">{precaution}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
          
          {/* Back Button */}
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
              <Link 
                to="/medications" 
                className="inline-flex items-center text-gray-600 hover:text-medico-600 transition-colors"
              >
                <ChevronLeft size={16} className="mr-1" /> Back to all medications
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  } else if (type === "virus") {
    const virus = item as Virus;
    
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-24">
          {/* Header */}
          <section className="py-8 bg-gradient-to-b from-purple-50 to-white">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center text-sm text-gray-600 mb-4">
                  <Link to="/" className="hover:text-medico-600">Home</Link>
                  <ChevronRight size={14} className="mx-2" />
                  <Link to="/viruses" className="hover:text-medico-600">Viruses</Link>
                  <ChevronRight size={14} className="mx-2" />
                  <span className="text-gray-900 font-medium">{virus.name}</span>
                </div>
                
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getItemColorClass()}`}>
                    {getItemIcon()}
                  </div>
                  <div className="ml-4">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{virus.name}</h1>
                    <p className="text-gray-600">Virus Information</p>
                  </div>
                </div>
                
                <div className="flex overflow-x-auto pb-2 mb-6 gap-2">
                  <button 
                    onClick={() => setActiveTab("overview")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "overview" ? "bg-purple-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Overview
                  </button>
                  <button 
                    onClick={() => setActiveTab("symptoms")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "symptoms" ? "bg-purple-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Symptoms
                  </button>
                  <button 
                    onClick={() => setActiveTab("transmission")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "transmission" ? "bg-purple-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Transmission
                  </button>
                  <button 
                    onClick={() => setActiveTab("prevention")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "prevention" ? "bg-purple-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Prevention
                  </button>
                  <button 
                    onClick={() => setActiveTab("treatment")}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                      activeTab === "treatment" ? "bg-purple-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    Treatment
                  </button>
                </div>
              </div>
            </div>
          </section>
          
          {/* Content */}
          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8">
                {activeTab === "overview" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">About {virus.name}</h2>
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      {virus.description}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                      <div className="p-6 bg-gray-50 rounded-xl">
                        <div className="flex items-center mb-4">
                          <Thermometer size={20} className="text-purple-500 mr-2" />
                          <h3 className="text-lg font-medium">Key Symptoms</h3>
                        </div>
                        <ul className="space-y-2">
                          {virus.symptoms.slice(0, 4).map((symptom, index) => (
                            <li key={index} className="flex items-start">
                              <span className="text-purple-500 mr-2 mt-1">•</span>
                              <span>{symptom}</span>
                            </li>
                          ))}
                          {virus.symptoms.length > 4 && (
                            <li className="text-sm text-gray-500 italic">
                              + {virus.symptoms.length - 4} more symptoms
                            </li>
                          )}
                        </ul>
                      </div>
                      
                      <div className="p-6 bg-gray-50 rounded-xl">
                        <div className="flex items-center mb-4">
                          <ShieldAlert size={20} className="text-purple-500 mr-2" />
                          <h3 className="text-lg font-medium">Prevention Methods</h3>
                        </div>
                        <ul className="space-y-2">
                          {virus.prevention.slice(0, 4).map((method, index) => (
                            <li key={index} className="flex items-start">
                              <span className="text-purple-500 mr-2 mt-1">•</span>
                              <span>{method}</span>
                            </li>
                          ))}
                          {virus.prevention.length > 4 && (
                            <li className="text-sm text-gray-500 italic">
                              + {virus.prevention.length - 4} more prevention methods
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                    
                    <div className="mt-8 p-6 bg-purple-50 rounded-xl">
                      <div className="flex items-center mb-4">
                        <Activity size={20} className="text-purple-600 mr-2" />
                        <h3 className="text-lg font-medium">Treatment Approach</h3>
                      </div>
                      <p className="text-gray-700">{virus.treatment}</p>
                    </div>
                  </div>
                )}
                
                {activeTab === "symptoms" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">Symptoms of {virus.name} Infection</h2>
                    <p className="text-gray-700 mb-6">
                      The following symptoms may indicate an infection with {virus.name}. Symptoms can vary in severity and may develop gradually.
                    </p>
                    
                    <div className="bg-purple-50 p-6 rounded-xl mb-6">
                      <div className="flex items-center mb-4">
                        <AlertCircle size={20} className="text-purple-600 mr-2" />
                        <p className="text-purple-800 font-medium">
                          If you experience severe symptoms or are in a high-risk group, seek medical attention promptly.
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {virus.symptoms.map((symptom, index) => (
                        <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
                          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                            <span className="text-purple-600 font-medium">{index + 1}</span>
                          </div>
                          <div>
                            <p className="text-gray-800">{symptom}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeTab === "transmission" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">How {virus.name} Spreads</h2>
                    <p className="text-gray-700 mb-6">
                      Understanding how {virus.name} is transmitted is crucial for effective prevention.
                    </p>
                    
                    <div className="space-y-4">
                      {virus.transmission.map((method, index) => (
                        <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
                          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                            <span className="text-blue-600 font-medium">{index + 1}</span>
                          </div>
                          <div>
                            <p className="text-gray-800">{method}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeTab === "prevention" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">Preventing {virus.name} Infection</h2>
                    <p className="text-gray-700 mb-6">
                      The following preventive measures can help reduce the risk of contracting and spreading {virus.name}.
                    </p>
                    
                    <div className="space-y-4">
                      {virus.prevention.map((method, index) => (
                        <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
                          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                            <CheckCircle size={16} className="text-green-600" />
                          </div>
                          <div>
                            <p className="text-gray-800">{method}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeTab === "treatment" && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-semibold mb-4">Treatment for {virus.name} Infection</h2>
                    <p className="text-gray-700 mb-6">
                      Treatment options and approaches for managing {virus.name} infection:
                    </p>
                    
                    <div className="bg-blue-50 p-6 rounded-xl mb-6">
                      <div className="flex items-center mb-2">
                        <Info size={20} className="text-blue-600 mr-2" />
                        <p className="text-blue-800 font-medium">
                          Treatment Information
                        </p>
                      </div>
                      <p className="text-gray-700">{virus.treatment}</p>
                    </div>
                    
                    <div className="p-6 bg-amber-50 rounded-xl">
                      <div className="flex items-center mb-2">
                        <AlertCircle size={20} className="text-amber-600 mr-2" />
                        <p className="text-amber-800 font-medium">
                          Important Reminder
                        </p>
                      </div>
                      <p className="text-gray-700">
                        This information is for educational purposes only. Always consult with a healthcare professional for diagnosis and treatment recommendations specific to your situation.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
          
          {/* Back Button */}
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto">
              <Link 
                to="/viruses" 
                className="inline-flex items-center text-gray-600 hover:text-medico-600 transition-colors"
              >
                <ChevronLeft size={16} className="mr-1" /> Back to all viruses
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  return null;
};

export default Details;
