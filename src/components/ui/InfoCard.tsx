
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface InfoCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  link?: string;
  className?: string;
}

const InfoCard = ({ 
  title, 
  description, 
  icon, 
  link,
  className 
}: InfoCardProps) => {
  const cardContent = (
    <div className={cn(
      "group glass-effect rounded-2xl p-6 card-hover",
      className
    )}>
      {icon && (
        <div className="mb-4 text-medico-600">{icon}</div>
      )}
      <h3 className="text-lg font-semibold mb-2 text-gray-900 group-hover:text-medico-700 transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 mb-4 line-clamp-3">
        {description}
      </p>
      {link && (
        <div className="flex items-center text-medico-600 font-medium text-sm transition-transform group-hover:translate-x-1">
          Read more <ArrowRight size={16} className="ml-1" />
        </div>
      )}
    </div>
  );

  if (link) {
    return (
      <Link to={link} className="block no-underline">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
};

export default InfoCard;
