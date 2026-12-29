import Link from "next/link";
import styles from "./page.module.css";

const summary = [
  { value: "08", label: "발주 진행 중", icon: "cart", tone: "orange", href: "/orders" },
  { value: "12", label: "입고 완료", icon: "check", tone: "green", href: "/receiving" },
  { value: "03", label: "재고 확인 필요", icon: "boxes", tone: "orange", href: "/inventory" },
  { value: "02", label: "미입고", icon: "truck", tone: "orange", href: "/receiving" },
];

const urgentItems = [
  { name: "숙주", quantity: "현재 2봉", status: "발주 필요", tone: "warning", image: "🥬" },
  { name: "청경채", quantity: "현재 1박스", status: "긴급", tone: "danger", image: "🥬" },
  { name: "건두부", quantity: "현재 3봉", status: "발주 필요", tone: "warning", image: "🟨" },
];

function Icon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "bell":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></svg>;
    case "cart":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>;
    case "check":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><circle cx="12" cy="12" r="9" /><path d="m7.5 12.5 3 3 6-7" /></svg>;
    case "boxes":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="m3 7 6-3 6 3-6 3-6-3Z" /><path d="M3 7v7l6 3v-7M15 7v7l-6 3" /><path d="m12 16 4-2 5 2.5-5 2.5-4-2" /><path d="M12 16v4l4 2 5-2.5v-3" /></svg>;
    case "truck":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="M3 5h11v12H3zM14 9h4l3 3v5h-7z" /><circle cx="7.5" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>;
    case "home":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></svg>;
    case "box":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="m12 3 9 5v8l-9 5-9-5V8z" /><path d="m3.5 8.2 8.5 4.7 8.5-4.7M12 13v8M7.5 5.5l9 5" /></svg>;
    case "more":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></svg>;
    case "clipboard":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 14h7" /></svg>;
    case "chevron":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}><path d="m9 18 6-6-6-6" /></svg>;
    default:
      return null;
  }
}

export default function Home() {
  return (
    <main className={styles.app}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="호랑마라 홈">
          <span className={styles.brandMark}>🐯</span>
          <span>호랑마라 <i>· KITCHEN</i></span>
        </Link>
        <button className={styles.notification} type="button" aria-label="알림">
          <Icon name="bell" /><span />
        </button>
      </header>

      <section className={styles.greeting}>
        <h1>안녕하세요!</h1>
        <p>오늘의 발주 현황을 확인하세요.</p>
      </section>

      <Link href="/orders" className={styles.urgentBanner}>
        <div className={styles.bannerTop}>
          <h2>오늘 긴급 발주</h2>
          <span className={styles.actionTag}>ACTION</span>
        </div>
        <div className={styles.bannerCount}><strong>05</strong><span>개 품목 확인 필요</span></div>
        <span className={styles.bannerLink}>발주 목록 확인 <b>→</b></span>
        <span className={styles.packageArt} aria-hidden="true">📦</span>
      </Link>

      <section className={styles.summaryGrid} aria-label="운영 요약">
        {summary.map((item) => (
          <Link href={item.href} className={styles.summaryCard} key={item.label}>
            <div><strong>{item.value}</strong><span>{item.label}</span></div>
            <span className={styles.summaryIcon + " " + styles[item.tone]}><Icon name={item.icon} /></span>
          </Link>
        ))}
      </section>

      <section className={styles.urgentSection}>
        <div className={styles.sectionHeading}>
          <h2>긴급 확인 품목</h2>
          <Link href="/inventory">전체 보기 <Icon name="chevron" /></Link>
        </div>
        <div className={styles.urgentList}>
          {urgentItems.map((item) => (
            <Link href="/inventory" className={styles.urgentRow} key={item.name}>
              <span className={styles.productThumb}>{item.image}</span>
              <span className={styles.productInfo}><strong>{item.name}</strong><small>{item.quantity}</small></span>
              <span className={styles.status + " " + styles[item.tone]}>{item.status}</span>
              <span className={styles.rowChevron}><Icon name="chevron" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.activitySection}>
        <h2>최근 활동</h2>
        <Link href="/orders" className={styles.activityCard}>
          <span className={styles.activityIcon}><Icon name="clipboard" /></span>
          <span className={styles.activityText}><small>어제 발주 · 12월 28일</small><strong>식자재 15개 품목 발주 등록</strong></span>
          <span className={styles.activityStatus}>발주 완료</span>
        </Link>
      </section>

      <nav className={styles.bottomNav} aria-label="하단 메뉴">
        <Link href="/" className={styles.navItem + " " + styles.navActive}><Icon name="home" /><span>홈</span></Link>
        <Link href="/inventory" className={styles.navItem}><Icon name="box" /><span>재고</span></Link>
        <Link href="/orders" className={styles.navItem}><Icon name="cart" /><span>발주</span></Link>
        <Link href="/receiving" className={styles.navItem}><Icon name="truck" /><span>입고</span></Link>
        <Link href="/more" className={styles.navItem}><Icon name="more" /><span>더보기</span></Link>
      </nav>
    </main>
  );
}
