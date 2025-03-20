
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
  className?: string;
  iconClassName?: string;
}

const CategoryCard = ({
  title,
  description,
  icon,
  link,
  className,
  iconClassName
}: CategoryCardProps) => {
  return (
    <Link 
      to={link}
      className={cn(
        "block group glass-effect rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
        className
      )}
    >
      <div className={cn(
        "w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110",
        iconClassName || "bg-medico-100 text-medico-600"
      )}>
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-medico-700 transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 mb-4">
        {description}
      </p>
      <div className="flex items-center text-medico-600 font-medium text-sm transition-transform group-hover:translate-x-1">
        Explore <ArrowRight size={16} className="ml-1" />
      </div>
    </Link>
  );
};

export default CategoryCard;
