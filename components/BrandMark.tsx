/* eslint-disable @next/next/no-img-element */

type BrandMarkProps = {
  compact?: boolean;
  priority?: boolean;
};

export function BrandMark({ compact = false, priority = false }: BrandMarkProps) {
  if (compact) {
    return (
      <img
        className="brand-mark brand-mark--compact"
        src="/qrs-crest.png"
        alt="QRS crest"
        width={192}
        height={256}
        fetchPriority={priority ? "high" : undefined}
      />
    );
  }

  return (
    <img
      className="brand-mark brand-mark--horizontal"
      src="/qrs-logo-horizontal.png"
      alt="Quantitative Research Society"
      width={500}
      height={183}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
