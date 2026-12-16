import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, ChevronRight, Layers3 } from "lucide-react";
import { useEffect, useRef } from "react";
import { resourceItems } from "@/components/resource-data";

export function ResourceMenu() {
  const menu = useRef<HTMLDetailsElement>(null);
  const pathname = useRouterState({ select: state => state.location.pathname });
  const active = resourceItems.some(item => item.path === pathname);

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details ref={menu} className={`resource-menu ${active ? "is-active" : ""}`}>
      <summary className="nav-link">
        <Layers3 size={20} strokeWidth={1.8} aria-hidden />
        <span>Recursos</span>
        <ChevronDown className="resource-chevron" size={16} aria-hidden />
      </summary>
      <div className="resource-menu-panel">
        <div className="resource-menu-heading">
          <span className="resource-menu-heading-icon"><Layers3 size={19} aria-hidden /></span>
          <span><strong>Centro de recursos</strong><small>Herramientas de la comunidad</small></span>
        </div>
        <div className="resource-menu-list">
          {resourceItems.map(({ id, path, label, icon: Icon, menuDescription }) => (
            <Link key={path} to={path} className={`resource-menu-link resource-link-${id}`}
              activeOptions={{ exact: true }}
              onClick={() => { if (menu.current) menu.current.open = false; }}>
              <span className="resource-menu-icon"><Icon size={23} strokeWidth={1.7} aria-hidden /></span>
              <span className="resource-menu-label"><strong>{label}</strong><small>{menuDescription}</small></span>
              <ChevronRight className="resource-menu-arrow" size={17} aria-hidden />
            </Link>
          ))}
        </div>
      </div>
    </details>
  );
}
