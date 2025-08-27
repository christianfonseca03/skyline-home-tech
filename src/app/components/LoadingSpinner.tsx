interface LoadingSpinnerProps {
  message?: string;
  subMessage?: string;
  size?: "sm" | "md" | "lg";
}

export default function LoadingSpinner({
  message = "Carregando...",
  subMessage,
  size = "md",
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-16 w-16",
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div
        className={`animate-spin rounded-full border-b-2 border-white ${sizeClasses[size]}`}
      ></div>
      <div className="text-center">
        <p className="text-white text-lg font-semibold">{message}</p>
        {subMessage && (
          <p className="text-white/80 text-sm mt-1">{subMessage}</p>
        )}
      </div>
    </div>
  );
}
