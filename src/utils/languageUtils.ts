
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
    "languageChanged": "Language changed to English",
    "featuredTools": "Featured Tools",
    "viewAll": "View All",
    "medicalInfo": "Medical Information",
    "yourHealth": "Your Health Journey",
    "welcomeMessage": "Your Health Companion",
    "searchPlaceholder": "Search for diseases, medications, or health tools",
    "startNow": "Start Now",
    "exploreTools": "Explore Tools",
    "aboutUs": "About Us",
    "contactUs": "Contact Us",
    
    // New translations for health tools section
    "interactiveTools": "Interactive Health Tools",
    "toolsDescription": "Access our collection of interactive tools designed to help you track, monitor, and improve your health.",
    "open": "Open",
    "exploreAllTools": "Explore All Health Tools",
    
    // BMI Calculator translations
    "bmiTitle": "BMI Calculator",
    "bmiDescription": "Calculate your Body Mass Index to determine if your weight is healthy for your height.",
    
    // Calorie Calculator translations
    "caloriesTitle": "Calorie Calculator",
    "caloriesDescription": "Estimate your daily calorie requirements based on your age, gender, and activity level.",
    
    // Period Tracker translations
    "periodTitle": "Period Tracker",
    "periodDescription": "Track your menstrual cycle, predict upcoming periods, and monitor your fertility window.",
    
    // Mental Health Screener translations
    "mentalTitle": "Mental Health Screener",
    "mentalDescription": "Take a confidential mental health assessment and get personalized recommendations.",
    
    // First Aid Helper translations
    "firstaidTitle": "First Aid Helper",
    "firstaidDescription": "Get instant access to step-by-step first aid instructions for common emergencies.",
    
    // Symptom Checker translations
    "symptomTitle": "Symptom Checker",
    "symptomDescription": "Check your symptoms to get a preliminary understanding of possible conditions.",
    
    // News and Tips translations
    "newsAndTips": "Health News & Tips",
    "stayInformed": "Stay informed about important health issues with our expert-reviewed content.",
    "latestNews": "Latest Health News",
    "research": "Research",
    "sleepStudyTitle": "New Study Links Sleep Quality to Heart Health",
    "sleepStudyDescription": "Researchers found that poor sleep quality significantly increases risk of cardiovascular issues.",
    "newsDate1": "April 15, 2025",
    "viewAllNews": "View All News",
    "healthTips": "Health Tips",
    "stayHydrated": "Stay Hydrated",
    "stayHydratedTip": "Drink at least 8 glasses of water daily to maintain proper hydration levels.",
    "viewAllTips": "View All Tips",
    
    // Featured section translations
    "featuredTopics": "Featured Health Topics",
    "featuredTopicsDesc": "Stay informed about important health issues with our expert-reviewed content.",
    "diabetesTitle": "Understanding Diabetes",
    "diabetesDesc": "Learn about the different types of diabetes, risk factors, and management strategies.",
    "heartTitle": "Heart Health Basics",
    "heartDesc": "Discover essential information about maintaining a healthy heart and recognizing warning signs.",
    "medicationsTitle": "Common Medications Guide",
    "medicationsDesc": "Get familiar with frequently prescribed medications, their purposes, and safety information.",
    "virusTitle": "Seasonal Virus Protection",
    "virusDesc": "Stay protected against seasonal viruses with prevention, symptoms, and treatment information.",
    
    // CTA section translations
    "ctaTitle": "Your Health Knowledge Journey Starts Here",
    "ctaDescription": "Explore our comprehensive resources to make informed decisions about your health and well-being.",
    "exploreDiseases": "Explore Diseases",
    "browseMedications": "Browse Medications",
    
    // Medical illustration section
    "healthCompanion1": "Your Personal Health Companion",
    "companionDescription": "Access reliable medical information, check your symptoms, and learn about different health conditions all in one place.",
    "expertReviewed": "Expert-reviewed health content",
    "interactiveChecker": "Interactive symptom checker",
    "medicalDatabase": "Comprehensive medical database",
    
    // Details page translations
    "invalidUrlParams": "Invalid URL parameters",
    "invalidType": "Invalid type",
    "notFound": "not found",
    "loadingInfo": "Loading information...",
    "infoNotFound": "Information Not Found",
    "requestedInfoNotFound": "The requested information could not be found.",
    "goBack": "Go Back"
  },
  hindi: {
    "home": "होम",
    "search": "खोज",
    "diseases": "बीमारियां",
    "medications": "दवाएं",
    "healthTools": "स्वास्थ्य टूल्स",
    "chat": "चैट",
    "news": "समाचार",
    "languageChanged": "भाषा बदलकर हिंदी कर दी गई है",
    "featuredTools": "प्रमुख टूल्स",
    "viewAll": "सभी देखें",
    "medicalInfo": "चिकित्सा जानकारी",
    "yourHealth": "आपकी स्वास्थ्य यात्रा",
    "welcomeMessage": "आपका स्वास्थ्य साथी",
    "searchPlaceholder": "रोग, दवाएं, या स्वास्थ्य टूल खोजें",
    "startNow": "अभी शुरू करें",
    "exploreTools": "टूल्स का पता लगाएं",
    "aboutUs": "हमारे बारे में",
    "contactUs": "संपर्क करें",
    
    // New translations for health tools section
    "interactiveTools": "इंटरैक्टिव स्वास्थ्य उपकरण",
    "toolsDescription": "इंटरैक्टिव उपकरणों के हमारे संग्रह तक पहुंचें जो आपको अपने स्वास्थ्य को ट्रैक करने, मॉनिटर करने और बेहतर बनाने में मदद करने के लिए डिज़ाइन किए गए हैं।",
    "open": "खोलें",
    "exploreAllTools": "सभी स्वास्थ्य उपकरण देखें",
    
    // BMI Calculator translations
    "bmiTitle": "बीएमआई कैलकुलेटर",
    "bmiDescription": "यह निर्धारित करने के लिए कि आपका वजन आपकी ऊंचाई के लिए स्वस्थ है या नहीं, अपने बॉडी मास इंडेक्स की गणना करें।",
    
    // Calorie Calculator translations
    "caloriesTitle": "कैलोरी कैलकुलेटर",
    "caloriesDescription": "अपनी उम्र, लिंग और गतिविधि स्तर के आधार पर अपनी दैनिक कैलोरी आवश्यकताओं का अनुमान लगाएं।",
    
    // Period Tracker translations
    "periodTitle": "पीरियड ट्रैकर",
    "periodDescription": "अपने मासिक धर्म चक्र को ट्रैक करें, आगामी पीरियड्स की भविष्यवाणी करें और अपनी प्रजनन क्षमता की निगरानी करें।",
    
    // Mental Health Screener translations
    "mentalTitle": "मानसिक स्वास्थ्य जांच",
    "mentalDescription": "एक गोपनीय मानसिक स्वास्थ्य मूल्यांकन लें और व्यक्तिगत सिफारिशें प्राप्त करें।",
    
    // First Aid Helper translations
    "firstaidTitle": "प्राथमिक चिकित्सा सहायक",
    "firstaidDescription": "सामान्य आपात स्थितियों के लिए चरण-दर-चरण प्राथमिक चिकित्सा निर्देशों तक तुरंत पहुंच प्राप्त करें।",
    
    // Symptom Checker translations
    "symptomTitle": "लक्षण परीक्षक",
    "symptomDescription": "संभावित स्थितियों की प्रारंभिक समझ प्राप्त करने के लिए अपने लक्षणों की जाँच करें।",
    
    // News and Tips translations
    "newsAndTips": "स्वास्थ्य समाचार और सुझाव",
    "stayInformed": "हमारे विशेषज्ञ-समीक्षित सामग्री के साथ महत्वपूर्ण स्वास्थ्य मुद्दों के बारे में सूचित रहें।",
    "latestNews": "नवीनतम स्वास्थ्य समाचार",
    "research": "अनुसंधान",
    "sleepStudyTitle": "नए अध्ययन में नींद की गुणवत्ता को हृदय स्वास्थ्य से जोड़ा गया",
    "sleepStudyDescription": "शोधकर्ताओं ने पाया कि खराब नींद की गुणवत्ता हृदय संबंधी समस्याओं के खतरे को काफी बढ़ा देती है।",
    "newsDate1": "अप्रैल 15, 2025",
    "viewAllNews": "सभी समाचार देखें",
    "healthTips": "स्वास्थ्य सुझाव",
    "stayHydrated": "हाइड्रेटेड रहें",
    "stayHydratedTip": "उचित जलयोजन स्तर बनाए रखने के लिए प्रतिदिन कम से कम 8 गिलास पानी पिएं।",
    "viewAllTips": "सभी सुझाव देखें",
    
    // Featured section translations
    "featuredTopics": "विशेष स्वास्थ्य विषय",
    "featuredTopicsDesc": "हमारे विशेषज्ञ-समीक्षित सामग्री के साथ महत्वपूर्ण स्वास्थ्य मुद्दों के बारे में सूचित रहें।",
    "diabetesTitle": "मधुमेह को समझना",
    "diabetesDesc": "विभिन्न प्रकार के मधुमेह, जोखिम कारकों और प्रबंधन रणनीतियों के बारे में जानें।",
    "heartTitle": "हृदय स्वास्थ्य मूल बातें",
    "heartDesc": "स्वस्थ हृदय को बनाए रखने, चेतावनी संकेतों को पहचानने और निवारक उपायों के बारे में आवश्यक जानकारी प्राप्त करें।",
    "medicationsTitle": "सामान्य दवाएं गाइड",
    "medicationsDesc": "अक्सर निर्धारित दवाओं, उनके उद्देश्यों और महत्वपूर्ण सुरक्षा जानकारी से परिचित हों।",
    "virusTitle": "मौसमी वायरस सुरक्षा",
    "virusDesc": "रोकथाम, लक्षणों और उपचारों पर अद्यतित जानकारी के साथ मौसमी वायरस से सुरक्षित रहें।",
    
    // CTA section translations
    "ctaTitle": "आपकी स्वास्थ्य ज्ञान यात्रा यहाँ से शुरू होती है",
    "ctaDescription": "अपनी स्वास्थ्य और भलाई के बारे में सूचित निर्णय लेने के लिए हमारे व्यापक संसाधनों का अन्वेषण करें।",
    "exploreDiseases": "रोगों का अन्वेषण करें",
    "browseMedications": "दवाएं ब्राउज़ करें",
    
    // Medical illustration section
    "healthCompanion1": "आपका निजी स्वास्थ्य साथी",
    "companionDescription": "विश्वसनीय चिकित्सा जानकारी तक पहुंचें, अपने लक्षणों की जांच करें, और एक ही स्थान पर विभिन्न स्वास्थ्य स्थितियों के बारे में जानें।",
    "expertReviewed": "विशेषज्ञ-समीक्षित स्वास्थ्य सामग्री",
    "interactiveChecker": "इंटरैक्टिव लक्षण परीक्षक",
    "medicalDatabase": "व्यापक चिकित्सा डेटाबेस",
    
    // Details page translations
    "invalidUrlParams": "अमान्य URL मापदंड",
    "invalidType": "अमान्य प्रकार",
    "notFound": "नहीं मिला",
    "loadingInfo": "जानकारी लोड हो रही है...",
    "infoNotFound": "जानकारी नहीं मिली",
    "requestedInfoNotFound": "अनुरोधित जानकारी नहीं मिल सकी।",
    "goBack": "वापस जाएं"
  },
  kannada: {
    "home": "ಮುಖಪುಟ",
    "search": "ಹುಡುಕು",
    "diseases": "ರೋಗಗಳು",
    "medications": "ಔಷಧಿಗಳು",
    "healthTools": "ಆರೋಗ್ಯ ಸಾಧನಗಳು",
    "chat": "ಚಾಟ್",
    "news": "ಸುದ್ದಿ",
    "languageChanged": "ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ",
    "featuredTools": "ವಿಶೇಷ ಸಾಧನಗಳು",
    "viewAll": "ಎಲ್ಲವನ್ನೂ ನೋಡಿ",
    "medicalInfo": "ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ",
    "yourHealth": "ನಿಮ್ಮ ಆರೋಗ್ಯ ಪಯಣ",
    "welcomeMessage": "ನಿಮ್ಮ ಆರೋಗ್ಯ ಸಹಾಯಕ",
    "searchPlaceholder": "ರೋಗಗಳು, ಔಷಧಿಗಳು, ಅಥವಾ ಆರೋಗ್ಯ ಸಾಧನಗಳನ್ನು ಹುಡುಕಿ",
    "startNow": "ಈಗ ಪ್ರಾರಂಭಿಸಿ",
    "exploreTools": "ಸಾಧನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    "aboutUs": "ನಮ್ಮ ಬಗ್ಗೆ",
    "contactUs": "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
    
    // New translations for health tools section
    "interactiveTools": "ಸಂವಾದಾತ್ಮಕ ಆರೋಗ್ಯ ಉಪಕರಣಗಳು",
    "toolsDescription": "ನಿಮ್ಮ ಆರೋಗ್ಯವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲು, ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಲು ಮತ್ತು ಸುಧಾರಿಸಲು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ನಮ್ಮ ಸಂವಾದಾತ್ಮಕ ಉಪಕರಣಗಳ ಸಂಗ್ರಹವನ್ನು ಪ್ರವೇಶಿಸಿ.",
    "open": "ತೆರೆಯಿರಿ",
    "exploreAllTools": "ಎಲ್ಲಾ ಆರೋಗ್ಯ ಉಪಕರಣಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    
    // BMI Calculator translations
    "bmiTitle": "BMI ಕ್ಯಾಲ್ಕುಲೇಟರ್",
    "bmiDescription": "ನಿಮ್ಮ ತೂಕವು ನಿಮ್ಮ ಎತ್ತರಕ್ಕೆ ಆರೋಗ್ಯಕರವಾಗಿದೆಯೇ ಎಂದು ನಿರ್ಧರಿಸಲು ನಿಮ್ಮ ದೇಹದ ತೂಕ ಸೂಚ್ಯಂಕವನ್ನು ಲೆಕ್ಕಹಾಕಿ.",
    
    // Calorie Calculator translations
    "caloriesTitle": "ಕ್ಯಾಲೋರಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
    "caloriesDescription": "ನಿಮ್ಮ ವಯಸ್ಸು, ಲಿಂಗ ಮತ್ತು ಚಟುವಟಿಕೆಯ ಮಟ್ಟವನ್ನು ಆಧರಿಸಿ ನಿಮ್ಮ ದೈನಂದಿನ ಕ್ಯಾಲೋರಿ ಅಗತ್ಯಗಳನ್ನು ಅಂದಾಜು ಮಾಡಿ.",
    
    // Period Tracker translations
    "periodTitle": "ಮುಟ್ಟಿನ ಟ್ರ್ಯಾಕರ್",
    "periodDescription": "ನಿಮ್ಮ ಮುಟ್ಟಿನ ಚಕ್ರವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ, ಮುಂಬರುವ ಅವಧಿಗಳನ್ನು ಊಹಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಫಲವತ್ತತೆ ವಿಂಡೋವನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ.",
    
    // Mental Health Screener translations
    "mentalTitle": "ಮಾನಸಿಕ ಆರೋಗ್ಯ ಸ್ಕ್ರೀನರ್",
    "mentalDescription": "ಗೌಪ್ಯ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಮೌಲ್ಯಮಾಪನವನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ ಮತ್ತು ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ.",
    
    // First Aid Helper translations
    "firstaidTitle": "ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಸಹಾಯಕ",
    "firstaidDescription": "ಸಾಮಾನ್ಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿಗಳಿಗೆ ಹಂತ-ಹಂತದ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಸೂಚನೆಗಳಿಗೆ ತ್ವರಿತ ಪ್ರವೇಶವನ್ನು ಪಡೆಯಿರಿ.",
    
    // Symptom Checker translations
    "symptomTitle": "ಲಕ್ಷಣ ಪರೀಕ್ಷಕ",
    "symptomDescription": "ಸಂಭವನೀಯ ಪರಿಸ್ಥಿತಿಗಳ ಪ್ರಾಥಮಿಕ ತಿಳುವಳಿಕೆಯನ್ನು ಪಡೆಯಲು ನಿಮ್ಮ ರೋಗಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    
    // News and Tips translations
    "newsAndTips": "ಆರೋಗ್ಯ ಸುದ್ದಿ ಮತ್ತು ಸಲಹೆಗಳು",
    "stayInformed": "ನಮ್ಮ ತಜ್ಞ-ಪರಿಶೀಲಿಸಿದ ವಿಷಯದೊಂದಿಗೆ ಪ್ರಮುಖ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿಯಲ್ಲಿರಿ.",
    "latestNews": "ಇತ್ತೀಚಿನ ಆರೋಗ್ಯ ಸುದ್ದಿ",
    "research": "ಸಂಶೋಧನೆ",
    "sleepStudyTitle": "ಹೊಸ ಅಧ್ಯಯನವು ನಿದ್ರೆಯ ಗುಣಮಟ್ಟವನ್ನು ಹೃದಯದ ಆರೋಗ್ಯಕ್ಕೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ",
    "sleepStudyDescription": "ಕಳಪೆ ನಿದ್ರೆಯ ಗುಣಮಟ್ಟವು ಹೃದಯರಕ್ತನಾಳದ ಸಮಸ್ಯೆಗಳ ಅಪಾಯವನ್ನು ಗಮನಾರ್ಹವಾಗಿ ಹೆಚ್ಚಿಸುತ್ತದೆ ಎಂದು ಸಂಶೋಧಕರು ಕಂಡುಕೊಂಡಿದ್ದಾರೆ.",
    "newsDate1": "ಏಪ್ರಿಲ್ 15, 2025",
    "viewAllNews": "ಎಲ್ಲಾ ಸುದ್ದಿಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    "healthTips": "ಆರೋಗ್ಯ ಸಲಹೆಗಳು",
    "stayHydrated": "ಜಲಸಂಚಿತವಾಗಿರಿ",
    "stayHydratedTip": "ಸರಿಯಾದ ಜಲಸಂಚಯನ ಮಟ್ಟವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಲು ಪ್ರತಿದಿನ ಕನಿಷ್ಠ 8 ಗ್ಲಾಸ್ ನೀರು ಕುಡಿಯಿರಿ.",
    "viewAllTips": "ಎಲ್ಲಾ ಸಲಹೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    
    // Featured section translations
    "featuredTopics": "ವಿಶೇಷ ಆರೋಗ್ಯ ವಿಷಯಗಳು",
    "featuredTopicsDesc": "ನಮ್ಮ ತಜ್ಞ-ಪರಿಶೀಲಿಸಿದ ವಿಷಯದೊಂದಿಗೆ ಪ್ರಮುಖ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿಯಲ್ಲಿರಿ.",
    "diabetesTitle": "ಮಧುಮೇಹವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು",
    "diabetesDesc": "ವಿವಿಧ ರೀತಿಯ ಮಧುಮೇಹ, ಅಪಾಯಕಾರಿ ಅಂಶಗಳು ಮತ್ತು ನಿರ್ವಹಣಾ ತಂತ್ರಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
    "heartTitle": "ಹೃದಯ ಆರೋಗ್ಯ ಮೂಲಗಳು",
    "heartDesc": "ಆರೋಗ್ಯಕರ ಹೃದಯವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳುವುದು, ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳನ್ನು ಗುರುತಿಸುವುದು ಮತ್ತು ತಡೆಗಟ್ಟುವ ಕ್ರಮಗಳ ಬಗ್ಗೆ ಅಗತ್ಯ ಮಾಹಿತಿಯನ್ನು ಕಂಡುಕೊಳ್ಳಿ.",
    "medicationsTitle": "ಸಾಮಾನ್ಯ ಔಷಧಿಗಳ ಮಾರ್ಗದರ್ಶಿ",
    "medicationsDesc": "ಸಾಮಾನ್ಯವಾಗಿ ಸೂಚಿಸಲಾದ ಔಷಧಿಗಳು, ಅವುಗಳ ಉದ್ದೇಶಗಳು ಮತ್ತು ಪ್ರಮುಖ ಸುರಕ್ಷತಾ ಮಾಹಿತಿಯೊಂದಿಗೆ ಪರಿಚಿತರಾಗಿರಿ.",
    "virusTitle": "ಋತುಕಾಲಿಕ ವೈರಸ್ ರಕ್ಷಣೆ",
    "virusDesc": "ತಡೆಗಟ್ಟುವಿಕೆ, ರೋಗಲಕ್ಷಣಗಳು ಮತ್ತು ಚಿಕಿತ್ಸೆಗಳ ಕುರಿತು ನವೀಕೃತ ಮಾಹಿತಿಯೊಂದಿಗೆ ಋತುಕಾಲಿಕ ವೈರಸ್‌ಗಳ ವಿರುದ್ಧ ರಕ್ಷಣೆ ಪಡೆಯಿರಿ.",
    
    // CTA section translations
    "ctaTitle": "ನಿಮ್ಮ ಆರೋಗ್ಯ ಜ್ಞಾನದ ಪ್ರಯಾಣ ಇಲ್ಲಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ",
    "ctaDescription": "ನಿಮ್ಮ ಆರೋಗ್ಯ ಮತ್ತು ಯೋಗಕ್ಷೇಮದ ಬಗ್ಗೆ ತಿಳುವಳಿಕೆಯುಳ್ಳ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ನಮ್ಮ ಸಮಗ್ರ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
    "exploreDiseases": "ರೋಗಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    "browseMedications": "ಔಷಧಿಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ",
    
    // Medical illustration section
    "healthCompanion1": "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಸಹಾಯಕ",
    "companionDescription": "ವಿಶ್ವಾಸಾರ್ಹ ವೈದ್ಯಕೀಯ ಮಾಹಿತಿಯನ್ನು ಪ್ರವೇಶಿಸಿ, ನಿಮ್ಮ ರೋಗಲಕ್ಷಣಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ವಿವಿಧ ಆರೋಗ್ಯ ಪರಿಸ್ಥಿತಿಗಳ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
    "expertReviewed": "ತಜ್ಞ-ಪರಿಶೀಲಿಸಿದ ಆರೋಗ್ಯ ವಿಷಯ",
    "interactiveChecker": "ಸಂವಾದಾತ್ಮಕ ರೋಗಲಕ್ಷಣ ಪರೀಕ್ಷಕ",
    "medicalDatabase": "ಸಮಗ್ರ ವೈದ್ಯಕೀಯ ಡೇಟಾಬೇಸ್",
    
    // Details page translations
    "invalidUrlParams": "ಅಮಾನ್ಯ URL ಪ್ಯಾರಾಮೀಟರ್‌ಗಳು",
    "invalidType": "ಅಮಾನ್ಯ ಪ್ರಕಾರ",
    "notFound": "ಕಂಡುಬಂದಿಲ್ಲ",
    "loadingInfo": "ಮಾಹಿತಿಯನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    "infoNotFound": "ಮಾಹಿತಿ ಕಂಡುಬಂದಿಲ್ಲ",
    "requestedInfoNotFound": "ವಿನಂತಿಸಿದ ಮಾಹಿತಿಯನ್ನು ಹುಡುಕಲಾಗಲಿಲ್ಲ.",
    "goBack": "ಹಿಂದೆ ಹೋಗಿ"
  },
  tamil: {
    "home": "முகப்பு",
    "search": "தேடல்",
    "diseases": "நோய்கள்",
    "medications": "மருந்துகள்",
    "healthTools": "சுகாதார கருவிகள்",
    "chat": "அரட்டை",
    "news": "செய்திகள்",
    "languageChanged": "மொழி தமிழுக்கு மாற்றப்பட்டது",
    "featuredTools": "சிறப்பு கருவிகள்",
    "viewAll": "அனைத்தையும் காண்",
    "medicalInfo": "மருத்துவ தகவல்கள்",
    "yourHealth": "உங்கள் ஆரோக்கிய பயணம்",
    "welcomeMessage": "உங்கள் ஆரோக்கிய துணை",
    "searchPlaceholder": "நோய்கள், மருந்துகள் அல்லது ஆரோக்கிய கருவிகளைத் தேடுங்கள்",
    "startNow": "இப்போது தொடங்குங்கள்",
    "exploreTools": "கருவிகளை ஆராயுங்கள்",
    "aboutUs": "எங்களை பற்றி",
    "contactUs": "எங்களை தொடர்பு கொள்ள",
    
    // New translations for health tools section
    "interactiveTools": "ஊடாடும் சுகாதார கருவிகள்",
    "toolsDescription": "உங்கள் ஆரோக்கியத்தை கண்காணிக்கவும், கண்காணிக்கவும், மேம்படுத்தவும் உதவும் வகையில் வடிவமைக்கப்பட்ட எங்கள் ஊடாடும் கருவிகளின் தொகுப்பை அணுகவும்.",
    "open": "திற",
    "exploreAllTools": "அனைத்து சுகாதார கருவிகளையும் ஆராயுங்கள்",
    
    // BMI Calculator translations
    "bmiTitle": "BMI கால்குலேட்டர்",
    "bmiDescription": "உங்கள் எடை உங்கள் உயரத்திற்கு ஆரோக்கியமானதா என்பதை தீர்மானிக்க உங்கள் உடல் நிறை குறியீட்டை கணக்கிடுங்கள்.",
    
    // Calorie Calculator translations
    "caloriesTitle": "கலோரி கால்குலேட்டர்",
    "caloriesDescription": "உங்கள் வயது, பாலினம் மற்றும் செயல்பாட்டு அளவின் அடிப்படையில் உங்கள் தினசரி கலோரி தேவைகளை மதிப்பிடுங்கள்.",
    
    // Period Tracker translations
    "periodTitle": "கால கண்காணிப்பு",
    "periodDescription": "உங்கள் மாதவிடாய் சுழற்சியைக் கண்காணிக்கவும், வரவிருக்கும் காலங்களை கணிக்கவும் மற்றும் உங்கள் கருவுறுதல் சாளரத்தை கண்காணிக்கவும்.",
    
    // Mental Health Screener translations
    "mentalTitle": "மனநல ஸ்கிரீனர்",
    "mentalDescription": "ஒரு ரகசிய மனநல மதிப்பீட்டை எடுத்து தனிப்பயனாக்கப்பட்ட பரிந்துரைகளைப் பெறுங்கள்.",
    
    // First Aid Helper translations
    "firstaidTitle": "முதலுதவி உதவியாளர்",
    "firstaidDescription": "பொதுவான அவசரநிலைகளுக்கான படிப்படியான முதலுதவி வழிமுறைகளுக்கு உடனடி அணுகலைப் பெறுங்கள்.",
    
    // Symptom Checker translations
    "symptomTitle": "அறிகுறி சரிபார்ப்பு",
    "symptomDescription": "சாத்தியமான நிலைமைகளைப் பற்றிய ஆரம்ப புரிதலைப் பெற உங்கள் அறிகுறிகளைச் சரிபார்க்கவும்.",
    
    // News and Tips translations
    "newsAndTips": "சுகாதார செய்திகள் & உதவிக்குறிப்புகள்",
    "stayInformed": "எங்கள் நிபுணர் மதிப்பாய்வு செய்யப்பட்ட உள்ளடக்கத்துடன் முக்கியமான சுகாதார பிரச்சினைகள் குறித்து தொடர்ந்து தெரிந்து கொள்ளுங்கள்.",
    "latestNews": "சமீபத்திய சுகாதார செய்திகள்",
    "research": "ஆராய்ச்சி",
    "sleepStudyTitle": "புதிய ஆய்வு தூக்கத்தின் தரத்தை இதய ஆரோக்கியத்துடன் இணைக்கிறது",
    "sleepStudyDescription": "மோசமான தூக்கத்தின் தரம் இருதய பிரச்சினைகள் ஏற்படும் அபாயத்தை கணிசமாக அதிகரிக்கிறது என்று ஆராய்ச்சியாளர்கள் கண்டறிந்துள்ளனர்.",
    "newsDate1": "ஏப்ரல் 15, 2025",
    "viewAllNews": "அனைத்து செய்திகளையும் காண்க",
    "healthTips": "சுகாதார உதவிக்குறிப்புகள்",
    "stayHydrated": "நீரேற்றமாக இருங்கள்",
    "stayHydratedTip": "சரியான நீரேற்ற அளவை பராமரிக்க தினமும் குறைந்தது 8 கிளாஸ் தண்ணீர் குடிக்கவும்.",
    "viewAllTips": "அனைத்து உதவிக்குறிப்புகளையும் காண்க",
    
    // Featured section translations
    "featuredTopics": "சிறப்பு சுகாதார தலைப்புகள்",
    "featuredTopicsDesc": "எங்கள் நிபுணர் மதிப்பாய்வு செய்யப்பட்ட உள்ளடக்கத்துடன் முக்கியமான சுகாதார பிரச்சினைகள் குறித்து தொடர்ந்து தெரிந்து கொள்ளுங்கள்.",
    "diabetesTitle": "நீரிழிவு நோயைப் புரிந்துகொள்வது",
    "diabetesDesc": "நீரிழிவு நோயின் பல்வேறு வகைகள், ஆபத்து காரணிகள் மற்றும் மேலாண்மை உத்திகள் பற்றி அறிக.",
    "heartTitle": "இதய ஆரோக்கிய அடிப்படைகள்",
    "heartDesc": "ஆரோக்கியமான இதயத்தை பராமரித்தல், எச்சரிக்கை அறிகுறிகளை அடையாளம் காணுதல் மற்றும் தடுப்பு நடவடிக்கைகள் பற்றிய அத்தியாவசிய தகவல்களைக் கண்டறியவும்.",
    "medicationsTitle": "பொதுவான மருந்துகள் வழிகாட்டி",
    "medicationsDesc": "அடிக்கடி பரிந்துரைக்கப்படும் மருந்துகள், அவற்றின் நோக்கங்கள் மற்றும் முக்கியமான பாதுகாப்பு தகவல்களுடன் பழகுங்கள்.",
    "virusTitle": "பருவகால வைரஸ் பாதுகாப்பு",
    "virusDesc": "தடுப்பு, அறிகுறிகள் மற்றும் சிகிச்சைகள் பற்றிய புதுப்பித்த தகவல்களுடன் பருவகால வைரஸ்களுக்கு எதிராக பாதுகாப்பாக இருங்கள்.",
    
    // CTA section translations
    "ctaTitle": "உங்கள் சுகாதார அறிவு பயணம் இங்கே தொடங்குகிறது",
    "ctaDescription": "உங்கள் ஆரோக்கியம் மற்றும் நல்வாழ்வு குறித்து தகவலறிந்த முடிவுகளை எடுக்க எங்கள் விரிவான ஆதாரங்களை ஆராயுங்கள்.",
    "exploreDiseases": "நோய்களை ஆராயுங்கள்",
    "browseMedications": "மருந்துகளை உலாவுக",
    
    // Medical illustration section
    "healthCompanion1": "உங்கள் தனிப்பட்ட சுகாதார துணை",
    "companionDescription": "நம்பகமான மருத்துவ தகவல்களை அணுகவும், உங்கள் அறிகுறிகளைச் சரிபார்க்கவும், ஒரே இடத்தில் பல்வேறு சுகாதார நிலைமைகள் பற்றி அறியவும்.",
    "expertReviewed": "நிபுணர் மதிப்பாய்வு செய்யப்பட்ட சுகாதார உள்ளடக்கம்",
    "interactiveChecker": "ஊடாடும் அறிகுறி சரிபார்ப்பு",
    "medicalDatabase": "விரிவான மருத்துவ தரவுத்தளம்",
    
    // Details page translations
    "invalidUrlParams": "தவறான URL அளவுருக்கள்",
    "invalidType": "தவறான வகை",
    "notFound": "காணப்படவில்லை",
    "loadingInfo": "தகவல் ஏற்றப்படுகிறது...",
    "infoNotFound": "தகவல் கிடைக்கவில்லை",
    "requestedInfoNotFound": "கோரப்பட்ட தகவல் கிடைக்கவில்லை.",
    "goBack": "திரும்பிச் செல்லுங்கள்"
  },
  telugu: {
    "home": "హోమ్",
    "search": "శోధన",
    "diseases": "వ్యాధులు",
    "medications": "మందులు",
    "healthTools": "ఆరోగ్య పరికరాలు",
    "chat": "చాట్",
    "news": "వార్తలు",
    "languageChanged": "భాష తెలుగుకు మార్చబడింది",
    "featuredTools": "ఫీచర్డ్ సాధనాలు",
    "viewAll": "అన్నీ చూడండి",
    "medicalInfo": "వైద్య సమాచారం",
    "yourHealth": "మీ ఆరోగ్య ప్రయాణం",
    "welcomeMessage": "మీ ఆరోగ్య సహచరుడు",
    "searchPlaceholder": "వ్యాధులు, మందులు లేదా ఆరోగ్య పరికరాలను శోధించండి",
    "startNow": "ఇప్పుడే ప్రారంభించండి",
    "exploreTools": "పరికరాలను అన్వేషించండి",
    "aboutUs": "మా గురించి",
    "contactUs": "మమ్మల్ని సంప్రదించండి",
    
    // New translations for health tools section
    "interactiveTools": "ఇంటరాక్టివ్ ఆరోగ్య ఉపకరణాలు",
    "toolsDescription": "మీ ఆరోగ్యాన్ని ట్రాక్ చేయడానికి, పర్యవేక్షించడానికి మరియు మెరుగుపరచడానికి మీకు సహాయపడటానికి రూపొందించిన మా ఇంటరాక్టివ్ టూల్స్ సేకరణను యాక్సెస్ చేయండి.",
    "open": "తెరువు",
    "exploreAllTools": "అన్ని ఆరోగ్య సాధనాలను అన్వేషించండి",
    
    // BMI Calculator translations
    "bmiTitle": "BMI కాలిక్యులేటర్",
    "bmiDescription": "మీ ఎత్తుకు మీ బరువు ఆరోగ్యకరమైనదేనా అని తెలుసుకోవడానికి మీ బాడీ మాస్ ఇండెక్స్‌ను లెక్కించండి.",
    
    // Calorie Calculator translations
    "caloriesTitle": "క్యాలరీ కాలిక్యులేటర్",
    "caloriesDescription": "మీ వయస్సు, లింగం మరియు కార్యాచరణ స్థాయి ఆధారంగా మీ రోజువారీ క్యాలరీ అవసరాలను అంచనా వేయండి.",
    
    // Period Tracker translations
    "periodTitle": "పీరియడ్ ట్రాకర్",
    "periodDescription": "మీ నెలసరి చక్రం ట్రాక్ చేయండి, రాబోయే కాలాలను అంచనా వేయండి మరియు మీ సంతానోత్పత్తి విండోను పర్యవేక్షించండి.",
    
    // Mental Health Screener translations
    "mentalTitle": "మానసిక ఆరోగ్య స్క్రీనర్",
    "mentalDescription": "ఒక రహస్య మానసిక ఆరోగ్య అంచనా వేసి వ్యక్తిగతీకరించిన సిఫార్సులను పొందండి.",
    
    // First Aid Helper translations
    "firstaidTitle": "ప్రథమ చికిత్స సహాయకుడు",
    "firstaidDescription": "సాధారణ అత్యవసర పరిస్థితుల కోసం స్టెప్-బై-స్టెప్ ప్రథమ చికిత్స సూచనలకు తక్షణ ప్రాప్యత పొందండి.",
    
    // Symptom Checker translations
    "symptomTitle": "లక్షణం తనిఖీ",
    "symptomDescription": "సాధ్యమయ్యే పరిస్థితుల గురించి ప్రాథమిక అవగాహన పొందడానికి మీ లక్షణాలను తనిఖీ చేయండి.",
    
    // News and Tips translations
    "newsAndTips": "ఆరోగ్య వార్తలు & చిట్కాలు",
    "stayInformed": "మా నిపుణుల సమీక్షించిన కంటెంట్‌తో ముఖ్యమైన ఆరోగ్య సమస్యల గురించి తెలుసుకోండి.",
    "latestNews": "తాజా ఆరోగ్య వార్తలు",
    "research": "పరిశోధన",
    "sleepStudyTitle": "కొత్త అధ్యయనం నిద్ర నాణ్యతను గుండె ఆరోగ్యానికి ముడిపెడుతుంది",
    "sleepStudyDescription": "పేలవమైన నిద్ర నాణ్యత హృదయ సంబంధ సమస్యల ప్రమాదాన్ని గణనీయంగా పెంచుతుందని పరిశోధకులు కనుగొన్నారు.",
    "newsDate1": "ఏప్రిల్ 15, 2025",
    "viewAllNews": "అన్ని వార్తలను చూడండి",
    "healthTips": "ఆరోగ్య చిట్కాలు",
    "stayHydrated": "హైడ్రేటెడ్ గా ఉండండి",
    "stayHydratedTip": "సరైన ఆర్ద్రీకరణ స్థాయిని నిర్వహించడానికి ప్రతిరోజూ కనీసం 8 గ్లాసుల నీరు త్రాగాలి.",
    "viewAllTips": "అన్ని చిట్కాలను చూడండి",
    
    // Featured section translations
    "featuredTopics": "ఫీచర్ చేసిన ఆరోగ్య అంశాలు",
    "featuredTopicsDesc": "మా నిపుణుల సమీక్షించిన కంటెంట్‌తో ముఖ్యమైన ఆరోగ్య సమస్యల గురించి తెలుసుకోండి.",
    "diabetesTitle": "డయాబెటిస్ అర్థం చేసుకోవడం",
    "diabetesDesc": "వివిధ రకాల డయాబెటిస్, ప్రమాద కారకాలు మరియు నిర్వహణ వ్యూహాల గురించి తెలుసుకోండి.",
    "heartTitle": "గుండె ఆరోగ్య బేసిక్స్",
    "heartDesc": "ఆరోగ్యకరమైన గుండెను నిర్వహించడం, హెచ్చరిక సంకేతాలను గుర్తించడం మరియు నివారణ చర్యల గురించి అవసరమైన సమాచారాన్ని కనుగొనండి.",
    "medicationsTitle": "సాధారణ మందుల గైడ్",
    "medicationsDesc": "తరచుగా సూచించిన మందులు, వాటి ప్రయోజనాలు మరియు ముఖ్యమైన భద్రతా సమాచారంతో సుపరిచితులు అవ్వండి.",
    "virusTitle": "సీజనల్ వైరస్ రక్షణ",
    "virusDesc": "నివారణ, లక్షణాలు మరియు చికిత్సల గురించి నవీనమైన సమాచారంతో కాలానుగుణ వైరస్ల నుండి రక్షించబడండి.",
    
    // CTA section translations
    "ctaTitle": "మీ ఆరోగ్య జ్ఞాన ప్రయాణం ఇక్కడ ప్రారంభమవుతుంది",
    "ctaDescription": "మీ ఆరోగ్యం మరియు శ్రేయస్సు గురించి సమాచారం నిర్ణయాలు తీసుకోవడానికి మా సమగ్ర వనరులను అన్వేషించండి.",
    "exploreDiseases": "వ్యాధులను అన్వేషించండి",
    "browseMedications": "మందులను బ్రౌజ్ చేయండి",
    
    // Medical illustration section
    "healthCompanion1": "మీ వ్యక్తిగత ఆరోగ్య సహచరుడు",
    "companionDescription": "నమ్మకమైన వైద్య సమాచారాన్ని యాక్సెస్ చేయండి, మీ లక్షణాలను తనిఖీ చేయండి మరియు ఒకే చోట వివిధ ఆరోగ్య పరిస్థితుల గురించి తెలుసుకోండి.",
    "expertReviewed": "నిపుణుల సమీక్షించిన ఆరోగ్య కంటెంట్",
    "interactiveChecker": "ఇంటరాక్టివ్ లక్షణం తనిఖీ",
    "medicalDatabase": "సమగ్ర వైద్య డేటాబేస్",
    
    // Details page translations
    "invalidUrlParams": "చెల్లని URL పారామీటర్లు",
    "invalidType": "చెల్లని రకం",
    "notFound": "కనుగొనబడలేదు",
    "loadingInfo": "సమాచారం లోడ్ అవుతోంది...",
    "infoNotFound": "సమాచారం కనుగొనబడలేదు",
    "requestedInfoNotFound": "అభ్యర్థించిన సమాచారం కనుగొనబడలేదు.",
    "goBack": "వెనక్కి వెళ్ళండి"
  },
  malayalam: {
    "home": "ഹോം",
    "search": "തിരയുക",
    "diseases": "രോഗങ്ങൾ",
    "medications": "മരുന്നുകൾ",
    "healthTools": "ആരോഗ്യ ഉപകരണങ്ങൾ",
    "chat": "ചാറ്റ്",
    "news": "വാർത്തകൾ",
    "languageChanged": "ഭാഷ മലയാളത്തിലേക്ക് മാറ്റി",
    "featuredTools": "പ്രധാന ഉപകരണങ്ങൾ",
    "viewAll": "എല്ലാം കാണുക",
    "medicalInfo": "മെഡിക്കൽ വിവരങ്ങൾ",
    "yourHealth": "നിങ്ങളുടെ ആരോഗ്യ യാത്ര",
    "welcomeMessage": "നിങ്ങളുടെ ആരോഗ്യ സഹചാരി",
    "searchPlaceholder": "രോഗങ്ങൾ, മരുന്നുകൾ അല്ലെങ്കിൽ ആരോഗ്യ ഉപകരണങ്ങൾ തിരയുക",
    "startNow": "ഇപ്പോൾ ആരംഭിക്കുക",
    "exploreTools": "ഉപകരണങ്ങൾ പര്യവേക്ഷണം ചെയ്യുക",
    "aboutUs": "ഞങ്ങളെ കുറിച്ച്",
    "contactUs": "ഞങ്ങളെ സമീപിക്കുക",
    
    // New translations for health tools section
    "interactiveTools": "സംവേദനാത്മക ആരോഗ്യ ഉപകരണങ്ങൾ",
    "toolsDescription": "നിങ്ങളുടെ ആരോഗ്യം ട്രാക്കുചെയ്യാനും നിരീക്ഷിക്കാനും മെച്ചപ്പെടുത്താനും നിങ്ങളെ സഹായിക്കുന്നതിന് രൂപകൽപ്പന ചെയ്‌തിട്ടുള്ള ഞങ്ങളുടെ സംവേദനാത്മക ഉപകരണങ്ങളുടെ ശേഖരം ആക്‌സസ് ചെയ്യുക.",
    "open": "തുറക്കുക",
    "exploreAllTools": "എല്ലാ ആരോഗ്യ ഉപകരണങ്ങളും പര്യവേക്ഷണം ചെയ്യുക",
    
    // BMI Calculator translations
    "bmiTitle": "BMI കാൽക്കുലേറ്റർ",
    "bmiDescription": "നിങ്ങളുടെ ഉയരത്തിന് നിങ്ങളുടെ ഭാരം ആരോഗ്യകരമാണോ എന്ന് നിർണ്ണയിക്കാൻ നിങ്ങളുടെ ബോഡി മാസ് സൂചിക കണക്കാക്കുക.",
    
    // Calorie Calculator translations
    "caloriesTitle": "കലോറി കാൽക്കുലേറ്റർ",
    "caloriesDescription": "നിങ്ങളുടെ പ്രായം, ലിംഗഭേദം, പ്രവർത്തന നില എന്നിവ അടിസ്ഥാനമാക്കി നിങ്ങളുടെ പ്രതിദിന കലോറി ആവശ്യകതകൾ കണക്കാക്കുക.",
    
    // Period Tracker translations
    "periodTitle": "പിരീഡ് ട്രാക്കർ",
    "periodDescription": "നിങ്ങളുടെ ആർത്തവ ചക്രം ട്രാക്കുചെയ്യുക, വരാനിരിക്കുന്ന കാലഘട്ടങ്ങൾ പ്രവചിപ്പിക്കുക, നിങ്ങളുടെ ഫെർട്ടിലിറ്റി വിൻഡോ നിരീക്ഷിക്കുക.",
    
    // Mental Health Screener translations
    "mentalTitle": "മാനസികാരോഗ്യ സ്ക്രീനർ",
    "mentalDescription": "ഒരു രഹസ്യ മാനസികാരോഗ്യ വിലയിരുത്തൽ നടത്തി വ്യക്തിഗത ശുപാർശകൾ നേടുക.",
    
    // First Aid Helper translations
    "firstaidTitle": "പ്രഥമശുശ്രൂഷ സഹായി",
    "firstaidDescription": "പൊതുവായ അത്യാഹിതങ്ങൾക്കുള്ള പടിപടിയായുള്ള പ്രഥമശുശ്രൂഷ നിർദ്ദേശങ്ങളിലേക്ക് തൽക്ഷണ ആക്സസ് നേടുക.",
    
    // Symptom Checker translations
    "symptomTitle": "ലക്ഷണ പരിശോധകൻ",
    "symptomDescription": "സാധ്യമായ അവസ്ഥകളെക്കുറിച്ച് പ്രാഥമിക ധാരണ ലഭിക്കുന്നതിന് നിങ്ങളുടെ ലക്ഷണങ്ങൾ പരിശോധിക്കുക.",
    
    // News and Tips translations
    "newsAndTips": "ആരോഗ്യ വാർത്തകളും ടിപ്പുകളും",
    "stayInformed": "ഞങ്ങളുടെ വിദഗ്ദ്ധർ അവലോകനം ചെയ്ത ഉള്ളടക്കം ഉപയോഗിച്ച് പ്രധാന ആരോഗ്യ പ്രശ്നങ്ങളെക്കുറിച്ച് വിവരങ്ങൾ നേടുക.",
    "latestNews": "ഏറ്റവും പുതിയ ആരോഗ്യ വാർത്തകൾ",
    "research": "ഗവേഷണം",
    "sleepStudyTitle": "പുതിയ പഠനം ഉറക്കത്തിന്റെ ഗുണനിലവാരത്തെ ഹൃദയാരോഗ്യവുമായി ബന്ധിപ്പിക്കുന്നു",
    "sleepStudyDescription": "മോശം ഉറക്ക ഗുണനിലവാരം ഹൃദയ സംബന്ധമായ പ്രശ്നങ്ങളുടെ അപകടസാധ്യത ഗണ്യമായി വർദ്ധിപ്പിക്കുന്നുവെന്ന് ഗവേഷകർ കണ്ടെത്തി.",
    "newsDate1": "ഏപ്രിൽ 15, 2025",
    "viewAllNews": "എല്ലാ വാർത്തകളും കാണുക",
    "healthTips": "ആരോഗ്യ നുറുങ്ങുകൾ",
    "stayHydrated": "ഹൈഡ്രേറ്റഡ് ആയിരിക്കുക",
    "stayHydratedTip": "ശരിയായ ഹൈഡ്രേഷൻ നിലകൾ നിലനിർത്തുന്നതിന് ദിവസവും കുറഞ്ഞത് 8 ഗ്ലാസ് വെള്ളം കുടിക്കുക.",
    "viewAllTips": "എല്ലാ നുറുങ്ങുകളും കാണുക",
    
    // Featured section translations
    "featuredTopics": "പ്രമുഖ ആരോഗ്യ വിഷയങ്ങൾ",
    "featuredTopicsDesc": "ഞങ്ങളുടെ വിദഗ്ധർ അവലോകനം ചെയ്ത ഉള്ളടക്കത്തോടെ പ്രധാനപ്പെട്ട ആരോഗ്യ പ്രശ്നങ്ങളെക്കുറിച്ച് അറിഞ്ഞിരിക്കുക.",
    "diabetesTitle": "പ്രമേഹത്തെ മനസ്സിലാക്കുന്നു",
    "diabetesDesc": "വിവിധ തരം പ്രമേഹങ്ങൾ, അപകടസാധ്യതാ ഘടകങ്ങൾ, നിയന്ത്രണ തന്ത്രങ്ങൾ എന്നിവയെക്കുറിച്ച് മനസ്സിലാക്കുക.",
    "heartTitle": "ഹൃദയാരോഗ്യ അടിസ്ഥാന കാര്യങ്ങൾ",
    "heartDesc": "ആരോഗ്യകരമായ ഹൃദയം പരിപാലിക്കുന്നത്, മുന്നറിയിപ്പ് ലക്ഷണങ്ങൾ തിരിച്ചറിയുന്നത്, പ്രതിരോധ നടപടികൾ എന്നിവയെക്കുറിച്ചുള്ള അവശ്യ വിവരങ്ങൾ കണ്ടെത്തുക.",
    "medicationsTitle": "സാധാരണ മരുന്നുകളുടെ ഗൈഡ്",
    "medicationsDesc": "പതിവായി നിർദ്ദേശിക്കുന്ന മരുന്നുകൾ, അവയുടെ ഉദ്ദേശ്യങ്ങൾ, പ്രധാനപ്പെട്ട സുരക്ഷാ വിവരങ്ങൾ എന്നിവയെക്കുറിച്ച് പരിചയപ്പെടുക.",
    "virusTitle": "സീസണൽ വൈറസ് പ്രതിരോധം",
    "virusDesc": "പ്രതിരോധം, ലക്ഷണങ്ങൾ, ചികിത്സകൾ എന്നിവയെക്കുറിച്ചുള്ള അപ്ഡേറ്റ് ചെയ്ത വിവരങ്ങളോടെ സീസണൽ വൈറസുകളിൽ നിന്ന് സംരക്ഷിക്കപ്പെടുക.",
    
    // CTA section translations
    "ctaTitle": "നിങ്ങളുടെ ആരോഗ്യ അറിവ് യാത്ര ഇവിടെ തുടങ്ങുന്നു",
    "ctaDescription": "നിങ്ങളുടെ ആരോഗ്യത്തെയും ക്ഷേമത്തെയും കുറിച്ച് അറിവുള്ള തീരുമാനങ്ങൾ എടുക്കുന്നതിന് ഞങ്ങളുടെ സമഗ്രമായ വിഭവങ്ങൾ പര്യവേക്ഷണം ചെയ്യുക.",
    "exploreDiseases": "രോഗങ്ങൾ പര്യവേക്ഷണം ചെയ്യുക",
    "browseMedications": "മരുന്നുകൾ ബ്രൗസ് ചെയ്യുക",
    
    // Medical illustration section
    "healthCompanion1": "നിങ്ങളുടെ സ്വകാര്യ ആരോഗ്യ സഹചാരി",
    "companionDescription": "വിശ്വസനീയമായ മെഡിക്കൽ വിവരങ്ങൾ ആക്സസ് ചെയ്യുക, നിങ്ങളുടെ ലക്ഷണങ്ങൾ പരിശോധിക്കുക, ഒരേ സ്ഥലത്ത് വ്യത്യസ്ത ആരോഗ്യ അവസ്ഥകളെക്കുറിച്ച് പഠിക്കുക.",
    "expertReviewed": "വിദഗ്ധർ അവലോകനം ചെയ്ത ആരോഗ്യ ഉള്ളടക്കം",
    "interactiveChecker": "ഇന്ററാക്ടീവ് ലക്ഷണ പരിശോധകൻ",
    "medicalDatabase": "സമഗ്രമായ മെഡിക്കൽ ഡാറ്റാബേസ്",
    
    // Details page translations
    "invalidUrlParams": "അസാധുവായ URL പാരാമീറ്ററുകൾ",
    "invalidType": "അസാധുവായ തരം",
    "notFound": "കണ്ടെത്തിയില്ല",
    "loadingInfo": "വിവരങ്ങൾ ലോഡ് ചെയ്യുന്നു...",
    "infoNotFound": "വിവരങ്ങൾ കണ്ടെത്തിയില്ല",
    "requestedInfoNotFound": "അഭ്യർത്ഥിച്ച വിവരങ്ങൾ കണ്ടെത്താനായില്ല.",
    "goBack": "തിരികെ പോകുക"
  }
};
