
import { useState } from "react";
import { Virus } from "@/lib/data";
import { Bug, Activity } from "lucide-react";
import DetailsTabs from "../DetailsTabs";
import DetailsLayout from "../DetailsLayout";
import VirusOverview from "./VirusOverview";
import VirusSymptoms from "./VirusSymptoms";
import VirusTransmission from "./VirusTransmission";
import VirusPrevention from "./VirusPrevention";
import VirusTreatment from "./VirusTreatment";

interface VirusDetailsProps {
  virus: Virus;
}

const VirusDetails = ({ virus }: VirusDetailsProps) => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "symptoms", label: "Symptoms" },
    { id: "transmission", label: "Transmission" },
    { id: "prevention", label: "Prevention" },
    { id: "treatment", label: "Treatment" },
  ];

  return (
    <DetailsLayout
      title={virus.name}
      subtitle="Virus Information"
      icon={<Bug size={24} />}
      breadcrumbPath="/viruses"
      breadcrumbTitle="Viruses"
      colorClass="text-purple-500 bg-purple-50"
      backUrl="/viruses"
      backText="Back to all viruses"
    >
      <DetailsTabs
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        colorClass="bg-purple-500 text-white"
      />

      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8">
            {activeTab === "overview" && <VirusOverview virus={virus} />}
            {activeTab === "symptoms" && <VirusSymptoms virus={virus} />}
            {activeTab === "transmission" && <VirusTransmission virus={virus} />}
            {activeTab === "prevention" && <VirusPrevention virus={virus} />}
            {activeTab === "treatment" && <VirusTreatment virus={virus} />}
          </div>
        </div>
      </section>
    </DetailsLayout>
  );
};

export default VirusDetails;
