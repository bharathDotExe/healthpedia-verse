
import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SymptomChecker from "@/components/symptom-checker/SymptomChecker";

const SymptomCheckerPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <section className="py-16 px-4 bg-gradient-to-b from-white to-blue-50">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-medico-800 mb-4">Symptom Checker</h1>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Use our symptom checker tool to get insights about possible conditions based on your symptoms. 
                Remember, this is for informational purposes only and does not replace medical advice.
              </p>
            </div>
            
            <SymptomChecker />
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default SymptomCheckerPage;
