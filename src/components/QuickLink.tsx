
import {
    ArrowRight,
} from 'lucide-react';

export default function QuickLink({ label, href }: { label: string; href: string }) {
    return (
        <a
            href={href}
            className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-800 transition"
        >
            <span className="font-medium">{label}</span>
            <ArrowRight className="w-4 h-4" />
        </a>
    );
}