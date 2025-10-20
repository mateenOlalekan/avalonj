import { type ComponentType } from "react";

interface BenefitCardProps {
  icon: ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

export default function BenefitCard({ icon: Icon, title, description }: BenefitCardProps) {
  return (
    <div className="group flex items-center gap-4 text-center lg:text-left justify-center lg:justify-start p-3 rounded-xl transition-all duration-300 hover:bg-white hover:shadow-md">
      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
        <Icon className="text-white" width={22} height={22} />
      </div>
      <div>
        <h4 className="font-semibold text-slate-800 text-sm mb-0.5">{title}</h4>
        <p className="text-slate-600 text-xs leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
