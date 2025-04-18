
import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

const Navbar = () => {
  const { t } = useLanguage();

  return (
    <nav className="fixed w-full z-50 bg-white border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold text-medico-600">
            Medico
          </Link>
          
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/" className="text-gray-600 hover:text-medico-600">
              {t("home")}
            </Link>
            <Link to="/diseases" className="text-gray-600 hover:text-medico-600">
              {t("diseases")}
            </Link>
            <Link to="/medications" className="text-gray-600 hover:text-medico-600">
              {t("medications")}
            </Link>
            <Link to="/health-tools" className="text-gray-600 hover:text-medico-600">
              {t("healthTools")}
            </Link>
            <Link to="/chat-assistant" className="text-gray-600 hover:text-medico-600">
              {t("chat")}
            </Link>
            <Link to="/health-news" className="text-gray-600 hover:text-medico-600">
              {t("news")}
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
