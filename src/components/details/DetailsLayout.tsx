
import { ReactNode } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DetailsLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
  icon: ReactNode;
  breadcrumbPath: string;
  breadcrumbTitle: string;
  colorClass: string;
  backUrl: string;
  backText: string;
}

const DetailsLayout = ({
  children,
  title,
  subtitle,
  icon,
  breadcrumbPath,
  breadcrumbTitle,
  colorClass,
  backUrl,
  backText,
}: DetailsLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-24">
        {/* Header */}
        <section className="py-8 bg-gradient-to-b from-purple-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <Link to="/" className="hover:text-medico-600">Home</Link>
                <ChevronRight size={14} className="mx-2" />
                <Link to={breadcrumbPath} className="hover:text-medico-600">{breadcrumbTitle}</Link>
                <ChevronRight size={14} className="mx-2" />
                <span className="text-gray-900 font-medium">{title}</span>
              </div>
              
              <div className="flex items-center mb-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass}`}>
                  {icon}
                </div>
                <div className="ml-4">
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h1>
                  <p className="text-gray-600">{subtitle}</p>
                </div>
              </div>
              
              {children}
            </div>
          </div>
        </section>
        
        {/* Back Button */}
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Link 
              to={backUrl} 
              className="inline-flex items-center text-gray-600 hover:text-medico-600 transition-colors"
            >
              <ChevronLeft size={16} className="mr-1" /> {backText}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DetailsLayout;
