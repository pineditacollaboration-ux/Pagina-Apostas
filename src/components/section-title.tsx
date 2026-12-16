import { HolidayCrystal } from "@/components/holiday-decor";

export function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="section-title">
      <p><HolidayCrystal className="section-crystal" />{kicker}</p>
      <h2>{title}</h2>
    </div>
  );
}
