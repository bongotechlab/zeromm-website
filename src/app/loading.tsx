export default function Loading() {
  return (
    <div className="shell flex min-h-[70svh] items-center pt-(--header-h)" role="status" aria-label="Loading">
      <div className="h-px w-full max-w-sm overflow-hidden bg-charcoal/10">
        <div className="anim-draw h-px w-full bg-copper" />
      </div>
    </div>
  );
}
