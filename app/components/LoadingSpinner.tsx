interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({
  message = "Memuat data...",
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      className="flex items-center justify-center gap-3 py-8"
    >
      <div
        aria-hidden="true"
        className="h-6 w-6 animate-spin rounded-full border-4 border-slate-200 border-t-emerald-600"
      />

      <span className="text-sm font-medium text-slate-500">
        {message}
      </span>
    </div>
  );
}