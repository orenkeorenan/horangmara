import Link from "next/link";
import styles from "./page.module.css";

const stats = [
  { label: "오늘 총 매출", value: "₩2,486,000", change: "+12.8%", note: "지난주 같은 요일 대비" },
  { label: "오늘 주문", value: "186건", change: "+8.4%", note: "지난주 같은 요일 대비" },
  { label: "평균 객단가", value: "₩13,366", change: "+3.2%", note: "지난주 같은 요일 대비" },
  { label: "취소 / 환불", value: "4건", change: "-2건", note: "지난주 같은 요일 대비" },
];

const channels = [
  { name: "배달의민족", amount: "₩1,240,000", percent: 50, color: "orange" },
  { name: "쿠팡이츠", amount: "₩746,000", percent: 30, color: "red" },
  { name: "매장 식사", amount: "₩500,000", percent: 20, color: "green" },
];

const recentOrders = [
  { id: "#HM-2408", time: "18:42", channel: "배달의민족", items: "마라탕 2 · 꿔바로우 1", price: "₩32,000", status: "조리 중" },
  { id: "#HM-2407", time: "18:38", channel: "매장 식사", items: "마라샹궈 1 · 공기밥 2", price: "₩28,500", status: "완료" },
  { id: "#HM-2406", time: "18:31", channel: "쿠팡이츠", items: "마라탕 1", price: "₩16,000", status: "배달 중" },
  { id: "#HM-2405", time: "18:24", channel: "배달의민족", items: "마라탕 1 · 중국당면 추가", price: "₩15,500", status: "완료" },
];

const navGroups = [
  { heading: "운영 관리", links: [{ label: "대시보드", href: "/", icon: "⌂", active: true }, { label: "주문 관리", href: "/orders", icon: "▤" }, { label: "매출 분석", href: "/sales", icon: "▥" }] },
  { heading: "매장 관리", links: [{ label: "메뉴 관리", href: "/menu", icon: "▧" }, { label: "재고 관리", href: "/inventory", icon: "▦" }, { label: "직원 관리", href: "/staff", icon: "♙" }] },
  { heading: "설정", links: [{ label: "매장 설정", href: "/settings", icon: "⚙" }] },
];

