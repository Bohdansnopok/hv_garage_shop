export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="HV Garage Shop">
      <span className="flex size-9 skew-x-[-8deg] items-center justify-center rounded bg-primary text-sm font-black tracking-tighter text-white shadow-[0_0_24px_rgba(225,29,72,.28)]">
        HV
      </span>
      {!compact && (
        <span className="text-[15px] font-extrabold uppercase tracking-[0.12em] text-white">
          Garage <span className="text-primary">Shop</span>
        </span>
      )}
    </span>
  );
}
