
import DiseaseCard from "./DiseaseCard";
import EmptyResults from "./EmptyResults";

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

interface SearchResultsProps {
  searchQuery: string;
  isSearching: boolean;
  filteredDiseases: InfectiousDisease[];
  resetSearch: () => void;
}

const SearchResults = ({ searchQuery, isSearching, filteredDiseases, resetSearch }: SearchResultsProps) => {
  return (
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
          <DiseaseCard key={disease.id} disease={disease} />
        ))}
      </div>
      
      {filteredDiseases.length === 0 && !isSearching && (
        <EmptyResults resetSearch={resetSearch} />
      )}
    </div>
  );
};

export default SearchResults;
