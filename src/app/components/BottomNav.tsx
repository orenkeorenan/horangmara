import Link from "next/link";
import styles from "./BottomNav.module.css";

const items = [
  { href: "/", label: "홈", icon: "home" },
  { href: "/inventory", label: "재고", icon: "box" },
  { href: "/orders", label: "발주", icon: "cart" },
  { href: "/receiving", label: "입고", icon: "truck" },
  { href: "/more", label: "더보기", icon: "more" },
];

function NavIcon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "home": return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></svg>;
    case "box": return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="m12 3 9 5v8l-9 5-9-5V8z" /><path d="m3.5 8.2 8.5 4.7 8.5-4.7M12 13v8" /></svg>;
    case "cart": return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>;
    case "truck": return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M3 5h11v12H3zM14 9h4l3 3v5h-7z" /><circle cx="7.5" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>;
    default: return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></svg>;
  }
}

export default function BottomNav({ active }: { active: string }) {
  return <nav className={styles.bottomNav} aria-label="하단 메뉴">
    {items.map((item) => <Link key={item.href} href={item.href} className={styles.navItem + (active === item.label ? " " + styles.navActive : "")} aria-current={active === item.label ? "page" : undefined}>
      <NavIcon name={item.icon} /><span>{item.label}</span>
    </Link>)}
  </nav>;
}
