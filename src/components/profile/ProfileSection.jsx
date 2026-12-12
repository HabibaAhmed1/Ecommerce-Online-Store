
export default function ProfileSection({
  title,
  icon,
  children,
  className = "",
}) {
  return (
    <section
      className={`mb-6 rounded-xl border border-[var(--border-app)] bg-[var(--bg-surface)] p-6 transition-colors duration-200 ${className}`}
    >
      <h2 className="mb-5 flex items-center gap-3 text-lg font-semibold text-[var(--heading-color)]">
        <span className="text-indigo-500">{icon}</span>
        {title}
      </h2>

      {children}
    </section>
  );
}
