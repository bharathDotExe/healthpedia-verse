
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SearchBar from "@/components/ui/SearchBar";
import { diseases, searchMedicalData } from "@/lib/data";
import { Heart, Thermometer, ChevronRight, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

const Diseases = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialSearch = queryParams.get("search") || "";
  
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [filteredDiseases, setFilteredDiseases] = useState(diseases);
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
      setFilteredDiseases(diseases);
      setIsSearching(false);
      return;
    }

    const results = searchMedicalData(query);
    setFilteredDiseases(results.diseases);
    
    // Update URL without refreshing
    const newUrl = query ? `?search=${encodeURIComponent(query)}` : "";
    window.history.pushState({}, "", `${window.location.pathname}${newUrl}`);
    
    setTimeout(() => {
      setIsSearching(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Header */}
        <section className="py-8 bg-gradient-to-b from-medico-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <Link to="/" className="hover:text-medico-600">Home</Link>
                <ChevronRight size={14} className="mx-2" />
                <span className="text-gray-900 font-medium">Diseases</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Diseases & Conditions
              </h1>
              <p className="text-gray-600 mb-6">
                Learn about symptoms, causes, prevention methods, and treatments for various diseases and medical conditions.
              </p>
              
              <SearchBar
                placeholder="Search for diseases by name or symptom..."
                onSearch={handleSearch}
                className="mb-6"
              />
            </div>
          </div>
        </section>
        
        {/* Diseases List */}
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
                  to={`/details/disease/${disease.id}`}
                  className={cn(
                    "group glass-effect rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
                    "border border-gray-100 hover:border-medico-100"
                  )}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
                      {disease.id.includes("heart") || disease.id.includes("cardio") ? (
                        <Heart size={24} />
                      ) : disease.id.includes("flu") || disease.id.includes("fever") ? (
                        <Thermometer size={24} />
                      ) : (
                        <Activity size={24} />
                      )}
                    </div>
                    <span className="text-sm text-gray-500">Disease</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-medico-700 transition-colors">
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
                  
                  <div className="flex items-center text-medico-600 font-medium text-sm transition-transform group-hover:translate-x-1">
                    Learn more <ChevronRight size={16} className="ml-1" />
                  </div>
                </Link>
              ))}
            </div>
            
            {filteredDiseases.length === 0 && !isSearching && (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <Activity size={24} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-medium mb-2">No diseases found</h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  We couldn't find any diseases matching your search. Try using different keywords or browse our categories.
                </p>
                <button 
                  onClick={() => handleSearch("")}
                  className="mt-4 px-4 py-2 bg-medico-100 text-medico-700 rounded-full hover:bg-medico-200 transition-colors"
                >
                  View all diseases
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

export default Diseases;
