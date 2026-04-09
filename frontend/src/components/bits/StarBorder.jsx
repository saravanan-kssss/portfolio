export default function StarBorder({
  children,
  className = '',
  color = '#00d4aa',
  speed = 6,
}) {
  return (
    <div className={`relative inline-block ${className}`}>
      {/* Rotating border */}
      <div
        className="absolute inset-0 rounded-xl overflow-hidden"
        style={{ padding: '1px' }}
      >
        <div
          className="absolute inset-[-100%]"
          style={{
            background: `conic-gradient(from 0deg, transparent 0%, ${color} 10%, transparent 20%)`,
            animation: `starSpin ${speed}s linear infinite`,
          }}
        />
        <div className="absolute inset-[1px] rounded-xl bg-[#0c0c0c]" />
      </div>
      {/* Content */}
      <div className="relative z-10">{children}</div>
      <style>{`
        @keyframes starSpin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
