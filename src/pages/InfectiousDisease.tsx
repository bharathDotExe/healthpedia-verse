
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SearchBar from "@/components/ui/SearchBar";
import { viruses, searchMedicalData } from "@/lib/data";
import { Microscope, ChevronRight, Bug, Virus, TestTube } from "lucide-react";
import { cn } from "@/lib/utils";

// Create a simplified infectious disease interface for now
// We'll use viruses data as a placeholder until we have proper infectious disease data
interface InfectiousDisease {
  id: string;
  name: string;
  description: string;
  category: "bacterial" | "viral" | "fungal" | "parasitic";
  symptoms: string[];
  transmission: string[];
  prevention: string[];
  treatment: string;
}

// Temporary data - ideally this would be in the data.ts file
const infectiousDiseases: InfectiousDisease[] = [
  {
    id: "tuberculosis",
    name: "Tuberculosis (TB)",
    description: "A bacterial infection that primarily affects the lungs but can also affect other parts of the body.",
    category: "bacterial",
    symptoms: [
      "Persistent cough with blood-tinged sputum",
      "Fever",
      "Night sweats",
      "Weight loss",
      "Fatigue"
    ],
    transmission: [
      "Airborne droplets from coughs and sneezes",
      "Close and prolonged contact with infected individuals"
    ],
    prevention: [
      "BCG vaccination",
      "Early detection and treatment",
      "Infection control measures",
      "Good ventilation"
    ],
    treatment: "Combination of antibiotics typically taken for 6-9 months, including isoniazid, rifampin, ethambutol, and pyrazinamide."
  },
  {
    id: "malaria",
    name: "Malaria",
    description: "A parasitic infection transmitted by mosquitoes that affects red blood cells and the liver.",
    category: "parasitic",
    symptoms: [
      "Fever and chills",
      "Headache",
      "Sweating",
      "Fatigue",
      "Nausea and vomiting",
      "Muscle pain"
    ],
    transmission: [
      "Bite of an infected female Anopheles mosquito",
      "Mother to child during pregnancy",
      "Blood transfusions (rare)"
    ],
    prevention: [
      "Antimalarial medications",
      "Insecticide-treated mosquito nets",
      "Indoor residual spraying",
      "Eliminating mosquito breeding sites"
    ],
    treatment: "Antimalarial drugs such as chloroquine, artemisinin-based combination therapy (ACT), or others depending on the parasite species and local resistance patterns."
  },
  {
    id: "pneumonia",
    name: "Pneumonia",
    description: "An infection that inflames the air sacs in one or both lungs, which may fill with fluid.",
    category: "bacterial",
    symptoms: [
      "Chest pain when breathing or coughing",
      "Confusion (especially in older people)",
      "Cough with phlegm",
      "Fatigue",
      "Fever and chills",
      "Lower than normal body temperature (in adults older than 65 and people with weak immune systems)",
      "Nausea, vomiting, or diarrhea",
      "Shortness of breath"
    ],
    transmission: [
      "Inhalation of infectious particles",
      "Person-to-person contact"
    ],
    prevention: [
      "Pneumococcal vaccines",
      "Annual flu vaccine",
      "Good hygiene practices",
      "Avoiding smoking"
    ],
    treatment: "Antibiotics for bacterial pneumonia, antiviral medications for viral pneumonia, and supportive care including oxygen therapy when needed."
  }
];

const InfectiousDisease = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialSearch = queryParams.get("search") || "";
  
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [filteredDiseases, setFilteredDiseases] = useState(infectiousDiseases);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (initialSearch) {
      handleSearch(initialSearch);
    }
  }, [initialSearch]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setIsSearching(true);

    if (!query.trim()) {
      setFilteredDiseases(infectiousDiseases);
      setIsSearching(false);
      return;
    }

    // Simple search implementation - would be better to use the searchMedicalData function
    // but we'd need to update it to include infectious diseases
    const results = infectiousDiseases.filter(disease => 
      disease.name.toLowerCase().includes(query.toLowerCase()) ||
      disease.description.toLowerCase().includes(query.toLowerCase()) ||
      disease.symptoms.some(symptom => symptom.toLowerCase().includes(query.toLowerCase()))
    );
    
    setFilteredDiseases(results);
    
    // Update URL without refreshing
    const newUrl = query ? `?search=${encodeURIComponent(query)}` : "";
    window.history.pushState({}, "", `${window.location.pathname}${newUrl}`);
    
    setTimeout(() => {
      setIsSearching(false);
    }, 500);
  };

  // Function to get appropriate icon based on disease category
  const getCategoryIcon = (category: string) => {
    switch(category) {
      case "bacterial":
        return <Bug size={24} />; // Changed from Bacteria to Bug
      case "viral":
        return <Virus size={24} />;
      case "fungal":
        return <TestTube size={24} />;
      case "parasitic":
        return <Microscope size={24} />;
      default:
        return <Microscope size={24} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Header */}
        <section className="py-8 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <Link to="/" className="hover:text-medico-600">Home</Link>
                <ChevronRight size={14} className="mx-2" />
                <span className="text-gray-900 font-medium">Infectious Diseases</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Infectious Diseases
              </h1>
              <p className="text-gray-600 mb-6">
                Explore information about bacterial, viral, fungal, and parasitic infectious diseases, their symptoms, transmission, and prevention strategies.
              </p>
              
              <SearchBar
                placeholder="Search for infectious diseases by name or symptom..."
                onSearch={handleSearch}
                className="mb-6"
              />
            </div>
          </div>
        </section>
        
        {/* Infectious Diseases List */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            {searchQuery && (
              <div className="mb-8 text-center">
                <h2 className="text-xl font-medium">
                  {isSearching ? (
                    <span className="inline-flex items-center">
                      Searching<span className="animate-pulse">...</span>
                    </span>
                  ) : (
                    <span>
                      {filteredDiseases.length} {filteredDiseases.length === 1 ? 'result' : 'results'} for "{searchQuery}"
                    </span>
                  )}
                </h2>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDiseases.map((disease) => (
                <Link 
                  key={disease.id} 
                  to={`/details/infectious-disease/${disease.id}`}
                  className={cn(
                    "group glass-effect rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
                    "border border-gray-100 hover:border-blue-100"
                  )}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                      {getCategoryIcon(disease.category)}
                    </div>
                    <span className="text-sm text-gray-500 capitalize">{disease.category} disease</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">
                    {disease.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-3 line-clamp-2">
                    {disease.description}
                  </p>
                  
                  {disease.symptoms.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">Common symptoms:</p>
                      <div className="flex flex-wrap gap-2">
                        {disease.symptoms.slice(0, 3).map((symptom, index) => (
                          <span 
                            key={index} 
                            className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                          >
                            {symptom}
                          </span>
                        ))}
                        {disease.symptoms.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                            +{disease.symptoms.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center text-blue-600 font-medium text-sm transition-transform group-hover:translate-x-1">
                    Learn more <ChevronRight size={16} className="ml-1" />
                  </div>
                </Link>
              ))}
            </div>
            
            {filteredDiseases.length === 0 && !isSearching && (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <Microscope size={24} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-medium mb-2">No infectious diseases found</h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  We couldn't find any infectious diseases matching your search. Try using different keywords or browse our categories.
                </p>
                <button 
                  onClick={() => handleSearch("")}
                  className="mt-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors"
                >
                  View all infectious diseases
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default InfectiousDisease;
