
import { Virus } from "@/lib/data";
import { Thermometer, ShieldAlert, Activity } from "lucide-react";

interface VirusOverviewProps {
  virus: Virus;
}

const VirusOverview = ({ virus }: VirusOverviewProps) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4">About {virus.name}</h2>
      <p className="text-gray-700 mb-6 leading-relaxed">
        {virus.description}
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="p-6 bg-gray-50 rounded-xl">
          <div className="flex items-center mb-4">
            <Thermometer size={20} className="text-purple-500 mr-2" />
            <h3 className="text-lg font-medium">Key Symptoms</h3>
          </div>
          <ul className="space-y-2">
            {virus.symptoms.slice(0, 4).map((symptom, index) => (
              <li key={index} className="flex items-start">
                <span className="text-purple-500 mr-2 mt-1">•</span>
                <span>{symptom}</span>
              </li>
            ))}
            {virus.symptoms.length > 4 && (
              <li className="text-sm text-gray-500 italic">
                + {virus.symptoms.length - 4} more symptoms
              </li>
            )}
          </ul>
        </div>
        
        <div className="p-6 bg-gray-50 rounded-xl">
          <div className="flex items-center mb-4">
            <ShieldAlert size={20} className="text-purple-500 mr-2" />
            <h3 className="text-lg font-medium">Prevention Methods</h3>
          </div>
          <ul className="space-y-2">
            {virus.prevention.slice(0, 4).map((method, index) => (
              <li key={index} className="flex items-start">
                <span className="text-purple-500 mr-2 mt-1">•</span>
                <span>{method}</span>
              </li>
            ))}
            {virus.prevention.length > 4 && (
              <li className="text-sm text-gray-500 italic">
                + {virus.prevention.length - 4} more prevention methods
              </li>
            )}
          </ul>
        </div>
      </div>
      
      <div className="mt-8 p-6 bg-purple-50 rounded-xl">
        <div className="flex items-center mb-4">
          <Activity size={20} className="text-purple-600 mr-2" />
          <h3 className="text-lg font-medium">Treatment Approach</h3>
        </div>
        <p className="text-gray-700">{virus.treatment}</p>
      </div>
    </div>
  );
};

export default VirusOverview;
