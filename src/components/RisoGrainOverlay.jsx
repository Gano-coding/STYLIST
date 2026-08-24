export default function RisoGrainOverlay() {
  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none z-30 mix-blend-multiply opacity-[0.06]"
      aria-hidden="true"
    >
      <filter id="riso-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result="noise" />
        <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.5 0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#riso-noise)" />
    </svg>
  );
}
