
export type Language = "english" | "hindi" | "kannada" | "tamil" | "telugu" | "malayalam";

export const languages: { [key: string]: string } = {
  "english": "English",
  "hindi": "हिंदी (Hindi)",
  "kannada": "ಕನ್ನಡ (Kannada)",
  "tamil": "தமிழ் (Tamil)",
  "telugu": "తెలుగు (Telugu)",
  "malayalam": "മലയാളം (Malayalam)"
};

export const translations = {
  english: {
    "home": "Home",
    "search": "Search",
    "diseases": "Diseases",
    "medications": "Medications",
    "healthTools": "Health Tools",
    "chat": "Chat",
    "news": "News",
    // Add more translations as needed
  },
  hindi: {
    "home": "होम",
    "search": "खोज",
    "diseases": "बीमारियां",
    "medications": "दवाएं",
    "healthTools": "स्वास्थ्य टूल्स",
    "chat": "चैट",
    "news": "समाचार",
  },
  kannada: {
    "home": "ಮುಖಪುಟ",
    "search": "ಹುಡುಕು",
    "diseases": "ರೋಗಗಳು",
    "medications": "ಔಷಧಿಗಳು",
    "healthTools": "ಆರೋಗ್ಯ ಸಾಧನಗಳು",
    "chat": "ಚಾಟ್",
    "news": "ಸುದ್ದಿ",
  },
  tamil: {
    "home": "முகப்பு",
    "search": "தேடல்",
    "diseases": "நோய்கள்",
    "medications": "மருந்துகள்",
    "healthTools": "சுகாதார கருவிகள்",
    "chat": "அரட்டை",
    "news": "செய்திகள்",
  },
  telugu: {
    "home": "హోమ్",
    "search": "శోధన",
    "diseases": "వ్యాధులు",
    "medications": "మందులు",
    "healthTools": "ఆరోగ్య పరికరాలు",
    "chat": "చాట్",
    "news": "వార్తలు",
  },
  malayalam: {
    "home": "ഹോം",
    "search": "തിരയുക",
    "diseases": "രോഗങ്ങൾ",
    "medications": "മരുന്നുകൾ",
    "healthTools": "ആരോഗ്യ ഉപകരണങ്ങൾ",
    "chat": "ചാറ്റ്",
    "news": "വാർത്തകൾ",
  }
};
