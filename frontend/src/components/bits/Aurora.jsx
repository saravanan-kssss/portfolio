export default function Aurora({ className = '' }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <div className="aurora-blob aurora-blob-1" />
      <div className="aurora-blob aurora-blob-2" />
      <div className="aurora-blob aurora-blob-3" />
      <style>{`
        .aurora-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.15;
          will-change: transform;
        }
        .aurora-blob-1 {
          width: 600px;
          height: 600px;
          background: #00d4aa;
          top: -200px;
          left: -100px;
          animation: auroraFloat1 12s ease-in-out infinite;
        }
        .aurora-blob-2 {
          width: 500px;
          height: 500px;
          background: #7b61ff;
          top: 100px;
          right: -150px;
          animation: auroraFloat2 15s ease-in-out infinite;
        }
        .aurora-blob-3 {
          width: 400px;
          height: 400px;
          background: #00d4aa;
          bottom: -100px;
          left: 30%;
          animation: auroraFloat3 18s ease-in-out infinite;
        }
        @keyframes auroraFloat1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(80px, 40px) scale(1.1); }
          66% { transform: translate(-40px, 80px) scale(0.95); }
        }
        @keyframes auroraFloat2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-60px, 60px) scale(1.05); }
          66% { transform: translate(40px, -30px) scale(0.9); }
        }
        @keyframes auroraFloat3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(50px, -40px) scale(1.08); }
          66% { transform: translate(-70px, 20px) scale(0.92); }
        }
      `}</style>
    </div>
  );
}
