
import { Medication } from "../models/medication";

// Original medications
const originalMedications: Medication[] = [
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

// Additional medications
const additionalMedications: Medication[] = [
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
  ...originalMedications,
  ...additionalMedications
];

export default medications;
