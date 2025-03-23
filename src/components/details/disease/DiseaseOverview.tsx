
import { Disease } from "@/lib/data";
import { Thermometer, ShieldAlert } from "lucide-react";

interface DiseaseOverviewProps {
  disease: Disease;
}

const DiseaseOverview = ({ disease }: DiseaseOverviewProps) => {
  return (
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
  );
};

export default DiseaseOverview;
