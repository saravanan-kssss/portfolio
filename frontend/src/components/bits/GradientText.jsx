export default function GradientText({
  children,
  className = '',
  from = '#00d4aa',
  via = '#7b61ff',
  to = '#00d4aa',
  animate = true,
}) {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${from}, ${via}, ${to})`,
        backgroundSize: animate ? '200% 200%' : '100% 100%',
        animation: animate ? 'gradientShift 4s ease infinite' : 'none',
      }}
    >
      {children}
      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </span>
  );
}
