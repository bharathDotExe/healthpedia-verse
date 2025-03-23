
// Re-export all models and data from their respective files
export type { Disease } from "../models/disease";
export type { Medication } from "../models/medication";
export type { Virus } from "../models/virus";

// Export data collections
export { diseases } from "../data/diseases";
export { medications } from "../data/medications";
export { viruses } from "../data/viruses";

// Search function to find items across all datasets
import { diseases } from "../data/diseases";
import { medications } from "../data/medications";
import { viruses } from "../data/viruses";

export const searchMedicalData = (query: string) => {
  const lowerQuery = query.toLowerCase();
  
  const matchedDiseases = diseases.filter(disease => 
    disease.name.toLowerCase().includes(lowerQuery) || 
    disease.description.toLowerCase().includes(lowerQuery) ||
    disease.symptoms.some(symptom => symptom.toLowerCase().includes(lowerQuery))
  );
  
  const matchedMedications = medications.filter(medication => 
    medication.name.toLowerCase().includes(lowerQuery) || 
    medication.description.toLowerCase().includes(lowerQuery)
  );
  
  const matchedViruses = viruses.filter(virus => 
    virus.name.toLowerCase().includes(lowerQuery) || 
    virus.description.toLowerCase().includes(lowerQuery) ||
    virus.symptoms.some(symptom => symptom.toLowerCase().includes(lowerQuery))
  );
  
  return {
    diseases: matchedDiseases,
    medications: matchedMedications,
    viruses: matchedViruses,
    totalResults: matchedDiseases.length + matchedMedications.length + matchedViruses.length
  };
};
