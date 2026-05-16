interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Card({ title, children, className = '' }: CardProps) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm p-6 ${className}`}>
      {title && <h2 className="text-base font-semibold text-gray-800 mb-4">{title}</h2>}
      {children}
    </div>
  );
}
