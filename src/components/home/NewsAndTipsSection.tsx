
import { Newspaper, Lightbulb, Activity, Heart, Pill, Salad } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const NewsAndTipsSection = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{t("newsAndTips")}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t("stayInformed")}
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Newspaper className="h-6 w-6 text-medico-600" />
              <h3 className="text-xl font-bold text-medico-800">{t("latestNews")}</h3>
            </div>
            
            <div className="space-y-4 h-[400px] overflow-y-auto pr-2">
              {/* Sample news items - these should be translated */}
              <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                  {t("research")}
                </span>
                <h3 className="text-lg font-medium mt-2">{t("sleepStudyTitle")}</h3>
                <p className="text-gray-600 text-sm mt-1">{t("sleepStudyDescription")}</p>
                <p className="text-xs text-gray-500 mt-2">{t("newsDate1")}</p>
              </div>
              
              {/* ... Additional news items ... */}
            </div>
            
            <Button 
              className="mt-6 bg-medico-600 hover:bg-medico-700"
              onClick={() => navigate("/health-news")}
            >
              {t("viewAllNews")}
            </Button>
          </div>
          
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Lightbulb className="h-6 w-6 text-yellow-500" />
              <h3 className="text-xl font-bold text-medico-800">{t("healthTips")}</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[400px] overflow-y-auto pr-2">
              {/* Health tips grid - these should be translated */}
              <div className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Salad className="h-5 w-5 text-green-500" />
                  </div>
                  <h3 className="font-medium">{t("stayHydrated")}</h3>
                </div>
                <p className="text-gray-600 text-sm">{t("stayHydratedTip")}</p>
              </div>
              
              {/* ... Additional health tips ... */}
            </div>
            
            <Button 
              className="mt-6 bg-yellow-500 hover:bg-yellow-600"
              onClick={() => navigate("/health-news?tab=tips")}
            >
              {t("viewAllTips")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsAndTipsSection;
