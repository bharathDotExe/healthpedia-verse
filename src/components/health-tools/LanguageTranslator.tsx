
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Globe, Language, Translate, ArrowRightLeft, Copy } from "lucide-react";

const LanguageTranslator = () => {
  const [selectedLanguage, setSelectedLanguage] = useState("english");
  const { toast } = useToast();
  
  const handleLanguageChange = (lang: string) => {
    setSelectedLanguage(lang);
    toast({
      title: "Language Changed",
      description: `Page language has been changed to ${getLanguageName(lang)}`,
    });
  };
  
  const getLanguageName = (code: string) => {
    const languages: {[key: string]: string} = {
      "english": "English",
      "hindi": "हिंदी (Hindi)",
      "kannada": "ಕನ್ನಡ (Kannada)",
      "tamil": "தமிழ் (Tamil)",
      "telugu": "తెలుగు (Telugu)",
      "malayalam": "മലയാളം (Malayalam)"
    };
    return languages[code] || code;
  };
  
  const commonPhrases = [
    { 
      phrase: "How are you feeling today?",
      translations: {
        english: "How are you feeling today?",
        hindi: "आज आप कैसा महसूस कर रहे हैं?",
        kannada: "ಇಂದು ನೀವು ಹೇಗೆ ಭಾವಿಸುತ್ತಿದ್ದೀರಿ?",
        tamil: "இன்று நீங்கள் எப்படி உணருகிறீர்கள்?",
        telugu: "మీరు ఈరోజు ఎలా ఫీలవుతున్నారు?",
        malayalam: "ഇന്ന് നിങ്ങൾക്ക് എങ്ങനെ തോന്നുന്നു?"
      }
    },
    { 
      phrase: "I need to see a doctor",
      translations: {
        english: "I need to see a doctor",
        hindi: "मुझे डॉक्टर से मिलने की जरूरत है",
        kannada: "ನನಗೆ ವೈದ್ಯರನ್ನು ನೋಡುವ ಅಗತ್ಯವಿದೆ",
        tamil: "எனக்கு டாக்டரைப் பார்க்க வேண்டும்",
        telugu: "నాకు డాక్టర్ని చూడాలి",
        malayalam: "എനിക്ക് ഒരു ഡോക്ടറെ കാണേണ്ടതുണ്ട്"
      }
    },
    { 
      phrase: "I have a headache",
      translations: {
        english: "I have a headache",
        hindi: "मुझे सिरदर्द है",
        kannada: "ನನಗೆ ತಲೆನೋವು ಇದೆ",
        tamil: "எனக்கு தலைவலி உள்ளது",
        telugu: "నాకు తలనొప్పి ఉంది",
        malayalam: "എനിക്ക് തലവേദന ഉണ്ട്"
      }
    },
    { 
      phrase: "Take medicine twice daily",
      translations: {
        english: "Take medicine twice daily",
        hindi: "दवा दिन में दो बार लें",
        kannada: "ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳಿ",
        tamil: "ஒரு நாளைக்கு இரண்டு முறை மருந்து எடுத்துக்கொள்ளுங்கள்",
        telugu: "రోజుకు రెండుసార్లు మందు వేసుకోండి",
        malayalam: "ദിവസവും രണ്ടുനേരം മരുന്ന് കഴിക്കുക"
      }
    },
    { 
      phrase: "Drink plenty of water",
      translations: {
        english: "Drink plenty of water",
        hindi: "खूब पानी पीएं",
        kannada: "ಹೆಚ್ಚು ನೀರು ಕುಡಿಯಿರಿ",
        tamil: "நிறைய தண்ணீர் குடிக்கவும்",
        telugu: "పుష్కలంగా నీరు త్రాగండి",
        malayalam: "ധാരാളം വെള്ളം കുടിക്കുക"
      }
    }
  ];
  
  const medicalTerms = [
    { 
      term: "Allergy",
      translations: {
        english: "Allergy",
        hindi: "एलर्जी",
        kannada: "ಅಲರ್ಜಿ",
        tamil: "ஒவ்வாமை",
        telugu: "అలెర్జీ",
        malayalam: "അലർജി"
      }
    },
    { 
      term: "Blood pressure",
      translations: {
        english: "Blood pressure",
        hindi: "रक्तचाप",
        kannada: "ರಕ್ತದೊತ್ತಡ",
        tamil: "இரத்த அழுத்தம்",
        telugu: "రక్తపోటు",
        malayalam: "രക്തസമ്മർദ്ദം"
      }
    },
    { 
      term: "Diabetes",
      translations: {
        english: "Diabetes",
        hindi: "मधुमेह",
        kannada: "ಮಧುಮೇಹ",
        tamil: "நீரிழிவு நோய்",
        telugu: "మధుమేహం",
        malayalam: "പ്രമേഹം"
      }
    },
    { 
      term: "Fever",
      translations: {
        english: "Fever",
        hindi: "बुखार",
        kannada: "ಜ್ವರ",
        tamil: "காய்ச்சல்",
        telugu: "జ్వరం",
        malayalam: "പനി"
      }
    },
    { 
      term: "Prescription",
      translations: {
        english: "Prescription",
        hindi: "नुस्खा",
        kannada: "ಚಿಕಿತ್ಸಾ ಪತ್ರ",
        tamil: "மருந்துச்சீட்டு",
        telugu: "వైద్య సూచన",
        malayalam: "കുറിപ്പടി"
      }
    }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: "Text has been copied to clipboard",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-purple-500" />
          Language Translator
        </CardTitle>
        <CardDescription>Translate common medical phrases and terms</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="language">Select Language</Label>
          <Select value={selectedLanguage} onValueChange={handleLanguageChange}>
            <SelectTrigger id="language" className="w-full">
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="english">English</SelectItem>
              <SelectItem value="hindi">हिंदी (Hindi)</SelectItem>
              <SelectItem value="kannada">ಕನ್ನಡ (Kannada)</SelectItem>
              <SelectItem value="tamil">தமிழ் (Tamil)</SelectItem>
              <SelectItem value="telugu">తెలుగు (Telugu)</SelectItem>
              <SelectItem value="malayalam">മലയാളം (Malayalam)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="rounded-lg border divide-y">
          <div className="p-4 bg-purple-50">
            <h3 className="font-medium text-purple-800 flex items-center gap-2 mb-2">
              <Translate className="h-4 w-4" />
              Common Medical Phrases
            </h3>
            <p className="text-sm text-purple-600">Essential phrases to communicate with healthcare providers</p>
          </div>
          
          <div className="divide-y">
            {commonPhrases.map((item, index) => (
              <div key={index} className="p-4 hover:bg-gray-50">
                <div className="flex justify-between items-center">
                  <div className="font-medium text-gray-700">{item.phrase}</div>
                  <Button 
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(item.translations[selectedLanguage as keyof typeof item.translations])}
                    className="h-8 w-8 p-0"
                  >
                    <Copy className="h-4 w-4" />
                    <span className="sr-only">Copy</span>
                  </Button>
                </div>
                <div className="mt-1 text-md text-purple-700">
                  {item.translations[selectedLanguage as keyof typeof item.translations]}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="rounded-lg border divide-y">
          <div className="p-4 bg-blue-50">
            <h3 className="font-medium text-blue-800 flex items-center gap-2 mb-2">
              <Language className="h-4 w-4" />
              Important Medical Terms
            </h3>
            <p className="text-sm text-blue-600">Common medical terminology translations</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x">
            {medicalTerms.map((item, index) => (
              <div key={index} className="p-4 hover:bg-gray-50">
                <div className="font-medium text-gray-700">{item.term}</div>
                <div className="mt-1 text-md text-blue-700">
                  {item.translations[selectedLanguage as keyof typeof item.translations]}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
          <p className="flex items-center gap-2">
            <ArrowRightLeft className="h-4 w-4 text-purple-500" />
            This is a basic translator for common medical phrases. For complex translations, please consult a professional interpreter.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default LanguageTranslator;