export default function Home() {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandMark}>호</span>
          <span className={styles.brandName}>호랑마라<small>STORE MANAGEMENT</small></span>
        </Link>
        <div className={styles.storePicker}>
          <span className={styles.storeAvatar}>虎</span>
          <span className={styles.storeInfo}><strong>호랑마라 부산점</strong><small>운영 중 <i /></small></span>
          <span className={styles.chevron}>⌄</span>
        </div>
        <nav className={styles.navigation} aria-label="주 메뉴">
          {navGroups.map((group) => (
            <section className={styles.navGroup} key={group.heading}>
              <p className={styles.navHeading}>{group.heading}</p>
              {group.links.map((link) => (
                <Link className={link.active ? styles.navLinkActive : styles.navLink} href={link.href} key={link.label}>
                  <span className={styles.navIcon}>{link.icon}</span>{link.label}
                  {link.label === "주문 관리" && <span className={styles.navCount}>5</span>}
                </Link>
              ))}
            </section>
          ))}
        </nav>
        <div className={styles.sidebarBottom}>
          <div className={styles.helpCard}><span>도움이 필요하신가요?</span><p>호랑마라 운영팀에 문의하세요.</p><button type="button">고객센터 문의 ↗</button></div>
          <div className={styles.profile}><span className={styles.profileAvatar}>김</span><span><strong>김사장님</strong><small>매장 관리자</small></span><span className={styles.more}>···</span></div>
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.topbar}>
          <div><p className={styles.breadcrumb}>호랑마라 부산점 <span>/</span> 대시보드</p><h1>대시보드</h1></div>
          <div className={styles.topActions}><span className={styles.today}>● 매장 운영 중</span><button className={styles.iconButton} aria-label="알림">♧<i /></button><span className={styles.date}>2026년 12월 29일 화요일</span></div>
        </header>

        <section className={styles.welcome}>
          <div><p>화요일도 힘차게 시작해볼까요?</p><h2>안녕하세요, 김사장님 <span>👋</span></h2><small>오늘 매장 운영 현황을 한눈에 확인해보세요.</small></div>
          <div className={styles.welcomeIcon}>虎</div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}><div><h2>오늘의 매출 현황</h2><p>2026.12.29 (화) · 실시간 기준</p></div><button className={styles.outlineButton}>기간 선택　⌄</button></div>
          <div className={styles.statGrid}>
            {stats.map((stat) => <article className={styles.statCard} key={stat.label}><p>{stat.label}</p><strong>{stat.value}</strong><div><span className={styles.positive}>{stat.change}</span><small>{stat.note}</small></div></article>)}
          </div>
        </section>

        <section className={styles.contentGrid}>
          <article className={styles.panel}>
            <div className={styles.panelHeader}><div><h2>매출 추이</h2><p>최근 7일간 매출 흐름</p></div><button className={styles.selectButton}>최근 7일　⌄</button></div>
            <div className={styles.chartSummary}><strong>₩14,820,000</strong><span>+ 9.6% <small>전주 대비</small></span></div>
            <div className={styles.chart} aria-label="최근 7일 매출 그래프">
              <div className={styles.yLabels}><span>₩300만</span><span>₩200만</span><span>₩100만</span><span>₩0</span></div>
              <div className={styles.chartPlot}>
                <div className={styles.gridLine} /><div className={styles.gridLine} /><div className={styles.gridLine} /><div className={styles.gridLine} />
                <svg viewBox="0 0 600 190" preserveAspectRatio="none" role="img" aria-label="월요일부터 일요일까지 매출 추이">
                  <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#e85b32" stopOpacity=".2" /><stop offset="100%" stopColor="#e85b32" stopOpacity="0" /></linearGradient></defs>
                  <path d="M0 132 C35 125 42 90 100 100 S160 135 200 106 S260 70 300 82 S360 55 400 69 S460 91 500 49 S560 42 600 15 L600 190 L0 190Z" fill="url(#area)" />
                  <path d="M0 132 C35 125 42 90 100 100 S160 135 200 106 S260 70 300 82 S360 55 400 69 S460 91 500 49 S560 42 600 15" fill="none" stroke="#e85b32" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                  <circle cx="500" cy="49" r="5" fill="#fff" stroke="#e85b32" strokeWidth="3" vectorEffect="non-scaling-stroke" />
                </svg>
                <div className={styles.xLabels}><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span><span>일</span></div>
              </div>
            </div>
          </article>
          <article className={styles.panel}>
            <div className={styles.panelHeader}><div><h2>주문 채널별 매출</h2><p>오늘 주문 채널 구성</p></div><button className={styles.moreButton}>···</button></div>
            <div className={styles.channelTotal}><strong>₩2,486,000</strong><span>총 매출</span></div>
            <div className={styles.channelBar}>{channels.map((channel) => <span key={channel.name} className={styles[channel.color]} style={{ width: `${channel.percent}%` }} />)}</div>
            <div className={styles.channelList}>{channels.map((channel) => <div className={styles.channelRow} key={channel.name}><span><i className={styles[`dot_${channel.color}`]} />{channel.name}</span><strong>{channel.amount}</strong><small>{channel.percent}%</small></div>)}</div>
          </article>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeader}><div><h2>최근 주문</h2><p>매장에 접수된 최근 주문 내역입니다.</p></div><Link href="/orders" className={styles.textLink}>전체 주문 보기　→</Link></div>
          <div className={styles.tableWrap}><table className={styles.orderTable}><thead><tr><th>주문 번호</th><th>주문 시간</th><th>주문 채널</th><th>주문 메뉴</th><th>결제 금액</th><th>상태</th></tr></thead><tbody>{recentOrders.map((order) => <tr key={order.id}><td className={styles.orderId}>{order.id}</td><td>{order.time}</td><td>{order.channel}</td><td>{order.items}</td><td className={styles.price}>{order.price}</td><td><span className={order.status === "완료" ? styles.statusDone : order.status === "조리 중" ? styles.statusCooking : styles.statusDelivery}>{order.status}</span></td></tr>)}</tbody></table></div>
        </section>
        <footer className={styles.footer}>© 2026 HORANGMARA. 매장 운영을 더 간편하게.</footer>
      </main>
    </div>
  );
}
