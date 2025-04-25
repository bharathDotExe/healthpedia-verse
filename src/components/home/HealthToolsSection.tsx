
import { Calculator, Brain, Flame, Heart, Bandage, Stethoscope, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const healthTools = [
  {
    id: "bmi",
    title: "BMI Calculator",
    description: "Calculate your Body Mass Index to determine if your weight is healthy for your height.",
    icon: <Calculator size={28} />,
    color: "bg-blue-50",
    textColor: "text-blue-700",
    iconBg: "bg-blue-100",
    borderHover: "hover:border-blue-200",
    link: "/health-tools?tab=bmi"
  },
  {
    id: "calories",
    title: "Calorie Calculator",
    description: "Estimate your daily calorie requirements based on your age, gender, and activity level.",
    icon: <Flame size={28} />,
    color: "bg-orange-50",
    textColor: "text-orange-700",
    iconBg: "bg-orange-100",
    borderHover: "hover:border-orange-200",
    link: "/health-tools?tab=calories"
  },
  {
    id: "period",
    title: "Period Tracker",
    description: "Track your menstrual cycle, predict upcoming periods, and monitor your fertility window.",
    icon: <Heart size={28} />,
    color: "bg-pink-50",
    textColor: "text-pink-700",
    iconBg: "bg-pink-100",
    borderHover: "hover:border-pink-200",
    link: "/health-tools?tab=period"
  },
  {
    id: "mental",
    title: "Mental Health Screener",
    description: "Take a confidential mental health assessment and get personalized recommendations.",
    icon: <Brain size={28} />,
    color: "bg-purple-50",
    textColor: "text-purple-700",
    iconBg: "bg-purple-100",
    borderHover: "hover:border-purple-200",
    link: "/health-tools?tab=mental"
  },
  {
    id: "firstaid",
    title: "First Aid Helper",
    description: "Get instant access to step-by-step first aid instructions for common emergencies.",
    icon: <Bandage size={28} />,
    color: "bg-red-50",
    textColor: "text-red-700",
    iconBg: "bg-red-100",
    borderHover: "hover:border-red-200",
    link: "/health-tools?tab=firstaid"
  },
  {
    id: "symptom",
    title: "Symptom Checker",
    description: "Check your symptoms to get a preliminary understanding of possible conditions.",
    icon: <Stethoscope size={28} />,
    color: "bg-green-50",
    textColor: "text-green-700",
    iconBg: "bg-green-100",
    borderHover: "hover:border-green-200",
    link: "/symptom-checker"
  },
  {
    id: "reports",
    title: "Medical Report Reader",
    description: "Upload medical reports for AI-powered analysis and simple explanation of your results.",
    icon: <FileText size={28} />,
    color: "bg-indigo-50",
    textColor: "text-indigo-700",
    iconBg: "bg-indigo-100",
    borderHover: "hover:border-indigo-200",
    link: "/report-reader"
  }
];

const HealthToolsSection = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{t("interactiveTools")}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {t("toolsDescription")}
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {healthTools.map((tool) => (
            <motion.div
              key={tool.id}
              className={`${tool.color} ${tool.textColor} rounded-xl overflow-hidden shadow-md h-full transition-all duration-300 perspective-1000`}
              whileHover={{ 
                scale: 1.03,
                rotateX: 5,
                rotateY: 5,
                transition: { duration: 0.2 }
              }}
            >
              <div className="p-6 flex flex-col h-full">
                <div className={`${tool.iconBg} w-14 h-14 rounded-full flex items-center justify-center mb-4`}>
                  {tool.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{t(tool.id + "Title")}</h3>
                <p className="text-sm mb-5 flex-grow opacity-90">{t(tool.id + "Description")}</p>
                <Button 
                  variant="secondary" 
                  className={`justify-center w-full ${tool.color} border border-current`}
                  onClick={() => navigate(tool.link)}
                >
                  {t("open")}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button
            onClick={() => navigate("/health-tools")}
            className="bg-medico-600 hover:bg-medico-700"
          >
            {t("exploreAllTools")}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HealthToolsSection;
