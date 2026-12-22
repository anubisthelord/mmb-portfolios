
const balls = Array.from({ length: 65 }, (_, i) => ({
  size: [35, 55, 75, 45, 95, 60, 120, 40, 85, 50, 105, 65][i % 12],
  left: `${(i * 37) % 100}%`,
  color: i % 3,
}));

const ballColors = [
  // Cool grey
  "radial-gradient(circle at 30% 22%, #ffffff 0%, #d1d5db 35%, #9ca3af 70%, #6b7280 100%)",

  // Slate
  "radial-gradient(circle at 30% 22%, #f8fafc 0%, #cbd5e1 35%, #94a3b8 70%, #64748b 100%)",

  // Pearl white
  "radial-gradient(circle at 30% 22%, #ffffff 0%, #ffffff 35%, #f1f5f9 70%, #dbe3ec 100%)",
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-white pt-12">
      <h2 className="relative z-10 whitespace-nowrap px-6 text-center text-[12rem] font-semibold leading-none tracking-[-0.075em] text-[#DCE1E9]">
        CELLAR MAISON
      </h2>

      <div className="relative h-[100px] w-full overflow-hidden">
        {balls.map((ball, index) => (
          <div
            key={index}
            className="absolute rounded-full"
            style={{
              width: ball.size,
              height: ball.size,
              left: ball.left,
              bottom: 0,
              background: ballColors[ball.color],
              boxShadow: `
                inset -8px -10px 16px rgba(30, 41, 59, 0.16),
                inset 5px 5px 12px rgba(255, 255, 255, 0.95),
                0 5px 12px rgba(15, 23, 42, 0.12)
              `,
            }}
          >
            <div className="absolute left-[22%] top-[13%] h-[18%] w-[35%] rounded-full bg-white/80 blur-[3px]" />
          </div>
        ))}
      </div>
    </footer>
  );
}
