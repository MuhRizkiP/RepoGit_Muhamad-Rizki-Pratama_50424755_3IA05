interface ToastProps {
  message: string;
  type: "success" | "error" | "info";
  onClose: () => void;
}

export function Toast({
  message,
  type,
  onClose,
}: ToastProps) {
    const styles = {
        success: "bg-emerald-50 border-emerald-200 text-emerald-800",
        error: "bg-red-50 border-red-200 text-red-800",
        info: "bg-blue-50 border-blue-200 text-blue-800",
    };

    const icons = {
        success: "✓",
        error: "!",
        info: "i",
        };
    
        return (
            <div
                role={type === "error" ? "alert" : "status"}
                className={`
                toast-enter
                fixed top-5 right-5 z-50
                flex items-center gap-3
                w-[calc(100%-2.5rem)] max-w-sm
                rounded-xl border px-4 py-4 shadow-lg
                ${styles[type]}
                `}
            >
                <div
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-lg font-bold"
                >
                {icons[type]}
                </div>

                <p className="flex-1 text-sm font-medium">
                {message}
                </p>

                <button
                type="button"
                onClick={onClose}
                aria-label="Tutup notifikasi"
                className="cursor-pointer text-xl opacity-60 hover:opacity-100"
                >
                ×
                </button>
            </div>
        );
        }
