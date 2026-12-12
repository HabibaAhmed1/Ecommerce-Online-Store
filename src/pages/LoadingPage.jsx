export default function LoadingPage({
    variant = "inline",
    size = "md",
    className = "",
}) {
    const sizes = {
        sm: "h-6 w-6 border-2",
        md: "h-10 w-10 border-4",
        lg: "h-14 w-14 border-4",
    };

    const spinner = (
        <div
        className={`animate-spin rounded-full border-slate-700 border-t-blue-500 ${sizes[size] || sizes.md}`}
        />
    );

    if (variant === "fullscreen") {
        return (
        <div
            role="status"
            aria-label="Loading"
            className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs ${className}`}
        >
            {spinner}
        </div>
        );
    }

    return (
        <div
        role="status"
        aria-label="Loading"
        className={`flex w-full items-center justify-center py-12 ${className}`}
        >
        {spinner}
        </div>
    );
}