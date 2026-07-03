import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface HudPanelProps {
    title: string;
    subtitle?: string;
    status?: string;
    icon?: LucideIcon;
    className?: string;
    children: ReactNode;
}

export function HudPanel({
    title,
    subtitle,
    status,
    icon: Icon,
    className = "",
    children,
}: HudPanelProps) {
    return (
        <section
            className={`rounded-2xl border border-amber-300/25 bg-slate-950/70 p-5 shadow-lg shadow-cyan-950/20 backdrop-blur ${className}`}
        >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-amber-300/20 pb-3">
                <div className="flex items-start gap-3">
                    {Icon ? <Icon className="mt-1 h-5 w-5 text-cyan-200" /> : null}

                    <div>
                        <h2 className="text-xl font-semibold tracking-wide text-amber-100">
                            {title}
                        </h2>

                        {subtitle ? (
                            <p className="mt-1 text-sm text-cyan-100/70">{subtitle}</p>
                        ) : null}
                    </div>
                </div>

                {status ? (
                    <span className="rounded-full border border-cyan-200/30 px-3 py-1 text-xs uppercase tracking-widest text-cyan-100/80">
                        {status}
                    </span>
                ) : null}
            </div>

            {children}
        </section>
    );
}