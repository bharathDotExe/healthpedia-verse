
import { Link } from "react-router-dom";
import { ChevronRight, Bug, Microscope, TestTube, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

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

interface DiseaseCardProps {
  disease: InfectiousDisease;
}

export const DiseaseCard = ({ disease }: DiseaseCardProps) => {
  // Function to get appropriate icon based on disease category
  const getCategoryIcon = (category: string) => {
    switch(category) {
      case "bacterial":
        return <Bug size={24} />;
      case "viral":
        return <AlertTriangle size={24} />; // Using AlertTriangle instead of Virus
      case "fungal":
        return <TestTube size={24} />;
      case "parasitic":
        return <Microscope size={24} />;
      default:
        return <Microscope size={24} />;
    }
  };

  return (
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
  );
};

export default DiseaseCard;
