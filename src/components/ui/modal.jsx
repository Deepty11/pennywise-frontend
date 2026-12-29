import { useEffect } from "react";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";

export default function Modal({ isOpen, onClose, title, subtitle, children }) {
    useEffect(() => {
        if (!isOpen) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose?.();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
            onClick={onClose}
            role="presentation"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                onClick={(e) => e.stopPropagation()}
                className="animate-modal-in w-full max-w-md rounded-[var(--radius-card)] border border-line bg-surface shadow-[var(--shadow-modal)] overflow-hidden"
            >
                <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
                    <div>
                        <h2
                            id="modal-title"
                            className="font-display text-xl font-semibold tracking-tight text-ink"
                        >
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="mt-0.5 text-xs text-ink-muted">{subtitle}</p>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink cursor-pointer"
                    >
                        <CloseOutlinedIcon fontSize="small" />
                    </button>
                </div>

                <div className="p-6">{children}</div>
            </div>
        </div>
    );
}
