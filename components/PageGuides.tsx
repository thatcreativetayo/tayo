export default function PageGuides() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-full max-w-220 -translate-x-1/2 lg:block"
    >
      <div className="absolute inset-y-0 left-0 border text-black/10 border-long-dashed" />
      <div className="absolute inset-y-0 right-0 border text-black/10 border-long-dashed" />
    </div>
  );
}
