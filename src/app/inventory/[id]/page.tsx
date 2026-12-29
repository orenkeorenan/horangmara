"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import BottomNav from "../../components/BottomNav";
import styles from "./page.module.css";

type Product = { id: number; name: string; category: string; stock: number; unit: string; minimum: number; image: string; pack: string; supplier: string; memo: string };
const products: Record<string, Product> = {
  "1": { id: 1, name: "푸주", category: "중국식품", stock: 2, unit: "봉", minimum: 5, image: "🥢", pack: "1봉 = 500g · 20봉/박스", supplier: "부산 식자재마트", memo: "개봉 후 냉장 보관" },
  "2": { id: 2, name: "양사브", category: "중국식품", stock: 8, unit: "박스", minimum: 3, image: "🥩", pack: "1박스 = 2kg · 6팩/박스", supplier: "호랑 식품 유통", memo: "냉동 보관" },
  "3": { id: 3, name: "건두부", category: "중국식품", stock: 1, unit: "박스", minimum: 3, image: "🟨", pack: "1박스 = 10봉 · 1봉 400g", supplier: "부산 식자재마트", memo: "입고 시 유통기한 확인" },
  "4": { id: 4, name: "숙주", category: "야채", stock: 4, unit: "박스", minimum: 5, image: "🥬", pack: "1박스 = 3.5kg · 소포장 없음", supplier: "새벽 청과", memo: "매일 신선도 확인" },
  "5": { id: 5, name: "청경채", category: "야채", stock: 1, unit: "박스", minimum: 3, image: "🥬", pack: "1박스 = 약 2kg", supplier: "새벽 청과", memo: "잎 상태 확인 후 입고" },
  "6": { id: 6, name: "종이컵", category: "일회용품", stock: 12, unit: "줄", minimum: 5, image: "🥤", pack: "1줄 = 50개 · 20줄/박스", supplier: "생활용품 도매", memo: "매장 홀 및 포장 공용" },
  "7": { id: 7, name: "고구마당면", category: "중국식품", stock: 6, unit: "봉", minimum: 3, image: "🍜", pack: "1봉 = 1kg · 10봉/박스", supplier: "호랑 식품 유통", memo: "건조한 곳에 보관" },
  "8": { id: 8, name: "새송이버섯", category: "야채", stock: 7, unit: "봉", minimum: 4, image: "🍄", pack: "1봉 = 400g", supplier: "새벽 청과", memo: "냉장 보관" },
  "9": { id: 9, name: "소고기", category: "육류", stock: 9, unit: "팩", minimum: 4, image: "🥩", pack: "1팩 = 1kg", supplier: "정육 납품", memo: "냉동 보관" },
  "10": { id: 10, name: "탄산음료", category: "음료", stock: 18, unit: "병", minimum: 6, image: "🥤", pack: "1박스 = 24병", supplier: "음료 대리점", memo: "" },
  "11": { id: 11, name: "배달용기 (중)", category: "일회용품", stock: 5, unit: "박스", minimum: 5, image: "📦", pack: "1박스 = 200개", supplier: "생활용품 도매", memo: "뚜껑 재고 함께 확인" },
  "12": { id: 12, name: "팽이버섯", category: "야채", stock: 2, unit: "봉", minimum: 4, image: "🍄", pack: "1봉 = 150g · 30봉/박스", supplier: "새벽 청과", memo: "입고 후 냉장 보관" },
};

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState("1");
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { let active = true; params.then((value) => { if (active) { setId(value.id); setLoaded(true); } }); return () => { active = false; }; }, [params]);
  const product = products[id];
  const [stock, setStock] = useState<number | null>(null);
  const [minimum, setMinimum] = useState<number | null>(null);
  const [memo, setMemo] = useState<string | null>(null);
  const [adjustment, setAdjustment] = useState("0");
  const [showPackaging, setShowPackaging] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!loaded) return <main className={styles.detailApp}><p className={styles.loading}>상품 정보를 불러오는 중...</p></main>;
  if (!product) return <main className={styles.detailApp}><Link className={styles.backLink} href="/inventory">← 재고 목록</Link><div className={styles.notFound}><strong>상품을 찾을 수 없습니다.</strong><Link href="/inventory">재고 목록으로 돌아가기</Link></div></main>;

  const currentStock = stock ?? product.stock;
  const currentMinimum = minimum ?? product.minimum;
  const currentMemo = memo ?? product.memo;
  const isLow = currentStock <= currentMinimum;
  const suggested = Math.max(0, currentMinimum * 2 - currentStock);
  const status = isLow ? (currentStock <= Math.floor(currentMinimum / 2) ? "긴급 발주" : "발주 필요") : "정상";
  const movements = [
    { date: "12.28 · 22:24", title: "재고 확인", detail: "마감 재고 확인", amount: "현재 " + product.stock + product.unit, tone: "neutral" },
    { date: "12.27 · 15:10", title: "입고 완료", detail: "정기 발주 입고", amount: "+5" + product.unit, tone: "plus" },
    { date: "12.26 · 23:40", title: "재고 사용", detail: "영업 사용량 반영", amount: "-3" + product.unit, tone: "minus" },
  ];
  const applyAdjustment = () => {
    const amount = Number(adjustment);
    if (!Number.isFinite(amount) || amount === 0) return;
    setStock(Math.max(0, currentStock + amount));
    setAdjustment("0");
    setSaved(false);
  };

  return <main className={styles.detailApp}>
    <header className={styles.detailHeader}>
      <Link href="/inventory" className={styles.backButton} aria-label="재고 목록으로">‹</Link>
      <h1>상품 상세</h1>
      <button type="button" className={styles.headerMore} aria-label="추가 메뉴">•••</button>
    </header>

    <section className={styles.productHero}>
      <div className={styles.heroImage}>{product.image}</div>
      <div className={styles.heroInfo}>
        <span className={styles.categoryLabel}>{product.category}</span>
        <h2>{product.name} <button type="button" className={styles.packInfo} onClick={() => setShowPackaging(true)} aria-label="포장 단위 정보">ⓘ</button></h2>
        <p>상품 코드 <span>HM-{String(product.id).padStart(4, "0")}</span></p>
      </div>
      <span className={isLow ? styles.statusLow : styles.statusNormal}>{status}</span>
    </section>

    <section className={styles.stockPanel}>
      <div className={styles.panelHeading}><h2>현재 재고</h2><span>마지막 확인 · 12.28 22:24</span></div>
      <div className={styles.stockMain}><strong>{currentStock}</strong><span>{product.unit}</span><span className={isLow ? styles.stockWarning : styles.stockOkay}>{isLow ? "최소 재고 미달" : "재고 충분"}</span></div>
      <div className={styles.stockMeter}><span style={{ width: Math.min(100, Math.max(5, currentStock / Math.max(1, currentMinimum * 2) * 100)) + "%" }} /></div>
      <div className={styles.stockRange}><span>0{product.unit}</span><span>최소 재고 {currentMinimum}{product.unit}</span><span>권장 {currentMinimum * 2}{product.unit}</span></div>
    </section>

    <section className={styles.adjustPanel}>
      <div className={styles.panelHeading}><h2>재고 수량 조정</h2><span>실제 수량에 맞게 수정</span></div>
      <div className={styles.adjustControls}>
        <button type="button" onClick={() => { setStock(Math.max(0, currentStock - 1)); setSaved(false); }} aria-label="재고 1 감소">−</button>
        <strong>{currentStock}<small>{product.unit}</small></strong>
        <button type="button" onClick={() => { setStock(currentStock + 1); setSaved(false); }} aria-label="재고 1 증가">＋</button>
      </div>
      <div className={styles.adjustLine}>
        <label htmlFor="adjustment">수량 직접 조정</label>
        <div><input id="adjustment" type="number" value={adjustment} onChange={(event) => setAdjustment(event.target.value)} /><button type="button" onClick={applyAdjustment}>적용</button></div>
      </div>
    </section>

    <section className={styles.settingsPanel}>
      <div className={styles.settingRow}><div><strong>최소 재고</strong><small>이 수량 이하일 때 발주 알림</small></div><label className={styles.numberInput}><input type="number" min="0" value={currentMinimum} onChange={(event) => { setMinimum(Math.max(0, Number(event.target.value))); setSaved(false); }} /><span>{product.unit}</span></label></div>
      <div className={styles.settingRow}><div><strong>추천 발주 수량</strong><small>권장 재고 {currentMinimum * 2}{product.unit} 기준</small></div><strong className={styles.recommended}>{suggested}{product.unit}</strong></div>
    </section>

    <section className={styles.memoPanel}>
      <label htmlFor="product-memo">상품 메모</label>
      <textarea id="product-memo" value={currentMemo} onChange={(event) => { setMemo(event.target.value); setSaved(false); }} placeholder="보관 방법이나 발주 시 참고사항을 입력하세요." rows={3} />
      <div className={styles.supplierLine}><span>기본 거래처</span><strong>{product.supplier}</strong></div>
    </section>

    <section className={styles.historyPanel}>
      <div className={styles.panelHeading}><h2>최근 재고 변동</h2><button type="button">전체 내역 <span>›</span></button></div>
      {movements.map((movement) => <div className={styles.movementRow} key={movement.date}>
        <span className={styles.movementDot} />
        <div><strong>{movement.title}</strong><small>{movement.date} · {movement.detail}</small></div>
        <b className={movement.tone === "plus" ? styles.movementPlus : movement.tone === "minus" ? styles.movementMinus : styles.movementNeutral}>{movement.amount}</b>
      </div>)}
    </section>

    <div className={styles.saveArea}>
      {saved && <p className={styles.savedMessage}>변경 내용이 화면에 반영되었습니다.</p>}
      <button type="button" className={styles.saveButton} onClick={() => setSaved(true)}>변경 사항 저장</button>
    </div>
    <BottomNav active="재고" />

    {showPackaging && <div className={styles.modalBackdrop} onClick={() => setShowPackaging(false)}>
      <section className={styles.packSheet} role="dialog" aria-modal="true" aria-labelledby="pack-title" onClick={(event) => event.stopPropagation()}>
        <div className={styles.sheetHandle} />
        <button type="button" className={styles.closeButton} onClick={() => setShowPackaging(false)} aria-label="닫기">×</button>
        <span className={styles.packIcon}>📦</span>
        <h2 id="pack-title">포장 단위 정보</h2>
        <p className={styles.packProductName}>{product.name}</p>
        <div className={styles.packDetail}><span>관리 단위</span><strong>{product.unit}</strong></div>
        <div className={styles.packDetail}><span>포장 구성</span><strong>{product.pack}</strong></div>
        <button type="button" className={styles.packConfirm} onClick={() => setShowPackaging(false)}>확인</button>
      </section>
    </div>}
  </main>;
}
