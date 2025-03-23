
import { Medication } from "@/lib/data";
import { Clock, AlertCircle, Info } from "lucide-react";

interface MedicationOverviewProps {
  medication: Medication;
}

const MedicationOverview = ({ medication }: MedicationOverviewProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">About {medication.name}</h2>
      <p className="text-gray-700 mb-6 leading-relaxed">
        {medication.description}
      </p>
      
      <div className="bg-green-50 p-6 rounded-xl mb-6">
        <div className="flex items-center mb-2">
          <Info size={20} className="text-green-600 mr-2" />
          <p className="text-green-800 font-medium">
            Dosage Information
          </p>
        </div>
        <p className="text-gray-700">
          {medication.dosageInfo}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="p-6 bg-gray-50 rounded-xl">
          <div className="flex items-center mb-4">
            <Clock size={20} className="text-green-600 mr-2" />
            <h3 className="text-lg font-medium">When To Use</h3>
          </div>
          <ul className="space-y-2">
            {medication.whenToUse.slice(0, 4).map((use, index) => (
              <li key={index} className="flex items-start">
                <span className="text-green-500 mr-2 mt-1">•</span>
                <span>{use}</span>
              </li>
            ))}
            {medication.whenToUse.length > 4 && (
              <li className="text-sm text-gray-500 italic">
                + {medication.whenToUse.length - 4} more uses
              </li>
            )}
          </ul>
        </div>
        
        <div className="p-6 bg-gray-50 rounded-xl">
          <div className="flex items-center mb-4">
            <AlertCircle size={20} className="text-amber-500 mr-2" />
            <h3 className="text-lg font-medium">Side Effects</h3>
          </div>
          <ul className="space-y-2">
            {medication.sideEffects.slice(0, 4).map((effect, index) => (
              <li key={index} className="flex items-start">
                <span className="text-amber-500 mr-2 mt-1">•</span>
                <span>{effect}</span>
              </li>
            ))}
            {medication.sideEffects.length > 4 && (
              <li className="text-sm text-gray-500 italic">
                + {medication.sideEffects.length - 4} more side effects
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MedicationOverview;
