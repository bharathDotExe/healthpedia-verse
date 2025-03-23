
import { Disease } from "../models/disease";

// Original diseases
const originalDiseases: Disease[] = [
  {
    id: "diabetes",
    name: "Diabetes Mellitus",
    description: "Diabetes is a chronic disease that occurs when the pancreas is no longer able to make insulin, or when the body cannot make good use of the insulin it produces.",
    symptoms: [
      "Frequent urination",
      "Excessive thirst",
      "Unexplained weight loss",
      "Extreme hunger",
      "Blurred vision",
      "Fatigue",
      "Slow-healing sores"
    ],
    causes: [
      "Type 1 diabetes: The immune system attacks and destroys cells in the pancreas",
      "Type 2 diabetes: Cells become resistant to insulin",
      "Genetic factors",
      "Environmental factors",
      "Obesity and physical inactivity"
    ],
    precautions: [
      "Regular physical activity",
      "Maintaining a healthy weight",
      "Eating a balanced diet",
      "Regular health checkups",
      "Blood sugar monitoring"
    ],
    treatmentOptions: [
      "Insulin therapy",
      "Oral medications",
      "Lifestyle changes",
      "Regular monitoring of blood glucose"
    ]
  },
  {
    id: "hypertension",
    name: "Hypertension (High Blood Pressure)",
    description: "Hypertension is a condition in which the force of the blood against the artery walls is too high, potentially leading to health problems such as heart disease.",
    symptoms: [
      "Often asymptomatic",
      "Headaches",
      "Shortness of breath",
      "Nosebleeds",
      "Dizziness",
      "Chest pain"
    ],
    causes: [
      "Age",
      "Family history",
      "Obesity",
      "Sedentary lifestyle",
      "High sodium diet",
      "Excessive alcohol consumption",
      "Stress"
    ],
    precautions: [
      "Regular blood pressure monitoring",
      "Healthy diet low in sodium",
      "Regular physical activity",
      "Maintaining a healthy weight",
      "Limiting alcohol consumption",
      "Managing stress"
    ],
    treatmentOptions: [
      "Lifestyle changes",
      "Diuretics",
      "ACE inhibitors",
      "Calcium channel blockers",
      "Beta-blockers"
    ]
  },
  {
    id: "asthma",
    name: "Asthma",
    description: "Asthma is a chronic lung disease that inflames and narrows the airways, causing recurring periods of wheezing, chest tightness, shortness of breath, and coughing.",
    symptoms: [
      "Shortness of breath",
      "Chest tightness or pain",
      "Wheezing when exhaling",
      "Trouble sleeping due to breathing difficulties",
      "Coughing attacks worsened by respiratory infections"
    ],
    causes: [
      "Genetic predisposition",
      "Environmental triggers (allergens, pollution)",
      "Respiratory infections",
      "Physical activity",
      "Cold air",
      "Stress and strong emotions"
    ],
    precautions: [
      "Avoiding known triggers",
      "Regular use of controller medications",
      "Regular check-ups with healthcare provider",
      "Having an asthma action plan",
      "Getting vaccinated against flu and pneumonia"
    ],
    treatmentOptions: [
      "Quick-relief medications (bronchodilators)",
      "Long-term control medications (inhaled corticosteroids)",
      "Combination inhalers",
      "Leukotriene modifiers",
      "Immunotherapy"
    ]
  },
  {
    id: "arthritis",
    name: "Arthritis",
    description: "Arthritis is the swelling and tenderness of one or more joints, causing pain and stiffness that can worsen with age.",
    symptoms: [
      "Joint pain",
      "Joint stiffness",
      "Swelling",
      "Redness",
      "Decreased range of motion"
    ],
    causes: [
      "Age",
      "Gender (more common in women)",
      "Genetic factors",
      "Previous joint injury",
      "Obesity",
      "Autoimmune disorders"
    ],
    precautions: [
      "Maintaining a healthy weight",
      "Regular exercise",
      "Protecting joints",
      "Hot and cold therapy",
      "Assistive devices"
    ],
    treatmentOptions: [
      "Pain medications",
      "Nonsteroidal anti-inflammatory drugs (NSAIDs)",
      "Disease-modifying antirheumatic drugs (DMARDs)",
      "Physical therapy",
      "Surgery in severe cases"
    ]
  },
  {
    id: "influenza",
    name: "Influenza (Flu)",
    description: "Influenza is a contagious respiratory illness caused by influenza viruses that infect the nose, throat, and sometimes the lungs.",
    symptoms: [
      "Fever",
      "Cough",
      "Sore throat",
      "Runny or stuffy nose",
      "Muscle or body aches",
      "Headaches",
      "Fatigue"
    ],
    causes: [
      "Influenza viruses spread by droplets from coughing, sneezing, or talking",
      "Contact with contaminated surfaces"
    ],
    precautions: [
      "Annual flu vaccination",
      "Regular handwashing",
      "Avoiding close contact with sick people",
      "Covering coughs and sneezes",
      "Staying home when sick"
    ],
    treatmentOptions: [
      "Rest and fluids",
      "Antiviral medications",
      "Pain relievers for symptoms",
      "Decongestants"
    ]
  },
  {
    id: "migraine",
    name: "Migraine",
    description: "Migraine is a neurological condition that can cause multiple symptoms, characterized by intense, debilitating headaches.",
    symptoms: [
      "Throbbing or pulsating pain",
      "Light sensitivity",
      "Sound sensitivity",
      "Nausea",
      "Vomiting",
      "Visual disturbances (aura)",
      "Tingling or numbness in face or extremities"
    ],
    causes: [
      "Genetic factors",
      "Hormonal changes",
      "Stress",
      "Certain foods and additives",
      "Alcohol and caffeine",
      "Changes in sleep pattern",
      "Environmental factors"
    ],
    precautions: [
      "Identifying and avoiding triggers",
      "Regular sleep schedule",
      "Staying hydrated",
      "Stress management",
      "Regular exercise"
    ],
    treatmentOptions: [
      "Pain relievers",
      "Triptans",
      "Preventive medications",
      "Biofeedback",
      "Cognitive behavioral therapy"
    ]
  }
];

