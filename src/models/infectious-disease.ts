
export interface InfectiousDisease {
  id: string;
  name: string;
  description: string;
  category: "bacterial" | "viral" | "fungal" | "parasitic";
  symptoms: string[];
  transmission: string[];
  prevention: string[];
  treatment: string;
}

// Temporary data - ideally this would be in the data.ts file
export const infectiousDiseases: InfectiousDisease[] = [
  {
    id: "tuberculosis",
    name: "Tuberculosis (TB)",
    description: "A bacterial infection that primarily affects the lungs but can also affect other parts of the body.",
    category: "bacterial",
    symptoms: [
      "Persistent cough with blood-tinged sputum",
      "Fever",
      "Night sweats",
      "Weight loss",
      "Fatigue"
    ],
    transmission: [
      "Airborne droplets from coughs and sneezes",
      "Close and prolonged contact with infected individuals"
    ],
    prevention: [
      "BCG vaccination",
      "Early detection and treatment",
      "Infection control measures",
      "Good ventilation"
    ],
    treatment: "Combination of antibiotics typically taken for 6-9 months, including isoniazid, rifampin, ethambutol, and pyrazinamide."
  },
  {
    id: "malaria",
    name: "Malaria",
    description: "A parasitic infection transmitted by mosquitoes that affects red blood cells and the liver.",
    category: "parasitic",
    symptoms: [
      "Fever and chills",
      "Headache",
      "Sweating",
      "Fatigue",
      "Nausea and vomiting",
      "Muscle pain"
    ],
    transmission: [
      "Bite of an infected female Anopheles mosquito",
      "Mother to child during pregnancy",
      "Blood transfusions (rare)"
    ],
    prevention: [
      "Antimalarial medications",
      "Insecticide-treated mosquito nets",
      "Indoor residual spraying",
      "Eliminating mosquito breeding sites"
    ],
    treatment: "Antimalarial drugs such as chloroquine, artemisinin-based combination therapy (ACT), or others depending on the parasite species and local resistance patterns."
  },
  {
    id: "pneumonia",
    name: "Pneumonia",
    description: "An infection that inflames the air sacs in one or both lungs, which may fill with fluid.",
    category: "bacterial",
    symptoms: [
      "Chest pain when breathing or coughing",
      "Confusion (especially in older people)",
      "Cough with phlegm",
      "Fatigue",
      "Fever and chills",
      "Lower than normal body temperature (in adults older than 65 and people with weak immune systems)",
      "Nausea, vomiting, or diarrhea",
      "Shortness of breath"
    ],
    transmission: [
      "Inhalation of infectious particles",
      "Person-to-person contact"
    ],
    prevention: [
      "Pneumococcal vaccines",
      "Annual flu vaccine",
      "Good hygiene practices",
      "Avoiding smoking"
    ],
    treatment: "Antibiotics for bacterial pneumonia, antiviral medications for viral pneumonia, and supportive care including oxygen therapy when needed."
  }
];
