export default function SocialIcon({ Icon, label, href = "#" }: { Icon: React.ComponentType<{ size: number }>; label: string; href?: string; }) {
    return (
        <a 
            href={href}
            aria-label={label}
            className="w-10 h-10 rounded-xl bg-slate-700 hover:bg-gradient-to-br hover:from-indigo-600 hover:to-purple-600 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
        >
            <Icon size={18} />
        </a>
    );
}