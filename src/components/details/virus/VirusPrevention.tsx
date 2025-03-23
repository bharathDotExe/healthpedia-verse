
import { Virus } from "@/lib/data";
import { CheckCircle } from "lucide-react";

interface VirusPreventionProps {
  virus: Virus;
}

const VirusPrevention = ({ virus }: VirusPreventionProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">Preventing {virus.name} Infection</h2>
      <p className="text-gray-700 mb-6">
        The following preventive measures can help reduce the risk of contracting and spreading {virus.name}.
      </p>
      
      <div className="space-y-4">
        {virus.prevention.map((method, index) => (
          <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <CheckCircle size={16} className="text-green-600" />
            </div>
            <div>
              <p className="text-gray-800">{method}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VirusPrevention;
