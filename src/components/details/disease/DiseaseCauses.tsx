
import { Disease } from "@/lib/data";

interface DiseaseCausesProps {
  disease: Disease;
}

const DiseaseCauses = ({ disease }: DiseaseCausesProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">Causes of {disease.name}</h2>
      <p className="text-gray-700 mb-6">
        {disease.name} can be caused by various factors. Understanding these causes can help in prevention and management.
      </p>
      
      <div className="space-y-4">
        {disease.causes.map((cause, index) => (
          <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <span className="text-amber-500 font-medium">{index + 1}</span>
            </div>
            <div>
              <p className="text-gray-800">{cause}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiseaseCauses;
