export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="logo" aria-label="HV Garage Shop">
      <span className="logo__mark">HV</span>
      {!compact && (
        <span className="logo__text">
          Garage <span className="logo__accent">Shop</span>
        </span>
      )}
    </span>
  );
}
