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

// Sample Diseases - First our original set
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

// Additional Diseases - Adding many more
export const additionalDiseases: Disease[] = [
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
  ...diseases,
  ...additionalDiseases
];

// Sample Medications - First our original set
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

// Additional Medications - Adding many more
export const additionalMedications: Medication[] = [
  {
    id: "losartan",
    name: "Losartan (Cozaar)",
    description: "An angiotensin II receptor blocker (ARB) that helps lower blood pressure and protect kidney function in people with diabetes or heart failure.",
    usageInstructions: "Take once daily with or without food. Do not discontinue without consulting your doctor, even if you feel well.",
    whenToUse: [
      "High blood pressure",
      "Diabetic nephropathy",
      "Heart failure",
      "Stroke prevention in certain patients"
    ],
    sideEffects: [
      "Dizziness",
      "Upper respiratory infection",
      "Stuffy nose",
      "Back pain",
      "Muscle cramps",
      "Cough (less common than with ACE inhibitors)"
    ],
    precautions: [
      "Contraindicated in pregnancy",
      "Use caution in renal artery stenosis",
      "Monitor kidney function and potassium levels",
      "May cause hypotension, especially with diuretics",
      "Tell your doctor about all medications you take"
    ],
    dosageInfo: "Initial dose for hypertension: 50 mg once daily. Maintenance dose: 25-100 mg once daily."
  },
  {
    id: "fluoxetine",
    name: "Fluoxetine (Prozac)",
    description: "A selective serotonin reuptake inhibitor (SSRI) used to treat depression, panic disorder, OCD, bulimia nervosa, and premenstrual dysphoric disorder.",
    usageInstructions: "Take once daily in the morning, with or without food. May take several weeks to reach full effectiveness.",
    whenToUse: [
      "Depression",
      "Panic disorder",
      "Obsessive-compulsive disorder (OCD)",
      "Bulimia nervosa",
      "Premenstrual dysphoric disorder (PMDD)",
      "Treatment-resistant depression (with olanzapine)"
    ],
    sideEffects: [
      "Nausea",
      "Insomnia",
      "Headaches",
      "Anxiety",
      "Drowsiness",
      "Decreased appetite",
      "Sexual problems"
    ],
    precautions: [
      "May increase risk of suicidal thoughts in young adults",
      "Do not use with MAO inhibitors",
      "Use with caution in liver disease",
      "May interact with other medications",
      "Serotonin syndrome risk with other serotonergic drugs",
      "Gradual discontinuation recommended"
    ],
    dosageInfo: "Depression: Initial dose 20 mg once daily in the morning. Maintenance dose: 20-80 mg daily."
  },
  {
    id: "aspirin",
    name: "Aspirin",
    description: "A nonsteroidal anti-inflammatory drug (NSAID) used to treat pain, fever, and inflammation. Also used in low doses to prevent heart attacks and strokes.",
    usageInstructions: "Take with food or milk to prevent stomach upset. Enteric-coated tablets should be swallowed whole.",
    whenToUse: [
      "Mild to moderate pain",
      "Fever reduction",
      "Inflammation",
      "Prevention of heart attacks and strokes",
      "Management of cardiovascular disease"
    ],
    sideEffects: [
      "Stomach upset or bleeding",
      "Heartburn",
      "Easy bruising",
      "Ringing in ears (tinnitus)",
      "Allergic reactions",
      "Increased bleeding risk"
    ],
    precautions: [
      "Avoid in children with viral illnesses (risk of Reye's syndrome)",
      "Use with caution in asthma, ulcers, or bleeding disorders",
      "Not recommended during last trimester of pregnancy",
      "May interact with other medications",
      "Stop taking before surgery"
    ],
    dosageInfo: "Pain/fever: 325-650 mg every 4-6 hours, not exceeding 4,000 mg per day. Heart attack prevention: 81-325 mg daily."
  }
];

// Combine original and additional medications
export const medications: Medication[] = [
  ...medications,
  ...additionalMedications
];

// Sample Viruses - First our original set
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

// Additional Viruses - Adding many more
export const additionalViruses: Virus[] = [
  {
    id: "measles-virus",
    name: "Measles Virus",
    description: "A highly contagious virus that causes measles, characterized by a distinctive rash and fever. Vaccination has significantly reduced its prevalence worldwide.",
    symptoms: [
      "High fever",
      "Cough",
      "Runny nose",
      "Red, watery eyes",
      "White spots in mouth (Koplik spots)",
      "Distinctive red rash starting on face and spreading downward"
    ],
    transmission: [
      "Airborne droplets from coughs and sneezes",
      "Direct contact with infected fluids",
      "Can remain contagious in air for up to two hours",
      "Extremely contagious - infects about 90% of susceptible people"
    ],
    prevention: [
      "MMR (measles, mumps, rubella) vaccination",
      "Isolation of infected individuals",
      "Good hygiene practices",
      "Post-exposure prophylaxis with vaccine or immunoglobulin"
    ],
    treatment: "No specific antiviral treatment exists. Supportive care includes rest, fluids, fever reducers, vitamin A supplementation in certain populations, and management of complications."
  },
  {
    id: "ebola-virus",
    name: "Ebola Virus",
    description: "A rare but severe, often fatal illness in humans that causes hemorrhagic fever with initial flu-like symptoms followed by vomiting, diarrhea, and both internal and external bleeding.",
    symptoms: [
      "Sudden onset of fever",
      "Severe headache",
      "Muscle pain",
      "Fatigue",
      "Vomiting and diarrhea",
      "Unexplained hemorrhaging",
      "Impaired kidney and liver function"
    ],
    transmission: [
      "Direct contact with body fluids of infected people",
      "Contact with infected animals",
      "Contaminated objects like needles",
      "Handling bodies of those who died from Ebola",
      "Sexual transmission possible for weeks after recovery"
    ],
    prevention: [
      "Avoid contact with infected people or animals",
      "Healthcare workers should use proper protective equipment",
      "Regular handwashing",
      "Properly cook animal products before consumption",
      "Ebola vaccines in clinical trials and emergency use"
    ],
    treatment: "Supportive care to maintain fluid balance, oxygen status, blood pressure, and treat complications. Experimental treatments include monoclonal antibodies and antiviral drugs."
  },
  {
    id: "poliovirus",
    name: "Poliovirus",
    description: "A highly infectious virus that can cause paralysis and primarily affects children under 5 years of age. Global eradication efforts have significantly reduced its prevalence.",
    symptoms: [
      "Most infections are asymptomatic",
      "Mild fever",
      "Sore throat",
      "Headache",
      "Nausea",
      "Abdominal pain",
      "Limb paralysis in severe cases"
    ],
    transmission: [
      "Fecal-oral route through contaminated water or food",
      "Person-to-person contact",
      "Infected saliva",
      "Most contagious 7-10 days before and after symptom onset"
    ],
    prevention: [
      "Polio vaccination (IPV or OPV)",
      "Good hygiene and sanitation",
      "Clean drinking water",
      "Global eradication initiatives"
    ],
    treatment: "No specific treatment for polio. Supportive care includes pain relievers, ventilator support for breathing difficulties, physical therapy, and assistive devices for paralysis cases."
  }
];

// Combine original and additional viruses
export const viruses: Virus[] = [
  ...viruses,
  ...additionalViruses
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
