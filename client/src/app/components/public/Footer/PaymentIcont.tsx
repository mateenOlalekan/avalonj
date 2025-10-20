export default function PaymentIcon({ Icon, label }: { Icon: React.ComponentType<{ size: number; className?: string }>; label: string; }) {
    return (
        <div 
            className="w-12 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center shadow-sm hover:shadow-md hover:scale-105 transition-all duration-200"
            title={`We accept ${label}`}
        >
            <Icon size={20} className="text-slate-600" />
        </div>
    );
}