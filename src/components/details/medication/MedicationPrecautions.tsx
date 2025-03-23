
import { Medication } from "@/lib/data";
import { ShieldAlert, AlertCircle } from "lucide-react";

interface MedicationPrecautionsProps {
  medication: Medication;
}

const MedicationPrecautions = ({ medication }: MedicationPrecautionsProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">Precautions When Taking {medication.name}</h2>
      <p className="text-gray-700 mb-6">
        Before taking {medication.name}, be aware of these important precautions and safety considerations.
      </p>
      
      <div className="bg-red-50 p-6 rounded-xl mb-6">
        <div className="flex items-center mb-2">
          <ShieldAlert size={20} className="text-red-500 mr-2" />
          <p className="text-red-700 font-medium">
            Always consult your healthcare provider before starting, stopping, or changing the dosage of any medication.
          </p>
        </div>
      </div>
      
      <div className="space-y-4">
        {medication.precautions.map((precaution, index) => (
          <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <AlertCircle size={16} className="text-red-500" />
            </div>
            <div>
              <p className="text-gray-800">{precaution}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicationPrecautions;
