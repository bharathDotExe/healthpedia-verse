
import { Virus } from "@/lib/data";

interface VirusTransmissionProps {
  virus: Virus;
}

const VirusTransmission = ({ virus }: VirusTransmissionProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">How {virus.name} Spreads</h2>
      <p className="text-gray-700 mb-6">
        Understanding how {virus.name} is transmitted is crucial for effective prevention.
      </p>
      
      <div className="space-y-4">
        {virus.transmission.map((method, index) => (
          <div key={index} className="p-4 border border-gray-100 rounded-lg flex items-start">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              <span className="text-blue-600 font-medium">{index + 1}</span>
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

export default VirusTransmission;
