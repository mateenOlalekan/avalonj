import { ChevronRight } from "lucide-react";

export default function QuickLinkSection({ title, links }: { title: string; links: string[] }) {
    return (
        <div className="space-y-4">
            <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider border-b border-slate-200 pb-2">
                {title}
            </h4>
            <ul className="space-y-2.5">
                {links.map((link) => (
                    <li key={link}>
                        <a 
                            href="#" 
                            className="text-slate-600 hover:text-indigo-600 text-sm transition-all duration-200 flex items-center gap-2 group py-1"
                        >
                            <ChevronRight 
                                size={12} 
                                className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all duration-200" 
                            />
                            <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                                {link}
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}