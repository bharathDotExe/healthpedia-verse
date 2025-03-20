
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold text-medico-700 flex items-center">
              <div className="w-8 h-8 rounded-lg bg-medico-500 text-white flex items-center justify-center mr-2">
                <span className="font-bold">M</span>
              </div>
              <span>Medico</span>
            </Link>
            <p className="mt-4 text-gray-600 text-sm">
              Reliable medical information at your fingertips. Learn about diseases, medications, and viruses in a clear, accessible way.
            </p>
          </div>
          
          <div className="col-span-1">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><Link to="/diseases" className="text-gray-600 hover:text-medico-600 text-sm transition-colors">Diseases</Link></li>
              <li><Link to="/medications" className="text-gray-600 hover:text-medico-600 text-sm transition-colors">Medications</Link></li>
              <li><Link to="/viruses" className="text-gray-600 hover:text-medico-600 text-sm transition-colors">Viruses</Link></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-medico-600 text-sm transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-600 hover:text-medico-600 text-sm transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-600 hover:text-medico-600 text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-medico-600 text-sm transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          
          <div className="col-span-1">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Stay Updated</h3>
            <p className="text-gray-600 text-sm mb-4">Subscribe to our newsletter for the latest medical information.</p>
            <div className="flex mt-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex-1 py-2 px-3 border border-gray-200 rounded-l-md focus:outline-none focus:ring-1 focus:ring-medico-300 text-sm"
              />
              <button className="bg-medico-500 hover:bg-medico-600 text-white py-2 px-4 rounded-r-md transition-colors text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-100 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} Medico. All rights reserved.
          </p>
          <div className="flex items-center mt-4 md:mt-0">
            <p className="text-gray-500 text-sm flex items-center">
              Made with <Heart size={14} className="mx-1 text-red-500" /> for better health information
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
