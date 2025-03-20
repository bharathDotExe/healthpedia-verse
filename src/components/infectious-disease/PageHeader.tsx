
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import SearchBar from "@/components/ui/SearchBar";

interface PageHeaderProps {
  onSearch: (query: string) => void;
}

const PageHeader = ({ onSearch }: PageHeaderProps) => {
  return (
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
            onSearch={onSearch}
            className="mb-6"
          />
        </div>
      </div>
    </section>
  );
};

export default PageHeader;
