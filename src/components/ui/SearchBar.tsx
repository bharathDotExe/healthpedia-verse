
import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
}

const SearchBar = ({ 
  placeholder = "Search for diseases, medications, viruses...",
  onSearch,
  className
}: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form 
      onSubmit={handleSearch} 
      className={cn(
        "relative w-full max-w-2xl mx-auto transition-all duration-300",
        isFocused ? "scale-[1.02]" : "scale-100",
        className
      )}
    >
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="w-full py-3 px-5 pl-12 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-medico-300 shadow-sm transition-all"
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
  );
};

export default SearchBar;
