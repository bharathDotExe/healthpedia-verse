
import { Virus } from "../models/virus";

// Original viruses
const originalViruses: Virus[] = [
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

// Additional viruses
const additionalViruses: Virus[] = [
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
  ...originalViruses,
  ...additionalViruses
];

export default viruses;
