
import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchBar = ({ 
  placeholder = "Search for diseases, medications, viruses...",
  onSearch,
  className,
  value,
  onChange
}: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      // Use value prop if provided, otherwise use internal state
      const searchQuery = value !== undefined ? value : query;
      if (searchQuery.trim()) {
        onSearch(searchQuery.trim());
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Handle both controlled and uncontrolled modes
    if (onChange) {
      onChange(e);
    } else {
      setQuery(e.target.value);
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Background Image */}
      <div className="absolute inset-0 rounded-full overflow-hidden z-0 opacity-15">
        <img 
          src="/lovable-uploads/ea5e5e27-20f3-4fab-ab40-4184a9301977.png" 
          alt="Anatomy" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <form 
        onSubmit={handleSearch} 
        className={cn(
          "relative w-full transition-all duration-300 z-10",
          isFocused ? "scale-[1.02]" : "scale-100",
          className
        )}
      >
        <div className="relative">
          <input
            type="text"
            value={value !== undefined ? value : query}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="w-full py-3 px-5 pl-12 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-medico-300 shadow-sm transition-all bg-white/80 backdrop-blur-sm"
          />
          <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
          <Button 
            type="submit" 
            size="sm" 
            className="absolute right-2 top-1.5 rounded-full bg-medico-500 hover:bg-medico-600 text-white transition-colors py-1.5"
          >
            Search
          </Button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
