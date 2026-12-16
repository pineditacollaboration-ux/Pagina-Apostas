import { HolidaySprig } from "@/components/holiday-decor";

export function Footer() {
  return (
    <footer className="site-footer">
      <HolidaySprig id="footer-sprig" className="footer-sprig" />
      <div className="site-container flex flex-col gap-3 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>© SavageX Apostas · Comunidad competitiva de Free Fire</span>
        <span className="text-right">Desarrollado Por Pineda</span>
      </div>
    </footer>
  );
}
