"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import BottomNav from "../components/BottomNav";
import styles from "./page.module.css";

type Shipment = {
  id: number;
  supplier: string;
  date: string;
  expected: string;
  status: "배송 중" | "일부 입고" | "입고 대기";
  items: { name: string; ordered: number; received: number; unit: string }[];
};

const initialShipments: Shipment[] = [
  { id: 301, supplier: "중국식품", date: "12월 29일", expected: "오늘 도착 예정", status: "배송 중", items: [
    { name: "푸주", ordered: 10, received: 0, unit: "봉" }, { name: "건두부", ordered: 3, received: 0, unit: "박스" }, { name: "양사브", ordered: 5, received: 0, unit: "박스" },
  ] },
  { id: 302, supplier: "야채", date: "12월 29일", expected: "오늘 도착 예정", status: "일부 입고", items: [
    { name: "숙주", ordered: 5, received: 3, unit: "박스" }, { name: "청경채", ordered: 3, received: 0, unit: "박스" },
  ] },
  { id: 303, supplier: "일회용품", date: "12월 28일", expected: "입고 확인 필요", status: "입고 대기", items: [
    { name: "배달용기 (중)", ordered: 2, received: 0, unit: "박스" }, { name: "종이컵", ordered: 3, received: 0, unit: "줄" },
  ] },
];

const filters = ["전체", "배송 중", "일부 입고", "입고 대기"] as const;

export default function ReceivingPage() {
  const [shipments] = useState(initialShipments);
  const [filter, setFilter] = useState<(typeof filters)[number]>("전체");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<number[]>([301, 302]);
  const visible = useMemo(() => shipments.filter((shipment) =>
    (filter === "전체" || shipment.status === filter) &&
    (shipment.supplier.toLowerCase().includes(query.trim().toLowerCase()) ||
      shipment.items.some((item) => item.name.toLowerCase().includes(query.trim().toLowerCase())))
  ), [shipments, filter, query]);
  const totalProducts = shipments.reduce((sum, shipment) => sum + shipment.items.length, 0);
  const pendingCount = shipments.filter((shipment) => shipment.status !== "입고 대기").length;
  const toggle = (id: number) => setExpanded((current) => current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);

  return <main className={styles.receivingApp}>
    <header className={styles.header}>
      <div><p>HORANG MARA · INVENTORY</p><h1>입고 관리</h1></div>
      <span className={styles.headerIcon}>📦</span>
    </header>

    <section className={styles.summary}>
      <div><span>입고 예정</span><strong>{shipments.length}<small>건</small></strong></div>
      <i />
      <div><span>확인 필요</span><strong className={styles.orange}>{pendingCount}<small>건</small></strong></div>
      <i />
      <div><span>전체 품목</span><strong>{totalProducts}<small>개</small></strong></div>
    </section>

    <section className={styles.todayBanner}>
      <span>🗓️</span><div><strong>오늘 입고 일정</strong><small>도착한 상품은 수량을 확인하고 입고 처리해 주세요.</small></div>
    </section>

    <label className={styles.search}>
      <span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="공급업체 또는 상품명 검색" />
      {query && <button type="button" onClick={() => setQuery("")} aria-label="검색어 지우기">×</button>}
    </label>

    <div className={styles.filterRow}>
      {filters.map((item) => <button type="button" key={item} onClick={() => setFilter(item)} className={filter === item ? styles.activeFilter : styles.filter}>{item}</button>)}
    </div>

    <div className={styles.listHeading}><h2>입고 목록 <span>{visible.length}</span></h2><small>최근 발주 순</small></div>

    <section className={styles.shipmentList}>
      {visible.map((shipment) => {
        const ordered = shipment.items.reduce((sum, item) => sum + item.ordered, 0);
        const received = shipment.items.reduce((sum, item) => sum + item.received, 0);
        const progress = ordered ? Math.round(received / ordered * 100) : 0;
        const open = expanded.includes(shipment.id);
        return <article className={styles.shipmentCard} key={shipment.id}>
          <button type="button" className={styles.cardHeader} onClick={() => toggle(shipment.id)} aria-expanded={open}>
            <span className={styles.supplierIcon}>{shipment.supplier === "야채" ? "🥬" : shipment.supplier === "일회용품" ? "🧺" : "🏪"}</span>
            <span className={styles.supplierInfo}><strong>{shipment.supplier}</strong><small>발주일 {shipment.date} · #{shipment.id}</small></span>
            <span className={shipment.status === "배송 중" ? styles.statusShipping : shipment.status === "일부 입고" ? styles.statusPartial : styles.statusPending}>{shipment.status}</span>
            <span className={styles.chevron}>{open ? "⌃" : "⌄"}</span>
          </button>
          <div className={styles.deliveryLine}><span>🚚 {shipment.expected}</span><span>{shipment.items.length}개 품목</span></div>
          {open && <>
            <div className={styles.progressArea}><div><span>입고 진행률</span><strong>{progress}%</strong></div><div className={styles.progressTrack}><span style={{ width: progress + "%" }} /></div><small>{received} / {ordered}개 확인 완료</small></div>
            <div className={styles.items}>
              {shipment.items.map((item) => <div className={styles.itemRow} key={item.name}><span>{item.name}</span><strong>{item.received}<small> / {item.ordered}{item.unit}</small></strong></div>)}
            </div>
            <Link className={styles.receiveButton} href={"/receiving/" + shipment.id}>입고 수량 확인하기 <span>→</span></Link>
          </>}
        </article>;
      })}
      {visible.length === 0 && <div className={styles.empty}><span>🔎</span><strong>입고 내역이 없습니다.</strong><small>검색어나 필터를 변경해 주세요.</small></div>}
    </section>
    <p className={styles.note}>※ 현재 화면은 예시 입고 데이터입니다. 실제 발주·입고 연동은 다음 단계에서 연결합니다.</p>
    <BottomNav active="입고" />
  </main>;
}
