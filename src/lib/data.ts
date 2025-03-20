
// Sample data for diseases, medications, and viruses
export interface Disease {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  causes: string[];
  precautions: string[];
  treatmentOptions: string[];
}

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

export interface Virus {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  transmission: string[];
  prevention: string[];
  treatment: string;
}

// Sample Diseases
export const diseases: Disease[] = [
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

// Sample Medications
export const medications: Medication[] = [
  {
    id: "acetaminophen",
    name: "Acetaminophen (Tylenol)",
    description: "Acetaminophen is a pain reliever and fever reducer used to treat many conditions such as headache, muscle aches, arthritis, backache, toothaches, colds, and fevers.",
    usageInstructions: "Take orally with a full glass of water. May be taken with or without food. Follow dosage instructions carefully.",
    whenToUse: [
      "Mild to moderate pain",
      "Fever reduction",
      "Headaches",
      "Muscle aches",
      "Arthritis",
      "Cold and flu symptoms"
    ],
    sideEffects: [
      "Rare allergic reactions",
      "Liver damage with high doses or long-term use",
      "Nausea",
      "Stomach pain"
    ],
    precautions: [
      "Do not exceed recommended dose",
      "Avoid alcohol while taking this medication",
      "Do not use with other acetaminophen-containing products",
      "Consult doctor if you have liver disease",
      "Keep track of total daily dose"
    ],
    dosageInfo: "Adults and children 12 years and over: 650 mg every 4-6 hours as needed, not exceeding 3,250 mg in 24 hours."
  },
  {
    id: "amoxicillin",
    name: "Amoxicillin",
    description: "Amoxicillin is an antibiotic used to treat a variety of bacterial infections such as sinusitis, pneumonia, ear infections, bronchitis, urinary tract infections, and skin infections.",
    usageInstructions: "Take as directed, usually 2-3 times per day with or without food. Complete the full course even if symptoms improve.",
    whenToUse: [
      "Bacterial infections only",
      "Bronchitis",
      "Pneumonia",
      "Ear infections",
      "Urinary tract infections",
      "Skin infections"
    ],
    sideEffects: [
      "Diarrhea",
      "Stomach upset",
      "Vomiting",
      "Rash",
      "Allergic reactions in some people"
    ],
    precautions: [
      "Not effective for viral infections like colds or flu",
      "Tell your doctor if you have allergies to penicillin",
      "May reduce effectiveness of birth control pills",
      "Take probiotics to reduce risk of diarrhea",
      "May affect results of certain lab tests"
    ],
    dosageInfo: "Adult dose for most infections: 250-500 mg every 8 hours or 500-875 mg every 12 hours, depending on the infection."
  },
  {
    id: "lisinopril",
    name: "Lisinopril",
    description: "Lisinopril is an ACE inhibitor used to treat high blood pressure, heart failure, and to improve survival after a heart attack.",
    usageInstructions: "Take once daily at the same time each day. May be taken with or without food. Do not stop taking without consulting your doctor.",
    whenToUse: [
      "High blood pressure",
      "Heart failure",
      "After a heart attack",
      "To protect kidney function in diabetic patients"
    ],
    sideEffects: [
      "Dry cough",
      "Dizziness",
      "Headache",
      "Fatigue",
      "Decreased blood pressure",
      "Increased potassium levels"
    ],
    precautions: [
      "May cause harm to an unborn baby",
      "Stop taking if you experience swelling of face, lips, tongue",
      "Regular monitoring of kidney function and potassium levels",
      "May cause low blood pressure when standing up quickly",
      "Avoid potassium supplements unless prescribed"
    ],
    dosageInfo: "Initial dose for hypertension: 10 mg once daily. Maintenance dose: 20-40 mg once daily."
  },
  {
    id: "metformin",
    name: "Metformin",
    description: "Metformin is an oral diabetes medicine that helps control blood sugar levels in people with type 2 diabetes.",
    usageInstructions: "Take with meals to minimize stomach upset. Start with a low dose and gradually increase as directed by your doctor.",
    whenToUse: [
      "Type 2 diabetes management",
      "Insulin resistance",
      "Prediabetes in some cases",
      "Polycystic ovary syndrome (PCOS)"
    ],
    sideEffects: [
      "Stomach upset",
      "Diarrhea",
      "Nausea",
      "Metallic taste",
      "Vitamin B12 deficiency with long-term use"
    ],
    precautions: [
      "Not for type 1 diabetes or diabetic ketoacidosis",
      "Avoid alcohol",
      "Stop temporarily for procedures using contrast dye",
      "Not recommended for severe kidney disease",
      "Monitor kidney function regularly"
    ],
    dosageInfo: "Starting dose: 500 mg twice daily or 850 mg once daily. Maximum dose: 2,550 mg per day in divided doses."
  },
  {
    id: "atorvastatin",
    name: "Atorvastatin (Lipitor)",
    description: "Atorvastatin is a statin medication used to lower cholesterol and reduce the risk of heart attack and stroke.",
    usageInstructions: "Take once daily, with or without food, preferably in the evening. Avoid grapefruit juice while taking this medication.",
    whenToUse: [
      "High cholesterol",
      "High triglycerides",
      "Prevention of cardiovascular disease",
      "Familial hypercholesterolemia"
    ],
    sideEffects: [
      "Muscle pain or weakness",
      "Liver enzyme abnormalities",
      "Digestive problems",
      "Headache",
      "Joint pain"
    ],
    precautions: [
      "Report unexplained muscle pain or weakness immediately",
      "Regular liver function tests",
      "Avoid excessive alcohol",
      "Inform doctor of all medications and supplements",
      "May increase blood sugar slightly"
    ],
    dosageInfo: "Usual starting dose: 10-20 mg once daily. Dose range: 10-80 mg once daily, adjusted based on lipid levels."
  },
  {
    id: "sertraline",
    name: "Sertraline (Zoloft)",
    description: "Sertraline is an antidepressant in the SSRI class used to treat depression, panic attacks, obsessive-compulsive disorder, post-traumatic stress disorder, social anxiety disorder, and premenstrual dysphoric disorder.",
    usageInstructions: "Take once daily, morning or evening. May be taken with or without food. Do not stop abruptly without doctor supervision.",
    whenToUse: [
      "Depression",
      "Panic disorder",
      "Obsessive-compulsive disorder (OCD)",
      "Post-traumatic stress disorder (PTSD)",
      "Social anxiety disorder",
      "Premenstrual dysphoric disorder (PMDD)"
    ],
    sideEffects: [
      "Nausea",
      "Insomnia or drowsiness",
      "Dizziness",
      "Dry mouth",
      "Sexual problems",
      "Increased sweating"
    ],
    precautions: [
      "May increase risk of suicidal thoughts in young adults",
      "Avoid alcohol",
      "Do not use with MAO inhibitors",
      "Consult doctor before taking other medications",
      "May take several weeks to see full effect"
    ],
    dosageInfo: "Depression and OCD: Starting dose 50 mg once daily. Dose range: 50-200 mg daily."
  }
];

// Sample Viruses
export const viruses: Virus[] = [
  {
    id: "influenza-virus",
    name: "Influenza Virus",
    description: "Influenza viruses are respiratory viruses that can cause seasonal flu epidemics. There are four types of influenza viruses: A, B, C, and D.",
    symptoms: [
      "Fever",
      "Cough",
      "Sore throat",
      "Runny or stuffy nose",
      "Muscle or body aches",
      "Headaches",
      "Fatigue",
      "Vomiting and diarrhea (more common in children)"
    ],
    transmission: [
      "Airborne droplets from coughs and sneezes",
      "Contact with contaminated surfaces",
      "Close personal contact",
      "Most contagious in the first 3-4 days after illness begins"
    ],
    prevention: [
      "Annual flu vaccination",
      "Regular handwashing",
      "Covering coughs and sneezes",
      "Avoiding close contact with sick people",
      "Staying home when sick",
      "Cleaning and disinfecting surfaces"
    ],
    treatment: "Rest, fluids, over-the-counter pain relievers, antiviral medications in some cases. Antibiotics are not effective against influenza viruses."
  },
  {
    id: "rhinovirus",
    name: "Rhinovirus",
    description: "Rhinoviruses are the primary cause of the common cold and are associated with exacerbation of asthma.",
    symptoms: [
      "Runny nose",
      "Sneezing",
      "Cough",
      "Sore throat",
      "Mild headache",
      "Slight fever",
      "General malaise"
    ],
    transmission: [
      "Airborne droplets from coughs and sneezes",
      "Direct contact with infected secretions",
      "Contact with contaminated surfaces",
      "Most contagious during the first 2-3 days of symptoms"
    ],
    prevention: [
      "Regular handwashing",
      "Avoiding touching face with unwashed hands",
      "Disinfecting commonly touched surfaces",
      "Avoiding close contact with infected individuals",
      "Maintaining a healthy lifestyle to support immune function"
    ],
    treatment: "Symptomatic treatment including rest, hydration, and over-the-counter medications for symptom relief. No specific antiviral treatments are available for rhinovirus infections."
  },
  {
    id: "coronavirus-covid19",
    name: "SARS-CoV-2 (COVID-19)",
    description: "SARS-CoV-2 is the coronavirus that causes COVID-19, a respiratory illness that emerged in late 2019 and became a global pandemic.",
    symptoms: [
      "Fever or chills",
      "Cough",
      "Shortness of breath",
      "Fatigue",
      "Muscle or body aches",
      "Headache",
      "Loss of taste or smell",
      "Sore throat",
      "Congestion or runny nose",
      "Nausea or vomiting",
      "Diarrhea"
    ],
    transmission: [
      "Respiratory droplets from coughing, sneezing, or talking",
      "Airborne transmission in enclosed spaces",
      "Contact with contaminated surfaces (less common)",
      "Can spread before symptoms appear"
    ],
    prevention: [
      "Vaccination",
      "Proper mask-wearing in high-risk settings",
      "Regular handwashing",
      "Physical distancing",
      "Avoiding crowded indoor spaces",
      "Good ventilation",
      "Staying home when sick"
    ],
    treatment: "Treatment varies depending on severity. Mild cases: rest, fluids, over-the-counter medications. Severe cases: antiviral medications, monoclonal antibodies, oxygen therapy, and intensive care if needed."
  },
  {
    id: "hepatitis-b",
    name: "Hepatitis B Virus",
    description: "Hepatitis B virus (HBV) is a viral infection that attacks the liver and can cause both acute and chronic disease.",
    symptoms: [
      "Many people have no symptoms",
      "Fatigue",
      "Abdominal pain",
      "Loss of appetite",
      "Nausea and vomiting",
      "Jaundice (yellowing of skin and eyes)",
      "Dark urine",
      "Joint pain"
    ],
    transmission: [
      "Contact with infected blood or body fluids",
      "Unprotected sexual contact with infected person",
      "Sharing needles, syringes, or other drug-injection equipment",
      "From mother to baby during childbirth",
      "Sharing personal items like razors or toothbrushes with infected person"
    ],
    prevention: [
      "Hepatitis B vaccination",
      "Using barrier methods during sexual contact",
      "Not sharing needles or personal items",
      "Screening blood transfusions",
      "Taking precautions when getting tattoos or piercings"
    ],
    treatment: "Acute hepatitis B usually resolves on its own. Chronic hepatitis B may be treated with antiviral medications. Regular monitoring for liver damage and liver cancer is recommended for chronic cases."
  },
  {
    id: "hsv-1",
    name: "Herpes Simplex Virus Type 1 (HSV-1)",
    description: "HSV-1 is a highly contagious virus that commonly causes oral herpes, characterized by cold sores or fever blisters, but can also cause genital herpes.",
    symptoms: [
      "Tingling or itching sensation prior to blister appearance",
      "Painful blisters or sores around the lips, mouth, or nose",
      "Fever",
      "Sore throat",
      "Swollen lymph nodes",
      "Headache",
      "Many people have no symptoms"
    ],
    transmission: [
      "Direct contact with infected saliva",
      "Kissing",
      "Sharing eating utensils, towels, or razors",
      "Oral-to-genital contact can transmit HSV-1 to the genital area",
      "Can transmit even without visible sores (asymptomatic shedding)"
    ],
    prevention: [
      "Avoiding kissing or oral contact during active outbreaks",
      "Not sharing personal items",
      "Washing hands regularly",
      "Using barrier methods during intimate contact",
      "Antiviral medications can reduce risk of transmission"
    ],
    treatment: "No cure exists, but antiviral medications can shorten outbreaks and reduce frequency. Cold sores typically heal on their own within 1-2 weeks. Over-the-counter creams and pain relievers can help manage symptoms."
  },
  {
    id: "hiv",
    name: "Human Immunodeficiency Virus (HIV)",
    description: "HIV is a virus that attacks the immune system, specifically CD4 cells, weakening the body's ability to fight infections and disease. Without treatment, HIV can lead to Acquired Immunodeficiency Syndrome (AIDS).",
    symptoms: [
      "Initial infection: Flu-like symptoms including fever, sore throat, rash",
      "Asymptomatic period: Can last for years without symptoms",
      "Advanced stage: Weight loss, fever, night sweats, fatigue",
      "Opportunistic infections due to weakened immune system"
    ],
    transmission: [
      "Unprotected sexual contact with infected person",
      "Sharing needles or syringes",
      "From mother to child during pregnancy, birth, or breastfeeding",
      "Contact with infected blood",
      "Not transmitted through casual contact, hugging, kissing, or sharing food"
    ],
    prevention: [
      "Using barrier methods during sexual contact",
      "Pre-exposure prophylaxis (PrEP) for high-risk individuals",
      "Post-exposure prophylaxis (PEP) within 72 hours of potential exposure",
      "Not sharing needles or other injection equipment",
      "Regular HIV testing",
      "Treatment as prevention (viral suppression in HIV-positive individuals)"
    ],
    treatment: "Antiretroviral therapy (ART) can control the virus and prevent transmission. People with HIV who take ART as prescribed can achieve an undetectable viral load and live long, healthy lives. Regular medical care and monitoring are essential."
  }
];

// Search function to find items across all datasets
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
