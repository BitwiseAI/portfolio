export default function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Top Left Blob */}
      <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-purple-500/30 blur-3xl" />
      {/* Top Right Blob */}
      <div className="absolute -top-16 -right-24 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl" />
      {/* Center Gradient Ribbon */}
      <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-full bg-fuchsia-500/20 blur-[100px]" />
      {/* Bottom Left Blob */}
      <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
      {/* Bottom Right Blob */}
      <div className="absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl" />
      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(transparent_40%,rgba(0,0,0,0.6))]" />
    </div>
  );
}
