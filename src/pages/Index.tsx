
import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import { Activity, Heart, Pill, Stethoscope } from "lucide-react";
import InfoCard from "@/components/ui/InfoCard";

const Index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        
        <Categories />
        
        {/* Featured Section */}
        <section className="py-16 bg-gradient-to-b from-white to-blue-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Featured Health Topics</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Stay informed about important health issues with our expert-reviewed content.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <InfoCard 
                title="Understanding Diabetes"
                description="Learn about the different types of diabetes, risk factors, and management strategies for this common metabolic disorder."
                icon={<Activity size={24} />}
                link="/details/disease/diabetes"
              />
              
              <InfoCard 
                title="Heart Health Basics"
                description="Discover essential information about maintaining a healthy heart, recognizing warning signs, and preventive measures."
                icon={<Heart size={24} />}
                link="/details/disease/hypertension"
              />
              
              <InfoCard 
                title="Common Medications Guide"
                description="Get familiar with frequently prescribed medications, their purposes, and important safety information."
                icon={<Pill size={24} />}
                link="/medications"
              />
              
              <InfoCard 
                title="Seasonal Virus Protection"
                description="Stay protected against seasonal viruses with up-to-date information on prevention, symptoms, and treatments."
                icon={<Stethoscope size={24} />}
                link="/viruses"
              />
            </div>
          </div>
        </section>
        
        {/* Call to Action Section */}
        <section className="py-20 bg-medico-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Your Health Knowledge Journey Starts Here</h2>
            <p className="text-medico-100 max-w-2xl mx-auto mb-8">
              Explore our comprehensive resources to make informed decisions about your health and well-being.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a 
                href="/diseases" 
                className="px-6 py-3 bg-white text-medico-700 font-medium rounded-full hover:bg-medico-50 transition-colors duration-300"
              >
                Explore Diseases
              </a>
              <a 
                href="/medications" 
                className="px-6 py-3 bg-transparent border border-white text-white font-medium rounded-full hover:bg-white/10 transition-colors duration-300"
              >
                Browse Medications
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
