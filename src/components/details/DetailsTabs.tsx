
import { cn } from "@/lib/utils";

interface DetailsTabsProps {
  tabs: Array<{
    id: string;
    label: string;
  }>;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  colorClass: string;
}

const DetailsTabs = ({ tabs, activeTab, setActiveTab, colorClass }: DetailsTabsProps) => {
  return (
    <div className="flex overflow-x-auto pb-2 mb-6 gap-2 animate-fade-in">
      {tabs.map((tab) => (
        <button 
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 transform",
            activeTab === tab.id 
              ? `${colorClass} scale-105 shadow-md` 
              : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-102"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default DetailsTabs;
