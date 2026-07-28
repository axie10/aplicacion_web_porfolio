export default function SectionKicker({ index, label }) {
  return (
    <div className="section-kicker">
      <span className="section-kicker__index">{index}</span>
      <span className="section-kicker__label">{label}</span>
    </div>
  );
}
