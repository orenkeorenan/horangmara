"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import BottomNav from "../../components/BottomNav";
import styles from "./page.module.css";

type ReceiveItem = { name: string; ordered: number; received: number; unit: string };
type Shipment = { supplier: string; date: string; items: ReceiveItem[] };

const shipments: Record<string, Shipment> = {
  "301": { supplier: "중국식품", date: "12월 29일", items: [
    { name: "푸주", ordered: 10, received: 0, unit: "봉" },
    { name: "건두부", ordered: 3, received: 0, unit: "박스" },
    { name: "양사브", ordered: 5, received: 0, unit: "박스" },
  ] },
  "302": { supplier: "야채", date: "12월 29일", items: [
    { name: "숙주", ordered: 5, received: 3, unit: "박스" },
    { name: "청경채", ordered: 3, received: 0, unit: "박스" },
  ] },
  "303": { supplier: "일회용품", date: "12월 28일", items: [
    { name: "배달용기 (중)", ordered: 2, received: 0, unit: "박스" },
    { name: "종이컵", ordered: 3, received: 0, unit: "줄" },
  ] },
};

export default function ReceivingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  useEffect(() => {
    let active = true;
    params.then((value) => { if (active) { setId(value.id); setLoaded(true); } });
    return () => { active = false; };
  }, [params]);

  const shipment = shipments[id];
  const values = useMemo(() => shipment?.items.map((item) => quantities[item.name] ?? item.ordered) ?? [], [shipment, quantities]);
  const receivedTotal = values.reduce((sum, value) => sum + value, 0);
  const orderedTotal = shipment?.items.reduce((sum, item) => sum + item.ordered, 0) ?? 0;
  const remaining = Math.max(0, orderedTotal - receivedTotal);
  const setQuantity = (name: string, value: number, max: number) => {
    setQuantities((current) => ({ ...current, [name]: Math.max(0, Math.min(max, Number.isFinite(value) ? value : 0)) }));
    setConfirmed(false);
  };
  const confirm = () => {
    if (!shipment || receivedTotal === 0) return;
    setConfirmed(true);
  };

  if (!loaded) return <main className={styles.receiveApp}><p className={styles.loading}>입고 정보를 불러오는 중...</p></main>;
  if (!shipment) return <main className={styles.receiveApp}><Link href="/receiving" className={styles.back}>‹ 입고 목록</Link><div className={styles.notFound}>입고 정보를 찾을 수 없습니다.</div><BottomNav active="입고" /></main>;

  return <main className={styles.receiveApp}>
    <header className={styles.header}><Link href="/receiving" className={styles.back} aria-label="입고 목록으로">‹</Link><div><p>RECEIVING CHECK</p><h1>입고 확인</h1></div><span className={styles.headerIcon}>📋</span></header>
    <section className={styles.supplierCard}>
      <div className={styles.supplierTop}><span className={styles.supplierIcon}>🏪</span><div><strong>{shipment.supplier}</strong><small>발주일 {shipment.date} · #{id}</small></div><span className={styles.waiting}>수량 확인</span></div>
      <div className={styles.orderStats}><div><span>발주 수량</span><strong>{orderedTotal}</strong></div><div><span>입고 확인</span><strong className={styles.orange}>{receivedTotal}</strong></div><div><span>미입고</span><strong>{remaining}</strong></div></div>
    </section>

    <div className={styles.sectionHeading}><h2>상품별 입고 수량</h2><span>{shipment.items.length}개 품목</span></div>
    <p className={styles.helper}>발주 수량이 전체 입고로 자동 설정됩니다. 누락된 수량만 − 버튼으로 줄여 주세요.</p>
    <section className={styles.itemList}>
      {shipment.items.map((item) => {
        const value = quantities[item.name] ?? item.ordered;
        const short = value < item.ordered;
        return <article className={styles.itemCard} key={item.name}>
          <div className={styles.itemTop}><div><strong>{item.name}</strong><small>발주 {item.ordered}{item.unit}</small></div><span className={value === item.ordered ? styles.complete : value > 0 ? styles.partial : styles.notReceived}>{value === item.ordered ? "전체 입고" : value > 0 ? "일부 입고" : "미입고"}</span></div>
          <div className={styles.quantityLine}><span>실제 입고 수량</span><div className={styles.quantityControl}><button type="button" onClick={() => setQuantity(item.name, value - 1, item.ordered)} aria-label={item.name+" 수량 감소"}>−</button><input type="number" min="0" max={item.ordered} value={value} onChange={(event) => setQuantity(item.name, Number(event.target.value), item.ordered)} aria-label={item.name+" 실제 입고 수량"} /><button type="button" onClick={() => setQuantity(item.name, value + 1, item.ordered)} aria-label={item.name+" 수량 증가"}>＋</button></div><span className={styles.unit}>{item.unit}</span></div>
          {short && <small className={styles.remainingText}>미입고 {Math.max(0, item.ordered - value)}{item.unit}</small>}
        </article>;
      })}
    </section>

    <section className={styles.noteCard}><label htmlFor="receiving-note">입고 메모 <span>선택</span></label><textarea id="receiving-note" rows={3} value={notes} onChange={(event) => { setNotes(event.target.value); setConfirmed(false); }} placeholder="누락, 파손, 신선도 등 특이사항을 입력하세요." /><small>수량 차이나 상품 상태를 기록해 두세요.</small></section>
    <section className={styles.confirmSummary}><div><span>미입고 수량</span><strong>{remaining}개</strong></div><p>{remaining > 0 ? "누락된 수량만큼 실제 입고 수량을 줄여 주세요." : "발주 수량이 모두 확인되었습니다."}</p></section>
    {confirmed && <div className={styles.success}>✓ 입고 확인 내용이 화면에 반영되었습니다. 실제 재고 저장은 데이터베이스 연동 후 적용됩니다.</div>}
    <button type="button" className={styles.confirmButton} onClick={confirm} disabled={receivedTotal === 0}>입고 확인 완료</button>
    <p className={styles.disclaimer}>※ 현재는 화면 동작 확인용입니다. 입고 확정과 재고 자동 반영은 백엔드 연결 단계에서 구현합니다.</p>
    <BottomNav active="입고" />
  </main>;
}
