
import { Disease } from "@/lib/data";
import { Info } from "lucide-react";

interface DiseaseTreatmentProps {
  disease: Disease;
}

const DiseaseTreatment = ({ disease }: DiseaseTreatmentProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">Treatment Options for {disease.name}</h2>
      <p className="text-gray-700 mb-6">
        The treatment approach for {disease.name} may vary based on individual factors, severity, and medical history. Always consult with a healthcare professional for personalized advice.
      </p>
      
      <div className="bg-blue-50 p-6 rounded-xl mb-6">
        <div className="flex items-center mb-4">
          <Info size={20} className="text-blue-500 mr-2" />
          <p className="text-blue-700 font-medium">
            Treatment information is for general knowledge only and not a substitute for professional medical advice.
          </p>
        </div>
      </div>
      
      <div className="space-y-4">
        {disease.treatmentOptions.map((treatment, index) => (
          <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <span className="text-blue-500 font-medium">{index + 1}</span>
            </div>
            <div>
              <p className="text-gray-800">{treatment}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiseaseTreatment;
