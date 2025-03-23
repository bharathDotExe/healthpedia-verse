
import { Virus } from "@/lib/data";
import { AlertCircle } from "lucide-react";

interface VirusSymptomsProps {
  virus: Virus;
}

const VirusSymptoms = ({ virus }: VirusSymptomsProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">Symptoms of {virus.name} Infection</h2>
      <p className="text-gray-700 mb-6">
        The following symptoms may indicate an infection with {virus.name}. Symptoms can vary in severity and may develop gradually.
      </p>
      
      <div className="bg-purple-50 p-6 rounded-xl mb-6">
        <div className="flex items-center mb-4">
          <AlertCircle size={20} className="text-purple-600 mr-2" />
          <p className="text-purple-800 font-medium">
            If you experience severe symptoms or are in a high-risk group, seek medical attention promptly.
          </p>
        </div>
      </div>
      
      <div className="space-y-4">
        {virus.symptoms.map((symptom, index) => (
          <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <span className="text-purple-600 font-medium">{index + 1}</span>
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

export default VirusSymptoms;
