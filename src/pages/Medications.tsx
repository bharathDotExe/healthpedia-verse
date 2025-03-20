
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SearchBar from "@/components/ui/SearchBar";
import { medications, searchMedicalData } from "@/lib/data";
import { Pill, ChevronRight, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const Medications = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialSearch = queryParams.get("search") || "";
  
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [filteredMedications, setFilteredMedications] = useState(medications);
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
      setFilteredMedications(medications);
      setIsSearching(false);
      return;
    }

    const results = searchMedicalData(query);
    setFilteredMedications(results.medications);
    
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
        <section className="py-8 bg-gradient-to-b from-green-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <Link to="/" className="hover:text-medico-600">Home</Link>
                <ChevronRight size={14} className="mx-2" />
                <span className="text-gray-900 font-medium">Medications</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Medications & Treatments
              </h1>
              <p className="text-gray-600 mb-6">
                Information about prescription and over-the-counter medications, including usage instructions, precautions, and side effects.
              </p>
              
              <SearchBar
                placeholder="Search for medications by name or use..."
                onSearch={handleSearch}
                className="mb-6"
              />
            </div>
          </div>
        </section>
        
        {/* Medications List */}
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
                      {filteredMedications.length} {filteredMedications.length === 1 ? 'result' : 'results'} for "{searchQuery}"
                    </span>
                  )}
                </h2>
              </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredMedications.map((medication) => (
                <Link 
                  key={medication.id} 
                  to={`/details/medication/${medication.id}`}
                  className={cn(
                    "group glass-effect rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
                    "border border-gray-100 hover:border-green-100"
                  )}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-xl bg-green-50 text-green-500 flex items-center justify-center">
                      <Pill size={24} />
                    </div>
                    <span className="text-sm text-gray-500">Medication</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-green-600 transition-colors">
                    {medication.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-3 line-clamp-2">
                    {medication.description}
                  </p>
                  
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Used for:</p>
                    <div className="flex flex-wrap gap-2">
                      {medication.whenToUse.slice(0, 3).map((use, index) => (
                        <span 
                          key={index} 
                          className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                        >
                          {use}
                        </span>
                      ))}
                      {medication.whenToUse.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                          +{medication.whenToUse.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center text-green-600 font-medium text-sm transition-transform group-hover:translate-x-1">
                    Read information <ChevronRight size={16} className="ml-1" />
                  </div>
                </Link>
              ))}
            </div>
            
            {filteredMedications.length === 0 && !isSearching && (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <BookOpen size={24} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-medium mb-2">No medications found</h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  We couldn't find any medications matching your search. Try using different keywords or browse our categories.
                </p>
                <button 
                  onClick={() => handleSearch("")}
                  className="mt-4 px-4 py-2 bg-green-100 text-green-700 rounded-full hover:bg-green-200 transition-colors"
                >
                  View all medications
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

export default Medications;