// Additional Diseases
const additionalDiseases: Disease[] = [
  {
    id: "parkinsons",
    name: "Parkinson's Disease",
    description: "A progressive nervous system disorder that affects movement and often includes tremors.",
    symptoms: [
      "Tremor in hands, arms, legs, or head",
      "Slowed movement (bradykinesia)",
      "Rigid muscles",
      "Impaired posture and balance",
      "Loss of automatic movements",
      "Speech changes",
      "Writing changes"
    ],
    causes: [
      "Genetic mutations",
      "Environmental triggers",
      "Presence of Lewy bodies",
      "Alpha-synuclein found in Lewy bodies"
    ],
    precautions: [
      "Regular exercise",
      "Balanced diet",
      "Regular medical check-ups",
      "Fall prevention strategies",
      "Cognitive activities"
    ],
    treatmentOptions: [
      "Carbidopa-levodopa",
      "Dopamine agonists",
      "MAO B inhibitors",
      "Catechol O-methyltransferase (COMT) inhibitors",
      "Deep brain stimulation"
    ]
  },
  {
    id: "alzheimers",
    name: "Alzheimer's Disease",
    description: "A progressive disorder that causes brain cells to degenerate and die, leading to memory loss and cognitive decline.",
    symptoms: [
      "Memory loss",
      "Difficulty thinking and reasoning",
      "Making judgments and decisions",
      "Planning and performing familiar tasks",
      "Changes in personality and behavior",
      "Paranoia and delusions",
      "Loss of independence"
    ],
    causes: [
      "Combination of genetic, lifestyle, and environmental factors",
      "Plaques of beta-amyloid protein fragments",
      "Tangles of tau protein",
      "Loss of connection between neurons"
    ],
    precautions: [
      "Regular physical exercise",
      "Healthy diet",
      "Social engagement",
      "Mental stimulation",
      "Quality sleep",
      "Stress management"
    ],
    treatmentOptions: [
      "Cholinesterase inhibitors",
      "Memantine",
      "Antidepressants",
      "Anxiolytics",
      "Cognitive rehabilitation",
      "Occupational therapy"
    ]
  },
  {
    id: "multiple-sclerosis",
    name: "Multiple Sclerosis",
    description: "A potentially disabling disease of the brain and spinal cord where the immune system attacks the protective sheath that covers nerve fibers.",
    symptoms: [
      "Numbness or weakness in limbs",
      "Electric-shock sensations with certain neck movements",
      "Tremor, lack of coordination or unsteady gait",
      "Vision problems",
      "Slurred speech",
      "Fatigue",
      "Dizziness"
    ],
    causes: [
      "Autoimmune disorder",
      "Genetic factors",
      "Environmental factors",
      "Vitamin D deficiency",
      "Smoking"
    ],
    precautions: [
      "Vitamin D supplementation",
      "Not smoking",
      "Regular exercise",
      "Stress management",
      "Healthy diet"
    ],
    treatmentOptions: [
      "Corticosteroids",
      "Plasma exchange",
      "Beta interferons",
      "Glatiramer acetate",
      "Ocrelizumab",
      "Physical therapy"
    ]
  }
];

// Combine original and additional diseases
export const diseases: Disease[] = [
  ...originalDiseases,
  ...additionalDiseases
];

export default diseases;
