
import { useState } from "react";
import { Medication } from "@/lib/data";
import { Pill } from "lucide-react";
import DetailsTabs from "../DetailsTabs";
import DetailsLayout from "../DetailsLayout";
import MedicationOverview from "./MedicationOverview";
import MedicationUsage from "./MedicationUsage";
import MedicationSideEffects from "./MedicationSideEffects";
import MedicationPrecautions from "./MedicationPrecautions";

interface MedicationDetailsProps {
  medication: Medication;
}

const MedicationDetails = ({ medication }: MedicationDetailsProps) => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "usage", label: "Usage" },
    { id: "side-effects", label: "Side Effects" },
    { id: "precautions", label: "Precautions" },
  ];

  return (
    <DetailsLayout
      title={medication.name}
      subtitle="Medication Information"
      icon={<Pill size={24} />}
      breadcrumbPath="/medications"
      breadcrumbTitle="Medications"
      colorClass="text-green-500 bg-green-50"
      backUrl="/medications"
      backText="Back to all medications"
    >
      <DetailsTabs
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        colorClass="bg-green-500 text-white"
      />

      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-8">
            {activeTab === "overview" && <MedicationOverview medication={medication} />}
            {activeTab === "usage" && <MedicationUsage medication={medication} />}
            {activeTab === "side-effects" && <MedicationSideEffects medication={medication} />}
            {activeTab === "precautions" && <MedicationPrecautions medication={medication} />}
          </div>
        </div>
      </section>
    </DetailsLayout>
  );
};

export default MedicationDetails;
