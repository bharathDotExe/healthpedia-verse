
import { useState } from "react";
import { Disease } from "@/lib/data";
import { Heart, Thermometer, ShieldAlert, AlertCircle, CheckCircle, Info } from "lucide-react";
import DetailsTabs from "../DetailsTabs";
import DetailsLayout from "../DetailsLayout";
import DiseaseOverview from "./DiseaseOverview";
import DiseaseSymptoms from "./DiseaseSymptoms";
import DiseaseCauses from "./DiseaseCauses";
import DiseasePrecautions from "./DiseasePrecautions";
import DiseaseTreatment from "./DiseaseTreatment";

interface DiseaseDetailsProps {
  disease: Disease;
}

const DiseaseDetails = ({ disease }: DiseaseDetailsProps) => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "symptoms", label: "Symptoms" },
    { id: "causes", label: "Causes" },
    { id: "precautions", label: "Prevention" },
    { id: "treatment", label: "Treatment" },
  ];

  return (
    <DetailsLayout
      title={disease.name}
      subtitle="Disease Information"
      icon={<Heart size={24} />}
      breadcrumbPath="/diseases"
      breadcrumbTitle="Diseases"
      colorClass="text-red-500 bg-red-50"
      backUrl="/diseases"
      backText="Back to all diseases"
    >
      <DetailsTabs
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        colorClass="bg-red-500 text-white"
      />

      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8">
            {activeTab === "overview" && <DiseaseOverview disease={disease} />}
            {activeTab === "symptoms" && <DiseaseSymptoms disease={disease} />}
            {activeTab === "causes" && <DiseaseCauses disease={disease} />}
            {activeTab === "precautions" && <DiseasePrecautions disease={disease} />}
            {activeTab === "treatment" && <DiseaseTreatment disease={disease} />}
          </div>
        </div>
      </section>
    </DetailsLayout>
  );
};

export default DiseaseDetails;
