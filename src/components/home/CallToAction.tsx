
import { useLanguage } from "@/contexts/LanguageContext";

const CallToAction = () => {
  const { t } = useLanguage();
  
  return (
    <section className="py-20 bg-medico-700 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">{t("ctaTitle")}</h2>
        <p className="text-medico-100 max-w-2xl mx-auto mb-8">
          {t("ctaDescription")}
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a 
            href="/diseases" 
            className="px-6 py-3 bg-white text-medico-700 font-medium rounded-full hover:bg-medico-50 transition-colors duration-300"
          >
            {t("exploreDiseases")}
          </a>
          <a 
            href="/medications" 
            className="px-6 py-3 bg-transparent border border-white text-white font-medium rounded-full hover:bg-white/10 transition-colors duration-300"
          >
            {t("browseMedications")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
