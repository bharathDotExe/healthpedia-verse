
import { Microscope } from "lucide-react";

interface EmptyResultsProps {
  resetSearch: () => void;
}

const EmptyResults = ({ resetSearch }: EmptyResultsProps) => {
  return (
    <div className="text-center py-12">
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
        <Microscope size={24} className="text-gray-400" />
      </div>
      <h3 className="text-xl font-medium mb-2">No infectious diseases found</h3>
      <p className="text-gray-600 max-w-md mx-auto">
        We couldn't find any infectious diseases matching your search. Try using different keywords or browse our categories.
      </p>
      <button 
        onClick={resetSearch}
        className="mt-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors"
      >
        View all infectious diseases
      </button>
    </div>
  );
};

export default EmptyResults;
