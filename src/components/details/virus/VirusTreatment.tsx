
import { Virus } from "@/lib/data";
import { Info, AlertCircle } from "lucide-react";

interface VirusTreatmentProps {
  virus: Virus;
}

const VirusTreatment = ({ virus }: VirusTreatmentProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">Treatment for {virus.name} Infection</h2>
      <p className="text-gray-700 mb-6">
        Treatment options and approaches for managing {virus.name} infection:
      </p>
      
      <div className="bg-blue-50 p-6 rounded-xl mb-6">
        <div className="flex items-center mb-2">
          <Info size={20} className="text-blue-600 mr-2" />
          <p className="text-blue-800 font-medium">
            Treatment Information
          </p>
        </div>
        <p className="text-gray-700">{virus.treatment}</p>
      </div>
      
      <div className="p-6 bg-amber-50 rounded-xl">
        <div className="flex items-center mb-2">
          <AlertCircle size={20} className="text-amber-600 mr-2" />
          <p className="text-amber-800 font-medium">
            Important Reminder
          </p>
        </div>
        <p className="text-gray-700">
          This information is for educational purposes only. Always consult with a healthcare professional for diagnosis and treatment recommendations specific to your situation.
        </p>
      </div>
    </div>
  );
};

export default VirusTreatment;
