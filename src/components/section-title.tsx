export function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="section-title">
      <p><span aria-hidden />{kicker}</p>
      <h2>{title}</h2>
    </div>
  );
}
