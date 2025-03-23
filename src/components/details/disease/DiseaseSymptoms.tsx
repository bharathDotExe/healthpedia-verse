
import { Disease } from "@/lib/data";
import { AlertCircle } from "lucide-react";

interface DiseaseSymptomsProps {
  disease: Disease;
}

const DiseaseSymptoms = ({ disease }: DiseaseSymptomsProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">Symptoms of {disease.name}</h2>
      <p className="text-gray-700 mb-6">
        The following symptoms may indicate {disease.name}. Note that symptoms can vary in severity and not all individuals will experience all symptoms.
      </p>
      
      <div className="bg-red-50 p-6 rounded-xl mb-6">
        <div className="flex items-center mb-4">
          <AlertCircle size={20} className="text-red-500 mr-2" />
          <p className="text-red-700 font-medium">
            If you experience severe symptoms, seek medical attention immediately.
          </p>
        </div>
      </div>
      
      <div className="space-y-4">
        {disease.symptoms.map((symptom, index) => (
          <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <span className="text-red-500 font-medium">{index + 1}</span>
            </div>
            <div>
              <p className="text-gray-800">{symptom}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiseaseSymptoms;
