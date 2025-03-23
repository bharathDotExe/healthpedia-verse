
import { Disease } from "@/lib/data";
import { CheckCircle } from "lucide-react";

interface DiseasePrecautionsProps {
  disease: Disease;
}

const DiseasePrecautions = ({ disease }: DiseasePrecautionsProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">Prevention of {disease.name}</h2>
      <p className="text-gray-700 mb-6">
        Taking these preventive measures can help reduce the risk of developing {disease.name} or manage its progression.
      </p>
      
      <div className="space-y-4">
        {disease.precautions.map((precaution, index) => (
          <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <CheckCircle size={16} className="text-green-500" />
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

export default DiseasePrecautions;
