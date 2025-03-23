
import { Medication } from "@/lib/data";
import { AlertCircle } from "lucide-react";

interface MedicationSideEffectsProps {
  medication: Medication;
}

const MedicationSideEffects = ({ medication }: MedicationSideEffectsProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">Side Effects of {medication.name}</h2>
      <p className="text-gray-700 mb-6">
        Like all medications, {medication.name} may cause side effects, although not everyone experiences them. Contact your healthcare provider if you experience any severe or persistent side effects.
      </p>
      
      <div className="bg-amber-50 p-6 rounded-xl mb-6">
        <div className="flex items-center mb-2">
          <AlertCircle size={20} className="text-amber-500 mr-2" />
          <p className="text-amber-700 font-medium">
            Seek immediate medical attention if you experience severe allergic reactions or serious side effects.
          </p>
        </div>
      </div>
      
      <div className="space-y-4">
        {medication.sideEffects.map((effect, index) => (
          <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <span className="text-amber-500 font-medium">{index + 1}</span>
            </div>
            <div>
              <p className="text-gray-800">{effect}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicationSideEffects;
