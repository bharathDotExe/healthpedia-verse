
export interface Medication {
  id: string;
  name: string;
  description: string;
  usageInstructions: string;
  whenToUse: string[];
  sideEffects: string[];
  precautions: string[];
  dosageInfo: string;
}
