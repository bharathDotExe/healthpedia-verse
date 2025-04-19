
import { Activity, Heart, Pill, Stethoscope } from "lucide-react";
import InfoCard from "@/components/ui/InfoCard";
import { useLanguage } from "@/contexts/LanguageContext";

const FeaturedSection = () => {
  const { t } = useLanguage();
  
  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{t("featuredTopics")}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t("featuredTopicsDesc")}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <InfoCard 
            title={t("diabetesTitle")}
            description={t("diabetesDesc")}
            icon={<Activity size={24} />}
            link="/details/disease/diabetes"
          />
          
          <InfoCard 
            title={t("heartTitle")}
            description={t("heartDesc")}
            icon={<Heart size={24} />}
            link="/details/disease/hypertension"
          />
          
          <InfoCard 
            title={t("medicationsTitle")}
            description={t("medicationsDesc")}
            icon={<Pill size={24} />}
            link="/medications"
          />
          
          <InfoCard 
            title={t("virusTitle")}
            description={t("virusDesc")}
            icon={<Stethoscope size={24} />}
            link="/viruses"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
