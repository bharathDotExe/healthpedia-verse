
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { diseases, medications, viruses, Disease, Medication, Virus } from "@/lib/data";
import { AlertCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DiseaseDetails from "@/components/details/disease/DiseaseDetails";
import MedicationDetails from "@/components/details/medication/MedicationDetails";
import VirusDetails from "@/components/details/virus/VirusDetails";
import { useLanguage } from "@/contexts/LanguageContext";

type ItemType = "disease" | "medication" | "virus";

const Details = () => {
  const { type, id } = useParams<{ type: ItemType; id: string }>();
  const navigate = useNavigate();
  const [item, setItem] = useState<Disease | Medication | Virus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setError(null);

    if (!type || !id) {
      setError(t("invalidUrlParams"));
      setLoading(false);
      return;
    }

    let foundItem = null;

    switch (type) {
      case "disease":
        foundItem = diseases.find(d => d.id === id);
        break;
      case "medication":
        foundItem = medications.find(m => m.id === id);
        break;
      case "virus":
        foundItem = viruses.find(v => v.id === id);
        break;
      default:
        setError(`${t("invalidType")}: ${type}`);
    }

    if (!foundItem) {
      setError(`${type} ${t("notFound")}: ${id}`);
    } else {
      setItem(foundItem);
    }

    setLoading(false);
  }, [type, id, t]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-32 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-medico-100 mx-auto flex items-center justify-center mb-4 animate-pulse-soft">
              <span className="text-medico-500 text-xl">...</span>
            </div>
            <p className="text-gray-600">{t("loadingInfo")}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-32 flex items-center justify-center">
          <div className="text-center max-w-md px-4">
            <div className="w-16 h-16 rounded-full bg-red-100 mx-auto flex items-center justify-center mb-4">
              <AlertCircle size={24} className="text-red-500" />
            </div>
            <h2 className="text-2xl font-bold mb-2">{t("infoNotFound")}</h2>
            <p className="text-gray-600 mb-6">{error || t("requestedInfoNotFound")}</p>
            <button 
              onClick={() => navigate("/")}
              className="px-6 py-2 bg-medico-500 text-white rounded-full hover:bg-medico-600 transition-colors"
            >
              {t("goBack")}
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Render based on item type
  if (type === "disease") {
    return <DiseaseDetails disease={item as Disease} />;
  } else if (type === "medication") {
    return <MedicationDetails medication={item as Medication} />;
  } else if (type === "virus") {
    return <VirusDetails virus={item as Virus} />;
  }

  return null;
};

export default Details;
