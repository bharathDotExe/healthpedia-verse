
import { Medication } from "@/lib/data";
import { Info, CheckCircle } from "lucide-react";

interface MedicationUsageProps {
  medication: Medication;
}

const MedicationUsage = ({ medication }: MedicationUsageProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">How to Use {medication.name}</h2>
      <p className="text-gray-700 mb-6">
        {medication.usageInstructions}
      </p>
      
      <div className="bg-blue-50 p-6 rounded-xl mb-6">
        <div className="flex items-start mb-2">
          <Info size={20} className="text-blue-500 mr-2 mt-1" />
          <div>
            <p className="text-blue-700 font-medium">Important Dosage Information</p>
            <p className="text-gray-700 mt-1">{medication.dosageInfo}</p>
          </div>
        </div>
      </div>
      
      <h3 className="text-xl font-semibold mb-4">When To Use {medication.name}</h3>
      <div className="space-y-4 mb-8">
        {medication.whenToUse.map((use, index) => (
          <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <CheckCircle size={16} className="text-green-500" />
            </div>
            <div>
              <p className="text-gray-800">{use}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicationUsage;
