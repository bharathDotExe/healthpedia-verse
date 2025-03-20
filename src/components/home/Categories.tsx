
import { Heart, Pill, Bug, Microscope } from "lucide-react"; // Added Microscope icon
import CategoryCard from "@/components/ui/CategoryCard";

const Categories = () => {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Explore Health Categories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse our comprehensive collection of medical information organized by category.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <CategoryCard
            title="Diseases"
            description="Learn about symptoms, causes, and preventive measures for various diseases."
            icon={<Heart size={28} />}
            link="/diseases"
            iconClassName="bg-red-50 text-red-500"
          />
          
          <CategoryCard
            title="Medications"
            description="Discover information about drugs, usage instructions, and precautions."
            icon={<Pill size={28} />}
            link="/medications"
            iconClassName="bg-green-50 text-green-500"
          />
          
          {/* Changed from Activity to Bug icon */}
          <CategoryCard
            title="Viruses"
            description="Understand viruses, their transmission, and how to protect yourself."
            icon={<Bug size={28} />}
            link="/viruses"
            iconClassName="bg-purple-50 text-purple-500"
          />
          
          {/* New category for Infectious Diseases */}
          <CategoryCard
            title="Infectious Diseases"
            description="Comprehensive information about bacterial, viral, and fungal infectious diseases."
            icon={<Microscope size={28} />}
            link="/infectious-diseases"
            iconClassName="bg-blue-50 text-blue-500"
          />
        </div>
      </div>
    </section>
  );
};

export default Categories;
