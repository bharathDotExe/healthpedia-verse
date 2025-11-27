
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
  },
  {
  id: "hypertension",
  name: "Hypertension",
  description: "Hypertension, or high blood pressure, is a condition in which the force of blood against artery walls is too high, which can lead to heart disease and other complications.",
  symptoms: [
    "Severe headaches",
    "Fatigue or confusion",
    "Vision problems",
    "Chest pain",
    "Difficulty breathing",
    "Irregular heartbeat",
    "Blood in urine"
  ],
  causes: [
    "Genetic factors",
    "Obesity",
    "Lack of physical activity",
    "High salt intake",
    "Alcohol consumption",
    "Stress",
    "Chronic kidney disease"
  ],
  precautions: [
    "Reduce salt intake",
    "Regular exercise",
    "Maintain healthy weight",
    "Limit alcohol consumption",
    "Manage stress",
    "Regular blood pressure monitoring"
  ],
  treatmentOptions: [
    "ACE inhibitors",
    "Beta-blockers",
    "Diuretics",
    "Calcium channel blockers",
    "Lifestyle modifications",
    "Regular medical checkups"
  ]
},
{
  id: "asthma",
  name: "Asthma",
  description: "Asthma is a chronic condition that affects the airways in the lungs, causing inflammation and narrowing that makes breathing difficult.",
  symptoms: [
    "Shortness of breath",
    "Wheezing",
    "Chest tightness",
    "Coughing (especially at night)",
    "Difficulty breathing during physical activity"
  ],
  causes: [
    "Genetic factors",
    "Environmental allergens",
    "Respiratory infections",
    "Air pollution",
    "Tobacco smoke",
    "Occupational exposures"
  ],
  precautions: [
    "Identify and avoid triggers",
    "Use air purifiers",
    "Regular cleaning to reduce allergens",
    "Get flu and pneumonia vaccines",
    "Monitor breathing patterns",
    "Keep rescue inhaler available"
  ],
  treatmentOptions: [
    "Inhaled corticosteroids",
    "Bronchodilators",
    "Leukotriene modifiers",
    "Allergy medications",
    "Biologics for severe cases",
    "Breathing exercises"
  ]
},
{
  id: "arthritis",
  name: "Arthritis",
  description: "Arthritis is inflammation of one or more joints, causing pain and stiffness that can worsen with age. The most common types are osteoarthritis and rheumatoid arthritis.",
  symptoms: [
    "Joint pain",
    "Stiffness",
    "Swelling",
    "Redness",
    "Decreased range of motion",
    "Warmth around joints"
  ],
  causes: [
    "Age-related wear and tear",
    "Autoimmune disorders",
    "Genetic factors",
    "Joint injury",
    "Obesity",
    "Infection in the joint"
  ],
  precautions: [
    "Maintain healthy weight",
    "Regular low-impact exercise",
    "Joint protection techniques",
    "Proper posture",
    "Balanced diet rich in anti-inflammatory foods"
  ],
  treatmentOptions: [
    "Pain relievers",
    "Anti-inflammatory drugs",
    "Physical therapy",
    "Corticosteroid injections",
    "Disease-modifying antirheumatic drugs",
    "Joint replacement surgery"
  ]
},
{
  id: "copd",
  name: "Chronic Obstructive Pulmonary Disease",
  description: "COPD is a chronic inflammatory lung disease that causes obstructed airflow from the lungs, typically including emphysema and chronic bronchitis.",
  symptoms: [
    "Shortness of breath",
    "Wheezing",
    "Chest tightness",
    "Chronic cough with mucus",
    "Frequent respiratory infections",
    "Lack of energy"
  ],
  causes: [
    "Long-term cigarette smoking",
    "Exposure to air pollution",
    "Chemical fumes and dust",
    "Genetic factors (alpha-1 deficiency)",
    "Secondhand smoke exposure"
  ],
  precautions: [
    "Quit smoking",
    "Avoid air pollutants",
    "Get regular vaccinations",
    "Pulmonary rehabilitation",
    "Use oxygen therapy as prescribed"
  ],
  treatmentOptions: [
    "Bronchodilators",
    "Inhaled steroids",
    "Oxygen therapy",
    "Pulmonary rehabilitation",
    "Antibiotics for infections",
    "Lung volume reduction surgery"
  ]
},
{
  id: "depression",
  name: "Major Depressive Disorder",
  description: "Depression is a common mental health disorder characterized by persistent feelings of sadness, hopelessness, and loss of interest in daily activities.",
  symptoms: [
    "Persistent sad or empty mood",
    "Loss of interest in activities",
    "Changes in appetite or weight",
    "Sleep disturbances",
    "Fatigue or loss of energy",
    "Feelings of worthlessness",
    "Difficulty concentrating"
  ],
  causes: [
    "Genetic predisposition",
    "Biochemical imbalances",
    "Environmental factors",
    "Psychological factors",
    "Chronic illness",
    "Traumatic life events"
  ],
  precautions: [
    "Regular exercise",
    "Healthy sleep habits",
    "Social connection",
    "Stress management",
    "Avoid alcohol and drugs",
    "Routine and structure"
  ],
  treatmentOptions: [
    "Antidepressant medications",
    "Psychotherapy",
    "Cognitive behavioral therapy",
    "Light therapy",
    "Electroconvulsive therapy",
    "Transcranial magnetic stimulation"
  ]
},{
  id: "influenza",
  name: "Influenza",
  description: "A viral infection that attacks the respiratory system, commonly known as the flu.",
  symptoms: ["Fever", "Cough", "Sore throat", "Runny nose", "Body aches", "Headache", "Fatigue"],
  causes: ["Influenza viruses", "Airborne droplets", "Contact with contaminated surfaces"],
  precautions: ["Annual flu vaccine", "Frequent hand washing", "Avoid sick people", "Cover coughs/sneezes"],
  treatmentOptions: ["Antiviral medications", "Rest", "Fluids", "Over-the-counter fever reducers"]
},
{
  id: "common-cold",
  name: "Common Cold",
  description: "Viral infection of the upper respiratory tract.",
  symptoms: ["Runny nose", "Sneezing", "Congestion", "Sore throat", "Cough", "Mild headache"],
  causes: ["Rhinoviruses", "Coronaviruses", "Contact with infected persons"],
  precautions: ["Hand hygiene", "Avoid touching face", "Stay away from sick people"],
  treatmentOptions: ["Rest", "Hydration", "Over-the-counter cold medicines", "Nasal decongestants"]
},
{
  id: "pneumonia",
  name: "Pneumonia",
  description: "Infection that inflames air sacs in one or both lungs.",
  symptoms: ["Chest pain", "Cough with phlegm", "Fever", "Chills", "Difficulty breathing"],
  causes: ["Bacteria", "Viruses", "Fungi", "Aspiration of liquids"],
  precautions: ["Vaccination", "Good hygiene", "No smoking", "Strong immune system"],
  treatmentOptions: ["Antibiotics", "Antiviral drugs", "Fever reducers", "Cough medicine"]
},
{
  id: "bronchitis",
  name: "Bronchitis",
  description: "Inflammation of the lining of bronchial tubes.",
  symptoms: ["Persistent cough", "Production of mucus", "Fatigue", "Shortness of breath", "Chest discomfort"],
  causes: ["Viruses", "Bacteria", "Tobacco smoke", "Air pollution"],
  precautions: ["Avoid smoking", "Wash hands frequently", "Wear mask in polluted areas"],
  treatmentOptions: ["Cough suppressants", "Bronchodilators", "Anti-inflammatory drugs", "Oxygen therapy"]
},
{
  id: "sinusitis",
  name: "Sinusitis",
  description: "Inflammation or swelling of the tissue lining the sinuses.",
  symptoms: ["Facial pain", "Nasal congestion", "Headache", "Cough", "Fever"],
  causes: ["Common cold", "Allergies", "Nasal polyps", "Deviated septum"],
  precautions: ["Avoid allergens", "Use humidifier", "Practice good hygiene"],
  treatmentOptions: ["Nasal corticosteroids", "Saline nasal irrigation", "Decongestants", "Antibiotics"]
},
{
  id: "migraine",
  name: "Migraine",
  description: "Neurological condition characterized by intense headaches.",
  symptoms: ["Throbbing headache", "Nausea", "Sensitivity to light", "Aura", "Dizziness"],
  causes: ["Genetic factors", "Hormonal changes", "Stress", "Certain foods", "Environmental factors"],
  precautions: ["Identify triggers", "Regular sleep", "Stress management", "Stay hydrated"],
  treatmentOptions: ["Pain relievers", "Triptans", "Preventive medications", "Lifestyle changes"]
},
{
  id: "anemia",
  name: "Anemia",
  description: "Condition lacking enough healthy red blood cells to carry adequate oxygen.",
  symptoms: ["Fatigue", "Weakness", "Pale skin", "Shortness of breath", "Dizziness"],
  causes: ["Iron deficiency", "Vitamin B12 deficiency", "Chronic diseases", "Blood loss"],
  precautions: ["Iron-rich diet", "Vitamin supplementation", "Treat underlying conditions"],
  treatmentOptions: ["Iron supplements", "Vitamin supplements", "Blood transfusion", "Medications"]
},
{
  id: "hyperthyroidism",
  name: "Hyperthyroidism",
  description: "Overactive thyroid gland producing excessive thyroid hormones.",
  symptoms: ["Weight loss", "Rapid heartbeat", "Nervousness", "Sweating", "Tremors"],
  causes: ["Graves' disease", "Thyroid nodules", "Thyroiditis", "Excessive iodine"],
  precautions: ["Regular monitoring", "Avoid iodine-rich foods", "Stress reduction"],
  treatmentOptions: ["Anti-thyroid medications", "Radioactive iodine", "Beta-blockers", "Surgery"]
},
{
  id: "hypothyroidism",
  name: "Hypothyroidism",
  description: "Underactive thyroid gland not producing enough thyroid hormones.",
  symptoms: ["Fatigue", "Weight gain", "Cold intolerance", "Depression", "Constipation"],
  causes: ["Hashimoto's disease", "Thyroid surgery", "Radiation treatment", "Certain medications"],
  precautions: ["Regular blood tests", "Balanced diet", "Monitor symptoms"],
  treatmentOptions: ["Thyroid hormone replacement", "Lifestyle changes", "Dietary adjustments"]
},
{
  id: "coronary-artery-disease",
  name: "Coronary Artery Disease",
  description: "Damage or disease in the heart's major blood vessels.",
  symptoms: ["Chest pain", "Shortness of breath", "Heart attack", "Fatigue"],
  causes: ["High cholesterol", "High blood pressure", "Smoking", "Diabetes", "Sedentary lifestyle"],
  precautions: ["Healthy diet", "Regular exercise", "No smoking", "Manage stress"],
  treatmentOptions: ["Lifestyle changes", "Medications", "Angioplasty", "Bypass surgery"]
},
{
  id: "heart-failure",
  name: "Heart Failure",
  description: "Heart doesn't pump blood as well as it should.",
  symptoms: ["Shortness of breath", "Fatigue", "Swelling in legs", "Rapid heartbeat"],
  causes: ["Coronary artery disease", "High blood pressure", "Heart attack", "Diabetes"],
  precautions: ["Low-salt diet", "Fluid restriction", "Regular exercise", "Weight monitoring"],
  treatmentOptions: ["ACE inhibitors", "Beta-blockers", "Diuretics", "Device therapy"]
},
{
  id: "arrhythmia",
  name: "Arrhythmia",
  description: "Irregular heartbeat - too fast, too slow, or erratic.",
  symptoms: ["Palpitations", "Dizziness", "Shortness of breath", "Chest pain", "Fainting"],
  causes: ["Heart attack", "High blood pressure", "Diabetes", "Smoking", "Stress"],
  precautions: ["Healthy lifestyle", "Limit caffeine", "Manage stress", "Regular checkups"],
  treatmentOptions: ["Medications", "Cardioversion", "Pacemaker", "Ablation therapy"]
},
{
  id: "stroke",
  name: "Stroke",
  description: "Damage to the brain from interruption of blood supply.",
  symptoms: ["Face drooping", "Arm weakness", "Speech difficulty", "Sudden headache", "Vision problems"],
  causes: ["High blood pressure", "Smoking", "Diabetes", "High cholesterol", "Heart disease"],
  precautions: ["Control blood pressure", "Healthy diet", "Regular exercise", "No smoking"],
  treatmentOptions: ["Clot-busting drugs", "Thrombectomy", "Rehabilitation", "Medications"]
},
{
  id: "alzheimers",
  name: "Alzheimer's Disease",
  description: "Progressive disorder that causes brain cells to degenerate.",
  symptoms: ["Memory loss", "Confusion", "Difficulty speaking", "Personality changes", "Disorientation"],
  causes: ["Age", "Family history", "Genetics", "Head trauma", "Heart health"],
  precautions: ["Mental stimulation", "Physical activity", "Social engagement", "Healthy diet"],
  treatmentOptions: ["Cholinesterase inhibitors", "Memantine", "Therapy", "Supportive care"]
},
{
  id: "parkinsons",
  name: "Parkinson's Disease",
  description: "Progressive nervous system disorder affecting movement.",
  symptoms: ["Tremors", "Stiffness", "Slow movement", "Balance problems", "Speech changes"],
  causes: ["Loss of dopamine neurons", "Genetic factors", "Environmental triggers", "Age"],
  precautions: ["Regular exercise", "Healthy diet", "Avoid toxins", "Mental stimulation"],
  treatmentOptions: ["Levodopa", "Dopamine agonists", "Deep brain stimulation", "Physical therapy"]
},
{
  id: "multiple-sclerosis",
  name: "Multiple Sclerosis",
  description: "Immune system attacks protective sheath covering nerves.",
  symptoms: ["Numbness", "Weakness", "Vision problems", "Tingling", "Coordination problems"],
  causes: ["Autoimmune disorder", "Genetic factors", "Environmental factors", "Viral infections"],
  precautions: ["Vitamin D supplementation", "Stress management", "Cool environment", "Regular exercise"],
  treatmentOptions: ["Corticosteroids", "Disease-modifying therapies", "Physical therapy", "Symptom management"]
},
{
  id: "epilepsy",
  name: "Epilepsy",
  description: "Central nervous system disorder causing seizures.",
  symptoms: ["Temporary confusion", "Staring spells", "Uncontrollable movements", "Loss of consciousness"],
  causes: ["Genetic factors", "Head trauma", "Brain conditions", "Infections", "Prenatal injury"],
  precautions: ["Take medication as prescribed", "Get enough sleep", "Manage stress", "Avoid triggers"],
  treatmentOptions: ["Anti-seizure medications", "Surgery", "Vagus nerve stimulation", "Ketogenic diet"]
},
{
  id: "hepatitis-b",
  name: "Hepatitis B",
  description: "Serious liver infection caused by hepatitis B virus.",
  symptoms: ["Abdominal pain", "Dark urine", "Fever", "Joint pain", "Jaundice"],
  causes: ["HBV virus", "Unprotected sex", "Sharing needles", "Mother to child"],
  precautions: ["Vaccination", "Safe sex practices", "No needle sharing", "Universal precautions"],
  treatmentOptions: ["Antiviral medications", "Interferon injections", "Liver transplant", "Supportive care"]
},
{
  id: "hepatitis-c",
  name: "Hepatitis C",
  description: "Viral infection causing liver inflammation.",
  symptoms: ["Bleeding easily", "Fatigue", "Poor appetite", "Jaundice", "Itchy skin"],
  causes: ["HCV virus", "Blood contamination", "Sharing needles", "Unsterile medical equipment"],
  precautions: ["No needle sharing", "Safe healthcare practices", "Blood screening", "No sharing personal items"],
  treatmentOptions: ["Antiviral medications", "Liver function monitoring", "Lifestyle changes", "Liver transplant"]
},
{
  id: "cirrhosis",
  name: "Cirrhosis",
  description: "Late stage of scarring (fibrosis) of the liver.",
  symptoms: ["Fatigue", "Easy bleeding", "Jaundice", "Fluid retention", "Confusion"],
  causes: ["Chronic alcohol abuse", "Hepatitis", "Fatty liver disease", "Genetic diseases"],
  precautions: ["Limit alcohol", "Healthy diet", "Vaccinations", "Safe medication use"],
  treatmentOptions: ["Lifestyle changes", "Medications", "Treat underlying causes", "Liver transplant"]
},
{
  id: "kidney-stones",
  name: "Kidney Stones",
  description: "Hard deposits of minerals and salts inside kidneys.",
  symptoms: ["Severe pain", "Painful urination", "Pink urine", "Nausea", "Fever"],
  causes: ["Dehydration", "High mineral diet", "Obesity", "Certain medications", "Family history"],
  precautions: ["Stay hydrated", "Limit salt", "Moderate protein", "Calcium-rich foods"],
  treatmentOptions: ["Pain relievers", "Medical therapy", "Sound wave therapy", "Surgery"]
},
{
  id: "kidney-disease",
  name: "Chronic Kidney Disease",
  description: "Gradual loss of kidney function over time.",
  symptoms: ["Nausea", "Fatigue", "Swelling", "Shortness of breath", "Sleep problems"],
  causes: ["Diabetes", "High blood pressure", "Glomerulonephritis", "Polycystic kidney disease"],
  precautions: ["Control blood pressure", "Manage diabetes", "Healthy diet", "Regular exercise"],
  treatmentOptions: ["Blood pressure medications", "Dialysis", "Kidney transplant", "Dietary changes"]
},
{
  id: "uti",
  name: "Urinary Tract Infection",
  description: "Infection in any part of urinary system.",
  symptoms: ["Burning urination", "Frequent urination", "Cloudy urine", "Pelvic pain", "Fever"],
  causes: ["Bacteria entering urethra", "Sexual activity", "Certain birth control", "Menopause"],
  precautions: ["Drink plenty of water", "Wipe front to back", "Empty bladder after sex", "Avoid irritating products"],
  treatmentOptions: ["Antibiotics", "Pain relievers", "Heating pads", "Increased fluid intake"]
},
{
  id: "endometriosis",
  name: "Endometriosis",
  description: "Tissue similar to uterine lining grows outside uterus.",
  symptoms: ["Painful periods", "Pain with intercourse", "Infertility", "Heavy periods", "Fatigue"],
  causes: ["Retrograde menstruation", "Immune system issues", "Surgical scar implantation", "Family history"],
  precautions: ["Regular exercise", "Healthy diet", "Stress management", "Hormonal birth control"],
  treatmentOptions: ["Pain medication", "Hormone therapy", "Conservative surgery", "Hysterectomy"]
},
{
  id: "pcod",
  name: "Polycystic Ovary Syndrome",
  description: "Hormonal disorder common in women of reproductive age.",
  symptoms: ["Irregular periods", "Excess hair growth", "Acne", "Weight gain", "Infertility"],
  causes: ["Excess insulin", "Low-grade inflammation", "Heredity", "Excess androgen"],
  precautions: ["Maintain healthy weight", "Balanced diet", "Regular exercise", "Stress management"],
  treatmentOptions: ["Lifestyle changes", "Birth control pills", "Metformin", "Fertility treatments"]
},
{
  id: "osteoporosis",
  name: "Osteoporosis",
  description: "Bone disease that occurs when bone mineral density decreases.",
  symptoms: ["Back pain", "Loss of height", "Stooped posture", "Bone fractures"],
  causes: ["Aging", "Hormonal changes", "Calcium deficiency", "Sedentary lifestyle", "Medications"],
  precautions: ["Adequate calcium", "Vitamin D", "Weight-bearing exercise", "No smoking", "Limit alcohol"],
  treatmentOptions: ["Bisphosphonates", "Hormone-related therapy", "Bone-building medications", "Calcium supplements"]
},
{
  id: "osteoarthritis",
  name: "Osteoarthritis",
  description: "Most common form of arthritis, affecting joints.",
  symptoms: ["Joint pain", "Stiffness", "Tenderness", "Loss of flexibility", "Bone spurs"],
  causes: ["Age", "Joint injury", "Obesity", "Genetics", "Bone deformities"],
  precautions: ["Maintain healthy weight", "Exercise regularly", "Protect joints", "Good posture"],
  treatmentOptions: ["Pain relievers", "Physical therapy", "Cortisone injections", "Joint replacement"]
},
{
  id: "gout",
  name: "Gout",
  description: "Form of arthritis characterized by severe pain and inflammation.",
  symptoms: ["Intense joint pain", "Lingering discomfort", "Inflammation", "Redness", "Limited range of motion"],
  causes: ["High uric acid", "Diet high in purines", "Obesity", "Certain medications", "Family history"],
  precautions: ["Limit alcohol", "Limit purine-rich foods", "Stay hydrated", "Maintain healthy weight"],
  treatmentOptions: ["NSAIDs", "Colchicine", "Corticosteroids", "Medications to reduce uric acid"]
},
{
  id: "lupus",
  name: "Lupus",
  description: "Autoimmune disease where immune system attacks body tissues.",
  symptoms: ["Fatigue", "Fever", "Joint pain", "Butterfly rash", "Skin lesions", "Shortness of breath"],
  causes: ["Genetic factors", "Hormones", "Environmental triggers", "Medications", "Infections"],
  precautions: ["Sun protection", "Regular exercise", "Healthy diet", "Stress management", "Vaccinations"],
  treatmentOptions: ["NSAIDs", "Antimalarial drugs", "Corticosteroids", "Immunosuppressants"]
},
{
  id: "celiac-disease",
  name: "Celiac Disease",
  description: "Immune reaction to eating gluten, a protein in wheat, barley, rye.",
  symptoms: ["Diarrhea", "Fatigue", "Weight loss", "Bloating", "Anemia", "Constipation"],
  causes: ["Genetic predisposition", "Gluten consumption", "Immune system response", "Environmental factors"],
  precautions: ["Strict gluten-free diet", "Read food labels", "Avoid cross-contamination", "Nutritional supplements"],
  treatmentOptions: ["Gluten-free diet", "Nutritional therapy", "Medications for symptoms", "Regular monitoring"]
},
{
  id: "ibs",
  name: "Irritable Bowel Syndrome",
  description: "Common disorder affecting large intestine.",
  symptoms: ["Abdominal pain", "Cramping", "Bloating", "Gas", "Diarrhea", "Constipation"],
  causes: ["Muscle contractions in intestine", "Nervous system abnormalities", "Inflammation", "Infection", "Gut bacteria changes"],
  precautions: ["Fiber-rich diet", "Avoid trigger foods", "Regular exercise", "Stress management"],
  treatmentOptions: ["Diet changes", "Medications", "Probiotics", "Stress reduction techniques"]
},
{
  id: "crohns-disease",
  name: "Crohn's Disease",
  description: "Inflammatory bowel disease causing digestive tract inflammation.",
  symptoms: ["Diarrhea", "Abdominal pain", "Fatigue", "Weight loss", "Blood in stool", "Mouth sores"],
  causes: ["Immune system malfunction", "Heredity", "Environmental factors", "Smoking"],
  precautions: ["Healthy diet", "No smoking", "Stress management", "Regular medical care"],
  treatmentOptions: ["Anti-inflammatory drugs", "Immune system suppressors", "Antibiotics", "Surgery"]
},
{
  id: "ulcerative-colitis",
  name: "Ulcerative Colitis",
  description: "Inflammatory bowel disease causing inflammation and ulcers in digestive tract.",
  symptoms: ["Diarrhea with blood", "Abdominal pain", "Rectal pain", "Urgency to defecate", "Weight loss"],
  causes: ["Immune system abnormality", "Genetics", "Environmental factors", "Gut microbiome"],
  precautions: ["Diet modifications", "Stress reduction", "Regular monitoring", "Avoid NSAIDs"],
  treatmentOptions: ["Anti-inflammatory drugs", "Biologics", "Immunomodulators", "Surgery"]
},
{
  id: "gallstones",
  name: "Gallstones",
  description: "Hardened deposits in gallbladder that can cause pain and complications.",
  symptoms: ["Sudden abdominal pain", "Back pain", "Nausea", "Vomiting", "Fever", "Jaundice"],
  causes: ["Too much cholesterol in bile", "Too much bilirubin", "Concentrated bile", "Gallbladder not emptying properly"],
  precautions: ["Healthy weight", "Slow weight loss", "High-fiber diet", "Regular meals"],
  treatmentOptions: ["Gallbladder removal surgery", "Medications to dissolve stones", "Sound wave therapy"]
},
{
  id: "pancreatitis",
  name: "Pancreatitis",
  description: "Inflammation of the pancreas.",
  symptoms: ["Upper abdominal pain", "Abdominal pain radiating to back", "Fever", "Rapid pulse", "Nausea"],
  causes: ["Gallstones", "Alcohol consumption", "Certain medications", "High triglycerides", "Infections"],
  precautions: ["Limit alcohol", "Healthy diet", "Maintain healthy weight", "No smoking"],
  treatmentOptions: ["Fasting", "Pain medications", "IV fluids", "Enzyme supplements", "Surgery"]
},
{
  id: "diverticulitis",
  name: "Diverticulitis",
  description: "Inflammation or infection of small pouches in digestive tract.",
  symptoms: ["Abdominal pain", "Fever", "Nausea", "Change in bowel habits", "Bloating"],
  causes: ["Low-fiber diet", "Aging", "Obesity", "Smoking", "Lack of exercise", "Certain medications"],
  precautions: ["High-fiber diet", "Exercise regularly", "Drink plenty of fluids", "Maintain healthy weight"],
  treatmentOptions: ["Antibiotics", "Liquid diet", "Pain relievers", "Surgery for complications"]
},
{
  id: "gerd",
  name: "GERD",
  description: "Gastroesophageal reflux disease - chronic acid reflux.",
  symptoms: ["Heartburn", "Regurgitation", "Chest pain", "Difficulty swallowing", "Sensation of lump in throat"],
  causes: ["Frequent acid reflux", "Hiatal hernia", "Obesity", "Pregnancy", "Smoking", "Certain foods"],
  precautions: ["Maintain healthy weight", "Avoid trigger foods", "Eat smaller meals", "No lying down after eating"],
  treatmentOptions: ["Antacids", "H2 receptor blockers", "Proton pump inhibitors", "Surgery"]
},
{
  id: "peptic-ulcer",
  name: "Peptic Ulcer",
  description: "Sores that develop on lining of stomach, small intestine, or esophagus.",
  symptoms: ["Burning stomach pain", "Feeling of fullness", "Bloating", "Heartburn", "Nausea"],
  causes: ["H. pylori bacteria", "NSAID use", "Smoking", "Alcohol", "Stress", "Spicy foods"],
  precautions: ["Wash hands frequently", "Limit NSAIDs", "No smoking", "Limit alcohol"],
  treatmentOptions: ["Antibiotics", "Acid-reducing medications", "Cytoprotective agents", "Lifestyle changes"]
},
{
  id: "tuberculosis",
  name: "Tuberculosis",
  description: "Infectious disease that mainly affects lungs.",
  symptoms: ["Cough lasting weeks", "Chest pain", "Coughing up blood", "Fatigue", "Fever", "Night sweats"],
  causes: ["Mycobacterium tuberculosis", "Airborne transmission", "Weakened immune system"],
  precautions: ["Vaccination", "Good ventilation", "Cover mouth when coughing", "Complete medication course"],
  treatmentOptions: ["Antibiotics", "Directly observed therapy", "Symptom management", "Nutritional support"]
},
{
  id: "malaria",
  name: "Malaria",
  description: "Mosquito-borne infectious disease affecting humans and animals.",
  symptoms: ["Fever", "Chills", "Headache", "Nausea", "Muscle pain", "Fatigue"],
  causes: ["Plasmodium parasites", "Mosquito bites", "Blood transfusion", "Congenital transmission"],
  precautions: ["Mosquito nets", "Insect repellent", "Prophylactic medications", "Cover skin", "Avoid mosquito areas"],
  treatmentOptions: ["Antimalarial medications", "Supportive care", "IV fluids", "Blood transfusions in severe cases"]
},
{
  id: "dengue",
  name: "Dengue Fever",
  description: "Mosquito-borne tropical disease caused by dengue virus.",
  symptoms: ["High fever", "Severe headache", "Pain behind eyes", "Joint pain", "Rash", "Mild bleeding"],
  causes: ["Dengue virus", "Aedes mosquito bites", "Tropical and subtropical regions"],
  precautions: ["Mosquito control", "Protective clothing", "Window screens", "Avoid stagnant water"],
  treatmentOptions: ["Pain relievers", "Hydration", "Medical monitoring", "Avoid NSAIDs"]
},
{
  id: "typhoid",
  name: "Typhoid Fever",
  description: "Bacterial infection that can spread throughout the body.",
  symptoms: ["High fever", "Headache", "Stomach pain", "Constipation or diarrhea", "Rose spots"],
  causes: ["Salmonella typhi bacteria", "Contaminated food/water", "Poor sanitation", "Close contact with infected"],
  precautions: ["Vaccination", "Safe food practices", "Boiled water", "Good hygiene"],
  treatmentOptions: ["Antibiotics", "Hydration", "Nutritional support", "Symptom management"]
},
{
  id: "chickenpox",
  name: "Chickenpox",
  description: "Highly contagious disease causing itchy blister-like rash.",
  symptoms: ["Itchy rash", "Fever", "Headache", "Loss of appetite", "Fatigue"],
  causes: ["Varicella-zoster virus", "Airborne transmission", "Direct contact with rash"],
  precautions: ["Vaccination", "Avoid infected persons", "Good hygiene", "Isolation during illness"],
  treatmentOptions: ["Calamine lotion", "Antihistamines", "Antiviral drugs", "Fever reducers"]
},
{
  id: "shingles",
  name: "Shingles",
  description: "Viral infection causing painful rash, reactivation of chickenpox virus.",
  symptoms: ["Painful rash", "Burning sensation", "Fluid-filled blisters", "Itching", "Fever"],
  causes: ["Reactivation of varicella-zoster virus", "Weakened immune system", "Aging", "Stress"],
  precautions: ["Vaccination", "Stress management", "Healthy immune system"],
  treatmentOptions: ["Antiviral medications", "Pain relievers", "Anti-itch creams", "Cool compresses"]
},
{
  id: "measles",
  name: "Measles",
  description: "Highly contagious viral illness that affects children.",
  symptoms: ["Fever", "Dry cough", "Runny nose", "Sore throat", "Koplik's spots", "Skin rash"],
  causes: ["Measles virus", "Airborne transmission", "Contact with infected mucus/saliva"],
  precautions: ["MMR vaccination", "Isolation", "Good hygiene", "Avoid crowded places"],
  treatmentOptions: ["Fever reducers", "Vitamin A", "Antibiotics for complications", "Rest"]
},
{
  id: "mumps",
  name: "Mumps",
  description: "Viral infection affecting salivary glands.",
  symptoms: ["Swollen salivary glands", "Fever", "Headache", "Muscle aches", "Weakness", "Loss of appetite"],
  causes: ["Mumps virus", "Airborne droplets", "Direct contact with saliva"],
  precautions: ["MMR vaccination", "Good hygiene", "Avoid sharing utensils"],
  treatmentOptions: ["Rest", "Pain relievers", "Warm or cold compresses", "Soft foods"]
},
{
  id: "rubella",
  name: "Rubella",
  description: "Contagious viral infection best known by its distinctive red rash.",
  symptoms: ["Mild fever", "Rash starting on face", "Swollen lymph nodes", "Runny nose", "Headache"],
  causes: ["Rubella virus", "Airborne transmission", "Mother to fetus"],
  precautions: ["MMR vaccination", "Avoid contact with pregnant women", "Good hygiene"],
  treatmentOptions: ["Rest", "Fluids", "Pain relievers", "Medical monitoring"]
},
{
  id: "lyme-disease",
  name: "Lyme Disease",
  description: "Tick-borne illness caused by Borrelia bacteria.",
  symptoms: ["Bull's-eye rash", "Fever", "Chills", "Fatigue", "Body aches", "Headache"],
  causes: ["Borrelia burgdorferi bacteria", "Tick bites", "Outdoor activities in wooded areas"],
  precautions: ["Tick repellent", "Protective clothing", "Check for ticks", "Remove ticks promptly"],
  treatmentOptions: ["Antibiotics", "Pain relievers", "Rest", "Hydration"]
},
{
  id: "covid-19",
  name: "COVID-19",
  description: "Respiratory illness caused by SARS-CoV-2 virus.",
  symptoms: ["Fever", "Cough", "Shortness of breath", "Fatigue", "Loss of taste/smell", "Body aches"],
  causes: ["SARS-CoV-2 virus", "Airborne transmission", "Close contact", "Contaminated surfaces"],
  precautions: ["Vaccination", "Mask wearing", "Social distancing", "Hand hygiene", "Ventilation"],
  treatmentOptions: ["Antiviral medications", "Monoclonal antibodies", "Steroids", "Supportive care"]
},
{
  id: "hiv-aids",
  name: "HIV/AIDS",
  description: "Chronic condition caused by human immunodeficiency virus.",
  symptoms: ["Fever", "Fatigue", "Swollen lymph nodes", "Weight loss", "Diarrhea", "Night sweats"],
  causes: ["HIV virus", "Unprotected sex", "Sharing needles", "Mother to child", "Blood transfusion"],
  precautions: ["Safe sex practices", "No needle sharing", "PrEP", "Universal precautions"],
  treatmentOptions: ["Antiretroviral therapy", "Preventive medications", "Treatment of opportunistic infections"]
},
{
  id: "mononucleosis",
  name: "Mononucleosis",
  description: "Infectious disease usually caused by Epstein-Barr virus.",
  symptoms: ["Fatigue", "Sore throat", "Fever", "Swollen lymph nodes", "Headache", "Skin rash"],
  causes: ["Epstein-Barr virus", "Saliva transmission", "Close contact"],
  precautions: ["No kissing infected persons", "No sharing utensils", "Good hygiene", "Rest"],
  treatmentOptions: ["Rest", "Hydration", "Pain relievers", "Corticosteroids for severe cases"]
},
{
  id: "meningitis",
  name: "Meningitis",
  description: "Inflammation of membranes surrounding brain and spinal cord.",
  symptoms: ["Sudden high fever", "Stiff neck", "Severe headache", "Nausea", "Confusion", "Sensitivity to light"],
  causes: ["Bacterial infection", "Viral infection", "Fungal infection", "Certain medications", "Cancer"],
  precautions: ["Vaccination", "Good hygiene", "Healthy lifestyle", "Avoid sharing personal items"],
  treatmentOptions: ["Antibiotics", "Antiviral drugs", "Corticosteroids", "Supportive care"]
},
{
  id: "encephalitis",
  name: "Encephalitis",
  description: "Inflammation of the brain, usually caused by infection.",
  symptoms: ["Headache", "Fever", "Confusion", "Seizures", "Movement disorders", "Speech problems"],
  causes: ["Viral infections", "Bacterial infections", "Autoimmune conditions", "Insect bites"],
  precautions: ["Vaccinations", "Mosquito protection", "Good hygiene", "Safe food practices"],
  treatmentOptions: ["Antiviral medications", "Anti-inflammatory drugs", "Supportive care", "Rehabilitation"]
},
{
  id: "sarcoidosis",
  name: "Sarcoidosis",
  description: "Growth of tiny collections of inflammatory cells in different body parts.",
  symptoms: ["Fatigue", "Fever", "Swollen lymph nodes", "Weight loss", "Cough", "Skin rashes"],
  causes: ["Unknown", "Immune system overreaction", "Genetic factors", "Environmental factors"],
  precautions: ["Regular monitoring", "Healthy lifestyle", "Avoid infections", "No smoking"],
  treatmentOptions: ["Corticosteroids", "Immune suppressants", "Physical therapy", "Symptom management"]
},
{
  id: "sickle-cell-anemia",
  name: "Sickle Cell Anemia",
  description: "Inherited red blood cell disorder where red blood cells become crescent-shaped.",
  symptoms: ["Anemia", "Pain crises", "Swelling in hands/feet", "Frequent infections", "Vision problems"],
  causes: ["Genetic mutation", "Inherited from both parents", "Hemoglobin S gene"],
  precautions: ["Stay hydrated", "Avoid extreme temperatures", "Regular medical care", "Vaccinations"],
  treatmentOptions: ["Pain management", "Hydroxyurea", "Blood transfusions", "Bone marrow transplant"]
},
{
  id: "thalassemia",
  name: "Thalassemia",
  description: "Inherited blood disorder causing less hemoglobin and fewer red blood cells.",
  symptoms: ["Fatigue", "Weakness", "Pale skin", "Facial bone deformities", "Dark urine", "Slow growth"],
  causes: ["Genetic mutations", "Inherited hemoglobin production defects"],
  precautions: ["Genetic counseling", "Regular monitoring", "Avoid iron overload", "Healthy lifestyle"],
  treatmentOptions: ["Blood transfusions", "Iron chelation therapy", "Folic acid supplements", "Bone marrow transplant"]
},
{
  id: "hemophilia",
  name: "Hemophilia",
  description: "Rare disorder where blood doesn't clot normally.",
  symptoms: ["Excessive bleeding", "Easy bruising", "Joint pain and swelling", "Blood in urine/stool"],
  causes: ["Genetic mutation", "Family history", "X-linked recessive inheritance"],
  precautions: ["Avoid injury", "Regular exercise", "Good dental care", "Avoid blood-thinning medications"],
  treatmentOptions: ["Replacement therapy", "Desmopressin", "Antifibrinolytics", "Physical therapy"]
},
{
  id: "leukemia",
  name: "Leukemia",
  description: "Cancer of blood-forming tissues, including bone marrow.",
  symptoms: ["Fever", "Persistent fatigue", "Frequent infections", "Weight loss", "Easy bleeding/bruising"],
  causes: ["Genetic mutations", "Environmental factors", "Previous cancer treatment", "Family history"],
  precautions: ["Avoid known risk factors", "Healthy lifestyle", "Regular checkups", "No smoking"],
  treatmentOptions: ["Chemotherapy", "Radiation therapy", "Stem cell transplant", "Targeted therapy"]
},
{
  id: "lymphoma",
  name: "Lymphoma",
  description: "Cancer of lymphatic system, part of immune system.",
  symptoms: ["Swollen lymph nodes", "Fatigue", "Fever", "Night sweats", "Weight loss", "Itching"],
  causes: ["Immune system abnormalities", "Infections", "Genetic factors", "Environmental exposures"],
  precautions: ["Healthy lifestyle", "Avoid infections", "Regular checkups", "No smoking"],
  treatmentOptions: ["Chemotherapy", "Radiation therapy", "Immunotherapy", "Stem cell transplant"]
},
{
  id: "melanoma",
  name: "Melanoma",
  description: "Most serious type of skin cancer developing in melanocytes.",
  symptoms: ["Changing mole", "New pigmented growth", "Asymmetrical shape", "Irregular borders", "Color changes"],
  causes: ["UV radiation", "Fair skin", "Family history", "Multiple moles", "Weakened immune system"],
  precautions: ["Sun protection", "Avoid tanning beds", "Regular skin checks", "Protective clothing"],
  treatmentOptions: ["Surgery", "Chemotherapy", "Radiation therapy", "Immunotherapy", "Targeted therapy"]
},
{
  id: "basal-cell-carcinoma",
  name: "Basal Cell Carcinoma",
  description: "Most common form of skin cancer, rarely spreads.",
  symptoms: ["Pearly bump", "Flat flesh-colored lesion", "Brown scar-like lesion", "Bleeding sore"],
  causes: ["Chronic sun exposure", "Fair skin", "Radiation exposure", "Family history"],
  precautions: ["Sun protection", "Regular skin exams", "Avoid tanning beds", "Protective clothing"],
  treatmentOptions: ["Excisional surgery", "Mohs surgery", "Curettage", "Cryotherapy", "Topical medications"]
},
{
  id: "squamous-cell-carcinoma",
  name: "Squamous Cell Carcinoma",
  description: "Common skin cancer arising from squamous cells.",
  symptoms: ["Firm red nodule", "Flat sore with scaly crust", "New sore on old scar", "Wart-like sore"],
  causes: ["Chronic sun exposure", "Fair skin", "Weakened immune system", "Chemical exposure"],
  precautions: ["Sun protection", "Regular skin checks", "Avoid carcinogens", "Protective clothing"],
  treatmentOptions: ["Surgical excision", "Mohs surgery", "Radiation therapy", "Cryotherapy"]
},
{
  id: "lung-cancer",
  name: "Lung Cancer",
  description: "Cancer that begins in the lungs, often in cells lining air passages.",
  symptoms: ["Persistent cough", "Coughing up blood", "Shortness of breath", "Chest pain", "Hoarseness", "Weight loss"],
  causes: ["Smoking", "Secondhand smoke", "Radon exposure", "Asbestos", "Air pollution", "Family history"],
  precautions: ["No smoking", "Avoid secondhand smoke", "Test for radon", "Protect from carcinogens"],
  treatmentOptions: ["Surgery", "Chemotherapy", "Radiation therapy", "Targeted therapy", "Immunotherapy"]
},
{
  id: "breast-cancer",
  name: "Breast Cancer",
  description: "Cancer that forms in breast cells, most commonly in milk ducts or lobules.",
  symptoms: ["Breast lump", "Breast shape change", "Skin dimpling", "Nipple changes", "Redness", "Breast pain"],
  causes: ["Genetic mutations", "Family history", "Hormonal factors", "Obesity", "Alcohol", "Radiation exposure"],
  precautions: ["Regular screening", "Healthy weight", "Limit alcohol", "Breastfeeding", "Physical activity"],
  treatmentOptions: ["Surgery", "Radiation therapy", "Chemotherapy", "Hormone therapy", "Targeted therapy"]
},
{
  id: "prostate-cancer",
  name: "Prostate Cancer",
  description: "Cancer occurring in prostate gland in men.",
  symptoms: ["Trouble urinating", "Blood in urine", "Erectile dysfunction", "Bone pain", "Decreased urine flow"],
  causes: ["Age", "Family history", "Race", "Obesity", "Genetic mutations"],
  precautions: ["Healthy diet", "Regular exercise", "Maintain healthy weight", "Regular screening"],
  treatmentOptions: ["Active surveillance", "Surgery", "Radiation therapy", "Hormone therapy", "Chemotherapy"]
},
{
  id: "colorectal-cancer",
  name: "Colorectal Cancer",
  description: "Cancer that starts in colon or rectum.",
  symptoms: ["Blood in stool", "Persistent abdominal discomfort", "Change in bowel habits", "Weakness", "Weight loss"],
  causes: ["Age", "Family history", "Inflammatory bowel disease", "Low-fiber diet", "Smoking", "Alcohol"],
  precautions: ["Regular screening", "High-fiber diet", "Limit red meat", "Exercise", "Maintain healthy weight"],
  treatmentOptions: ["Surgery", "Chemotherapy", "Radiation therapy", "Targeted therapy", "Immunotherapy"]
},
{
  id: "ovarian-cancer",
  name: "Ovarian Cancer",
  description: "Cancer that begins in ovaries, female reproductive glands.",
  symptoms: ["Abdominal bloating", "Quickly feeling full", "Weight loss", "Pelvic discomfort", "Urinary symptoms"],
  causes: ["Age", "Inherited gene mutations", "Family history", "Hormone therapy", "Endometriosis"],
  precautions: ["Regular checkups", "Healthy weight", "Birth control pills", "Pregnancy and breastfeeding"],
  treatmentOptions: ["Surgery", "Chemotherapy", "Targeted therapy", "Hormone therapy"]
},
{
  id: "cervical-cancer",
  name: "Cervical Cancer",
  description: "Cancer occurring in cervix, lower part of uterus.",
  symptoms: ["Vaginal bleeding", "Watery bloody discharge", "Pelvic pain", "Pain during intercourse"],
  causes: ["HPV infection", "Smoking", "Weakened immune system", "Multiple sexual partners", "Early sexual activity"],
  precautions: ["HPV vaccination", "Regular Pap tests", "Safe sex practices", "No smoking"],
  treatmentOptions: ["Surgery", "Radiation therapy", "Chemotherapy", "Targeted therapy"]
},
{
  id: "bladder-cancer",
  name: "Bladder Cancer",
  description: "Cancer that begins in bladder cells.",
  symptoms: ["Blood in urine", "Frequent urination", "Painful urination", "Back pain", "Pelvic pain"],
  causes: ["Smoking", "Chemical exposures", "Chronic bladder inflammation", "Parasitic infections", "Family history"],
  precautions: ["No smoking", "Limit chemical exposure", "Drink plenty of fluids", "Eat fruits and vegetables"],
  treatmentOptions: ["Surgery", "Immunotherapy", "Chemotherapy", "Radiation therapy"]
},
{
  id: "pancreatic-cancer",
  name: "Pancreatic Cancer",
  description: "Cancer that begins in tissues of pancreas.",
  symptoms: ["Abdominal pain", "Jaundice", "Weight loss", "Loss of appetite", "New-onset diabetes"],
  causes: ["Smoking", "Diabetes", "Chronic pancreatitis", "Family history", "Obesity", "Age"],
  precautions: ["No smoking", "Healthy weight", "Balanced diet", "Limit alcohol"],
  treatmentOptions: ["Surgery", "Chemotherapy", "Radiation therapy", "Targeted therapy"]
},
{
  id: "liver-cancer",
  name: "Liver Cancer",
  description: "Cancer that begins in liver cells.",
  symptoms: ["Weight loss", "Upper abdominal pain", "Nausea", "Jaundice", "White chalky stools"],
  causes: ["Chronic hepatitis B or C", "Cirrhosis", "Diabetes", "Aflatoxin exposure", "Alcohol abuse"],
  precautions: ["Vaccinate against hepatitis B", "Practice safe sex", "No needle sharing", "Limit alcohol", "Healthy weight"],
  treatmentOptions: ["Surgery", "Liver transplant", "Ablation therapy", "Radiation therapy", "Targeted therapy"]
},
{
  id: "thyroid-cancer",
  name: "Thyroid Cancer",
  description: "Cancer of thyroid gland at base of neck.",
  symptoms: ["Lump in neck", "Voice changes", "Difficulty swallowing", "Neck pain", "Swollen lymph nodes"],
  causes: ["Genetic mutations", "Family history", "Radiation exposure", "Iodine deficiency", "Gender (more common in women)"],
  precautions: ["Avoid radiation exposure", "Regular checkups", "Genetic counseling if family history"],
  treatmentOptions: ["Surgery", "Radioactive iodine treatment", "Radiation therapy", "Chemotherapy", "Targeted therapy"]
},
{
  id: "testicular-cancer",
  name: "Testicular Cancer",
  description: "Cancer that develops in testicles, male reproductive glands.",
  symptoms: ["Lump in testicle", "Testicle enlargement", "Heaviness in scrotum", "Dull ache in abdomen", "Back pain"],
  causes: ["Undescended testicle", "Family history", "Abnormal testicle development", "Age", "Race"],
  precautions: ["Regular self-exams", "Early treatment of undescended testicles", "Regular medical checkups"],
  treatmentOptions: ["Surgery", "Radiation therapy", "Chemotherapy", "Surveillance"]
},
{
  id: "esophageal-cancer",
  name: "Esophageal Cancer",
  description: "Cancer that occurs in esophagus, the long tube from throat to stomach.",
  symptoms: ["Difficulty swallowing", "Weight loss", "Chest pain", "Worsening indigestion", "Coughing"],
  causes: ["Chronic acid reflux", "Smoking", "Alcohol", "Barrett's esophagus", "Obesity", "Diet low in fruits/vegetables"],
  precautions: ["No smoking", "Limit alcohol", "Eat fruits/vegetables", "Maintain healthy weight", "Treat acid reflux"],
  treatmentOptions: ["Surgery", "Chemotherapy", "Radiation therapy", "Targeted therapy", "Immunotherapy"]
},
{
  id: "stomach-cancer",
  name: "Stomach Cancer",
  description: "Cancer that begins in stomach.",
  symptoms: ["Fatigue", "Feeling bloated", "Heartburn", "Nausea", "Stomach pain", "Unintentional weight loss"],
  causes: ["H. pylori infection", "Long-term stomach inflammation", "Smoking", "Family history", "Diet high in smoked/salty foods"],
  precautions: ["Healthy diet", "No smoking", "Treat H. pylori infection", "Regular checkups if high risk"],
  treatmentOptions: ["Surgery", "Chemotherapy", "Radiation therapy", "Targeted therapy", "Immunotherapy"]
},
{
  id: "brain-cancer",
  name: "Brain Cancer",
  description: "Mass or growth of abnormal cells in brain.",
  symptoms: ["Headaches", "Seizures", "Vision problems", "Speech difficulties", "Personality changes", "Memory problems"],
  causes: ["Genetic factors", "Radiation exposure", "Family history", "Weakened immune system", "Environmental factors"],
  precautions: ["Avoid radiation exposure", "Healthy lifestyle", "Regular checkups if high risk"],
  treatmentOptions: ["Surgery", "Radiation therapy", "Chemotherapy", "Targeted therapy", "Tumor treating fields"]
},
{
  id: "bone-cancer",
  name: "Bone Cancer",
  description: "Rare cancer that begins in bones.",
  symptoms: ["Bone pain", "Swelling", "Fractures", "Fatigue", "Unintended weight loss"],
  causes: ["Genetic factors", "Radiation exposure", "Paget's disease of bone", "Family history"],
  precautions: ["Regular checkups if high risk", "Avoid unnecessary radiation", "Healthy lifestyle"],
  treatmentOptions: ["Surgery", "Chemotherapy", "Radiation therapy", "Cryosurgery"]
},
{
  id: "mesothelioma",
  name: "Mesothelioma",
  description: "Rare cancer affecting mesothelium, tissue lining lungs, abdomen, heart.",
  symptoms: ["Shortness of breath", "Chest pain", "Painful coughing", "Abdominal swelling", "Lumps under skin"],
  causes: ["Asbestos exposure", "Radiation exposure", "Family history", "SV40 virus"],
  precautions: ["Avoid asbestos exposure", "Proper safety equipment", "Regular monitoring if exposed"],
  treatmentOptions: ["Surgery", "Chemotherapy", "Radiation therapy", "Multimodal therapy"]
},
{
  id: "kaposi-sarcoma",
  name: "Kaposi Sarcoma",
  description: "Cancer that causes lesions in soft tissues.",
  symptoms: ["Purple-red skin lesions", "Swollen lymph nodes", "Gastrointestinal bleeding", "Shortness of breath"],
  causes: ["Human herpesvirus 8", "HIV/AIDS", "Weakened immune system", "Organ transplantation"],
  precautions: ["Safe sex practices", "HIV prevention", "Immune system health"],
  treatmentOptions: ["Antiretroviral therapy", "Radiation therapy", "Chemotherapy", "Immunotherapy"]
},
{
  id: "wilms-tumor",
  name: "Wilms Tumor",
  description: "Rare kidney cancer that primarily affects children.",
  symptoms: ["Abdominal swelling", "Abdominal mass", "Fever", "Blood in urine", "Nausea", "Poor appetite"],
  causes: ["Genetic mutations", "Birth defects", "Family history", "Certain genetic syndromes"],
  precautions: ["Regular checkups for high-risk children", "Genetic counseling"],
  treatmentOptions: ["Surgery", "Chemotherapy", "Radiation therapy"]
},
{
  id: "retinoblastoma",
  name: "Retinoblastoma",
  description: "Eye cancer beginning in retina, most common in children.",
  symptoms: ["White pupil in photos", "Eye redness", "Eye swelling", "Poor vision", "Eye misalignment"],
  causes: ["Genetic mutations", "Family history", "RB1 gene mutation"],
  precautions: ["Genetic counseling", "Regular eye exams for high-risk children"],
  treatmentOptions: ["Chemotherapy", "Radiation therapy", "Laser therapy", "Cryotherapy", "Surgery"]
},
{
  id: "neuroblastoma",
  name: "Neuroblastoma",
  description: "Cancer developing from immature nerve cells, mostly in children.",
  symptoms: ["Abdominal pain", "Mass under skin", "Bone pain", "Proptosis", "Dark circles around eyes"],
  causes: ["Genetic mutations", "Family history", "Unknown factors"],
  precautions: ["Regular checkups for high-risk children", "Genetic counseling"],
  treatmentOptions: ["Surgery", "Chemotherapy", "Radiation therapy", "Stem cell transplant", "Immunotherapy"]
},
{
  id: "cataracts",
  name: "Cataracts",
  description: "Clouding of normally clear eye lens.",
  symptoms: ["Clouded vision", "Difficulty with night vision", "Sensitivity to light", "Seeing halos", "Frequent prescription changes"],
  causes: ["Aging", "Diabetes", "Smoking", "Prolonged sun exposure", "Eye injury", "Certain medications"],
  precautions: ["Regular eye exams", "UV protection", "Healthy diet", "No smoking", "Manage health conditions"],
  treatmentOptions: ["Surgery", "Stronger glasses", "Brighter lighting", "Magnifying lenses"]
},
{
  id: "glaucoma",
  name: "Glaucoma",
  description: "Group of eye conditions damaging optic nerve.",
  symptoms: ["Patchy blind spots", "Tunnel vision", "Severe headache", "Eye pain", "Nausea", "Blurred vision"],
  causes: ["High eye pressure", "Family history", "Age", "Medical conditions", "Eye injuries", "Certain medications"],
  precautions: ["Regular eye exams", "Eye protection", "Healthy lifestyle", "Manage health conditions"],
  treatmentOptions: ["Eye drops", "Oral medications", "Laser therapy", "Surgery"]
},
{
  id: "macular-degeneration",
  name: "Macular Degeneration",
  description: "Eye disorder destroying central vision.",
  symptoms: ["Visual distortions", "Reduced central vision", "Need for brighter light", "Difficulty recognizing faces"],
  causes: ["Aging", "Family history", "Smoking", "Obesity", "Cardiovascular disease", "Race"],
  precautions: ["Regular eye exams", "No smoking", "Healthy diet", "Exercise", "UV protection"],
  treatmentOptions: ["Anti-VEGF therapy", "Photodynamic therapy", "Laser therapy", "Vitamin supplements"]
},
{
  id: "cataracts",
  name: "Cataracts",
  description: "Clouding of the eye's natural lens.",
  symptoms: ["Blurred vision", "Difficulty with glare", "Fading colors", "Poor night vision", "Double vision"],
  causes: ["Aging", "Diabetes", "Smoking", "Prolonged steroid use", "Eye trauma", "UV exposure"],
  precautions: ["UV protection", "No smoking", "Healthy diet", "Regular eye exams", "Manage diabetes"],
  treatmentOptions: ["Cataract surgery", "Stronger prescription glasses", "Improved lighting"]
},
{
  id: "conjunctivitis",
  name: "Conjunctivitis",
  description: "Inflammation or infection of outer membrane of eyeball.",
  symptoms: ["Redness", "Itching", "Gritty feeling", "Discharge", "Tearing", "Light sensitivity"],
  causes: ["Viruses", "Bacteria", "Allergies", "Chemical exposure", "Foreign objects"],
  precautions: ["Good hygiene", "Avoid touching eyes", "No sharing towels", "Proper contact lens care"],
  treatmentOptions: ["Antibiotic eye drops", "Antihistamines", "Artificial tears", "Cool compresses"]
},
{
  id: "carpal-tunnel",
  name: "Carpal Tunnel Syndrome",
  description: "Compressed nerve in wrist causing hand and arm symptoms.",
  symptoms: ["Numbness", "Tingling", "Weakness", "Pain in hand/wrist", "Dropping objects"],
  causes: ["Repetitive hand movements", "Anatomical factors", "Nerve-damaging conditions", "Inflammation", "Obesity"],
  precautions: ["Take breaks", "Proper ergonomics", "Keep wrists straight", "Hand exercises", "Maintain healthy weight"],
  treatmentOptions: ["Wrist splinting", "NSAIDs", "Corticosteroid injections", "Surgery", "Physical therapy"]
},
{
  id: "tendinitis",
  name: "Tendinitis",
  description: "Inflammation or irritation of a tendon.",
  symptoms: ["Pain at tendon site", "Mild swelling", "Tenderness", "Stiffness", "Weakness"],
  causes: ["Repetitive motions", "Sudden injury", "Poor technique", "Age", "Certain medical conditions"],
  precautions: ["Proper technique", "Gradual increase in activity", "Cross-training", "Stretching", "Strength training"],
  treatmentOptions: ["Rest", "Ice", "Pain relievers", "Physical therapy", "Corticosteroid injections"]
},
{
  id: "bursitis",
  name: "Bursitis",
  description: "Painful condition affecting small fluid-filled sacs cushioning bones and tissues.",
  symptoms: ["Joint pain", "Swelling", "Redness", "Stiffness", "Warmth around joint"],
  causes: ["Repetitive motions", "Prolonged pressure", "Joint overuse", "Injury", "Infection"],
  precautions: ["Use padding", "Take breaks", "Maintain healthy weight", "Strengthen muscles", "Proper technique"],
  treatmentOptions: ["Rest", "Ice", "Pain relievers", "Physical therapy", "Corticosteroid injections"]
},
{
  id: "fibromyalgia",
  name: "Fibromyalgia",
  description: "Disorder characterized by widespread musculoskeletal pain.",
  symptoms: ["Widespread pain", "Fatigue", "Sleep problems", "Cognitive difficulties", "Headaches"],
  causes: ["Genetics", "Infections", "Physical or emotional trauma", "Stress", "Neurochemical changes"],
  precautions: ["Stress management", "Regular exercise", "Good sleep habits", "Healthy diet", "Pacing activities"],
  treatmentOptions: ["Pain medications", "Antidepressants", "Anti-seizure drugs", "Physical therapy", "Counseling"]
},
{
  id: "chronic-fatigue-syndrome",
  name: "Chronic Fatigue Syndrome",
  description: "Complex disorder characterized by extreme fatigue.",
  symptoms: ["Severe fatigue", "Post-exertional malaise", "Sleep problems", "Cognitive difficulties", "Dizziness"],
  causes: ["Viral infections", "Immune system problems", "Hormonal imbalances", "Physical or emotional trauma"],
  precautions: ["Pace activities", "Stress management", "Healthy sleep habits", "Balanced diet", "Avoid overexertion"],
  treatmentOptions: ["Cognitive behavioral therapy", "Graded exercise therapy", "Symptom management", "Lifestyle changes"]
},
{
  id: "eating-disorders",
  name: "Eating Disorders",
  description: "Serious conditions related to persistent eating behaviors.",
  symptoms: ["Extreme dieting", "Binge eating", "Purging", "Excessive exercise", "Weight fluctuations"],
  causes: ["Genetics", "Psychological factors", "Social factors", "Family history", "Trauma"],
  precautions: ["Healthy body image", "Balanced approach to nutrition", "Stress management", "Early intervention"],
  treatmentOptions: ["Psychotherapy", "Nutritional counseling", "Medical monitoring", "Medications", "Hospitalization"]
},
{
  id: "anxiety-disorders",
  name: "Anxiety Disorders",
  description: "Mental health disorders characterized by significant anxiety and fear.",
  symptoms: ["Excessive worry", "Restlessness", "Fatigue", "Difficulty concentrating", "Irritability", "Sleep problems"],
  causes: ["Genetics", "Brain chemistry", "Environmental stress", "Medical factors", "Trauma"],
  precautions: ["Stress management", "Regular exercise", "Adequate sleep", "Limit caffeine", "Avoid alcohol/drugs"],
  treatmentOptions: ["Psychotherapy", "Medications", "Relaxation techniques", "Lifestyle changes", "Support groups"]
},
{
  id: "bipolar-disorder",
  name: "Bipolar Disorder",
  description: "Mental health condition causing extreme mood swings.",
  symptoms: ["Mania episodes", "Depression episodes", "Racing thoughts", "Impulsivity", "Sleep changes", "Energy shifts"],
  causes: ["Biological differences", "Genetics", "Neurotransmitter imbalance", "Environmental factors"],
  precautions: ["Medication adherence", "Regular therapy", "Sleep routine", "Stress management", "Substance avoidance"],
  treatmentOptions: ["Mood stabilizers", "Antipsychotics", "Antidepressants", "Psychotherapy", "ECT"]
},
{
  id: "schizophrenia",
  name: "Schizophrenia",
  description: "Chronic mental disorder affecting thinking, feelings, and behavior.",
  symptoms: ["Delusions", "Hallucinations", "Disorganized thinking", "Negative symptoms", "Cognitive symptoms"],
  causes: ["Genetics", "Brain chemistry", "Environmental factors", "Substance use", "Pregnancy/birth complications"],
  precautions: ["Early treatment", "Stress management", "Substance avoidance", "Social support", "Regular medical care"],
  treatmentOptions: ["Antipsychotic medications", "Psychotherapy", "Social skills training", "Vocational rehabilitation"]
},
{
  id: "autism-spectrum",
  name: "Autism Spectrum Disorder",
  description: "Developmental disorder affecting communication and behavior.",
  symptoms: ["Social challenges", "Communication difficulties", "Repetitive behaviors", "Sensory sensitivities", "Fixed interests"],
  causes: ["Genetic factors", "Environmental factors", "Advanced parental age", "Pregnancy/birth complications"],
  precautions: ["Early intervention", "Structured environment", "Consistent routines", "Visual supports", "Sensory accommodations"],
  treatmentOptions: ["Behavioral therapy", "Speech therapy", "Occupational therapy", "Educational interventions", "Medications for symptoms"]
},
{
  id: "adhd",
  name: "Attention-Deficit/Hyperactivity Disorder",
  description: "Chronic condition including attention difficulty, hyperactivity, and impulsiveness.",
  symptoms: ["Inattention", "Hyperactivity", "Impulsivity", "Disorganization", "Forgetfulness", "Difficulty following instructions"],
  causes: ["Genetics", "Brain anatomy", "Premature birth", "Prenatal exposures", "Environmental factors"],
  precautions: ["Structured routines", "Clear expectations", "Minimize distractions", "Regular exercise", "Healthy diet"],
  treatmentOptions: ["Stimulant medications", "Non-stimulant medications", "Behavior therapy", "Parent training", "School accommodations"]
},
{
  id: "ptsd",
  name: "Post-Traumatic Stress Disorder",
  description: "Mental health condition triggered by terrifying event.",
  symptoms: ["Flashbacks", "Nightmares", "Severe anxiety", "Uncontrollable thoughts", "Avoidance", "Negative changes in thinking"],
  causes: ["Traumatic events", "Combat exposure", "Physical assault", "Accidents", "Natural disasters", "Medical trauma"],
  precautions: ["Early intervention", "Social support", "Stress management", "Healthy coping strategies", "Avoid substance use"],
  treatmentOptions: ["Trauma-focused psychotherapy", "EMDR", "Medications", "Exposure therapy", "Cognitive restructuring"]
},
{
  id: "ocd",
  name: "Obsessive-Compulsive Disorder",
  description: "Disorder characterized by unwanted thoughts and repetitive behaviors.",
  symptoms: ["Obsessions", "Compulsions", "Fear of contamination", "Need for symmetry", "Aggressive thoughts", "Checking behaviors"],
  causes: ["Genetics", "Brain structure", "Environmental factors", "Childhood trauma", "Infections"],
  precautions: ["Early treatment", "Stress management", "Healthy routines", "Avoid alcohol/drugs", "Support groups"],
  treatmentOptions: ["Cognitive behavioral therapy", "Exposure and response prevention", "SSRIs", "Other medications", "Deep brain stimulation"]
},
{
  id: "substance-abuse",
  name: "Substance Use Disorder",
  description: "Disease affecting brain and behavior leading to inability to control substance use.",
  symptoms: ["Cravings", "Loss of control", "Withdrawal symptoms", "Tolerance", "Neglecting responsibilities", "Continued use despite problems"],
  causes: ["Genetics", "Mental health disorders", "Environmental factors", "Early use", "Method of administration"],
  precautions: ["Education", "Healthy coping skills", "Support systems", "Avoid high-risk situations", "Stress management"],
  treatmentOptions: ["Detoxification", "Behavioral therapies", "Medications", "Support groups", "Treatment programs"]
}
];

// Combine original and additional diseases
export const diseases: Disease[] = [
  ...originalDiseases,
  ...additionalDiseases
];

export default diseases;
