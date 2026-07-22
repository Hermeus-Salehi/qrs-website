type SectionHeaderProps = {
  index: string;
  eyebrow: string;
  title: string;
  copy?: string;
  inverse?: boolean;
};

export function SectionHeader({
  index,
  eyebrow,
  title,
  copy,
  inverse = false,
}: SectionHeaderProps) {
  return (
    <div className={`section-header${inverse ? " section-header--inverse" : ""}`}>
      <div className="section-header__meta">
        <span>{index}</span>
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </div>
  );
}

