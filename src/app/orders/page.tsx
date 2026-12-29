"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import BottomNav from "../components/BottomNav";
import styles from "./page.module.css";

type OrderProduct = { id: number; name: string; supplier: string; category: string; stock: number; unit: string; suggested: number; image: string };
const initial: OrderProduct[] = [
  { id: 1, name: "푸주", supplier: "중국식품", category: "중국식품", stock: 2, unit: "봉", suggested: 10, image: "🥢" },
  { id: 2, name: "건두부", supplier: "중국식품", category: "중국식품", stock: 1, unit: "박스", suggested: 3, image: "🟨" },
  { id: 3, name: "양사브", supplier: "중국식품", category: "중국식품", stock: 8, unit: "박스", suggested: 5, image: "🥩" },
  { id: 4, name: "숙주", supplier: "야채", category: "야채", stock: 4, unit: "박스", suggested: 5, image: "🌱" },
  { id: 5, name: "청경채", supplier: "야채", category: "야채", stock: 1, unit: "박스", suggested: 3, image: "🥬" },
  { id: 6, name: "종이컵", supplier: "일회용품", category: "일회용품", stock: 12, unit: "줄", suggested: 0, image: "🥤" },
  { id: 7, name: "배달용기 (중)", supplier: "일회용품", category: "일회용품", stock: 5, unit: "박스", suggested: 2, image: "📦" },
  { id: 8, name: "고구마당면", supplier: "중국식품", category: "중국식품", stock: 6, unit: "봉", suggested: 0, image: "🍜" },
];
const supplierNames = ["중국식품", "야채", "일회용품"];

export default function OrderPage() {
  const router = useRouter();
  const [products, setProducts] = useState(initial);
  const [quantities, setQuantities] = useState<Record<number, number>>({ 1: 10, 2: 3, 3: 5, 4: 5, 5: 3 });
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ 중국식품: true, 야채: true, 일회용품: false });
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("발주 필요 상품");
  const [showSupplierEditor, setShowSupplierEditor] = useState(false);
  const [newSupplier, setNewSupplier] = useState("");
  const [suppliers, setSuppliers] = useState(supplierNames);

  const visible = useMemo(() => products.filter((p) => p.name.toLowerCase().includes(search.trim().toLowerCase()) && (activeFilter === "전체 상품" || p.suggested > 0)), [products, search, activeFilter]);
  const selectedCount = Object.values(quantities).filter((q) => q > 0).length;
  const totalItems = Object.values(quantities).reduce((sum, q) => sum + (q > 0 ? 1 : 0), 0);
  const updateQuantity = (id: number, next: number) => setQuantities((current) => ({ ...current, [id]: Math.max(0, next) }));
  const groups = suppliers.map((supplier) => ({ supplier, items: visible.filter((p) => p.supplier === supplier) })).filter((g) => g.items.length > 0);

  const goToMessages = () => {
    const entries = products.filter((p) => (quantities[p.id] ?? 0) > 0).map((p) => ({ name: p.name, supplier: p.supplier, quantity: quantities[p.id], unit: p.unit }));
    if (!entries.length) return;
    const encoded = encodeURIComponent(JSON.stringify(entries));
    router.push("/orders/message?items=" + encoded);
  };

  return <main className={styles.orderApp}>
    <header className={styles.orderHeader}>
      <h1>발주 작성</h1>
      <button type="button" className={styles.outlineAction} onClick={() => setShowSupplierEditor((v) => !v)}>↔ 공급업체 편집</button>
    </header>
    <div className={styles.orderSummaryTop}>
      <div><span>🛒</span><strong>발주 필요 상품</strong><b>{products.filter((p) => p.suggested > 0).length}개 품목</b></div>
      <i />
      <div><span>🚚</span><strong>{suppliers.length}개 공급업체</strong></div>
    </div>

    {showSupplierEditor && <section className={styles.supplierEditor}>
      <div className={styles.sectionTitle}><strong>공급업체 관리</strong><button type="button" onClick={() => setShowSupplierEditor(false)}>닫기 ×</button></div>
      <div className={styles.supplierChips}>{suppliers.map((s) => <span key={s}>🏪 {s}</span>)}</div>
      <form onSubmit={(e) => { e.preventDefault(); const value = newSupplier.trim(); if (value && !suppliers.includes(value)) setSuppliers((prev) => [...prev, value]); setNewSupplier(""); }}>
        <input value={newSupplier} onChange={(e) => setNewSupplier(e.target.value)} placeholder="공급업체 이름" aria-label="공급업체 이름" />
        <button type="submit">＋ 추가</button>
      </form>
      <p>상품을 공급업체별로 묶어 발주 메시지를 생성합니다.</p>
    </section>}

    <div className={styles.filterRow}>
      {["발주 필요 상품", "전체 상품"].map((filter) => <button key={filter} type="button" onClick={() => setActiveFilter(filter)} className={activeFilter === filter ? styles.filterActive : styles.filterChip}>{filter}</button>)}
      <span>{visible.length}개 품목</span>
      <button type="button" className={styles.addDirect} onClick={() => setActiveFilter("전체 상품")}>＋ 직접 추가</button>
    </div>

    <label className={styles.searchBox}><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="상품명 검색..." /><button type="button" onClick={() => setSearch("")} aria-label="검색어 지우기">×</button></label>

    <section className={styles.supplierManage}>
      <div className={styles.sectionTitle}><strong>🏪 공급업체 관리 <small>ⓘ</small></strong><button type="button" onClick={() => setQuantities({})}>초기화 ↻</button></div>
      <p>상품을 공급업체별로 확인하고 발주 수량을 조정하세요.</p>
      <div className={styles.supplierChips}>{suppliers.map((s) => <span key={s}>{s}</span>)}</div>
    </section>

    <div className={styles.dragHint}>⠿　상품을 선택하고 발주 수량을 조정하세요.</div>

    <section className={styles.groups}>
      {groups.map(({ supplier, items }) => <article className={styles.supplierGroup} key={supplier}>
        <button type="button" className={styles.groupHeader} onClick={() => setExpanded((prev) => ({ ...prev, [supplier]: !prev[supplier] }))}>
          <span className={styles.groupIcon}>{supplier === "야채" ? "🌿" : supplier === "일회용품" ? "🧺" : "🏪"}</span>
          <strong>{supplier}</strong><b>{items.length}개 품목</b><span>{expanded[supplier] ? "⌃" : "⌄"}</span>
        </button>
        {expanded[supplier] && <div className={styles.groupItems}>{items.map((p) => {
          const quantity = quantities[p.id] ?? 0;
          return <div className={styles.orderItem} key={p.id}>
            <span className={styles.itemImage}>{p.image}</span>
            <div className={styles.itemInfo}><strong>{p.name}</strong><small>현재 재고 {p.stock}{p.unit}</small></div>
            <span className={styles.qtyLabel}>발주 수량</span>
            <div className={styles.qtyControl}>
              <button type="button" onClick={() => updateQuantity(p.id, quantity - 1)} aria-label={p.name + " 발주 수량 감소"}>−</button>
              <strong>{quantity}{p.unit}</strong>
              <button type="button" onClick={() => updateQuantity(p.id, quantity + 1)} aria-label={p.name + " 발주 수량 증가"}>＋</button>
            </div>
          </div>;
        })}</div>}
      </article>)}
      {groups.length === 0 && <div className={styles.empty}>검색 결과가 없습니다.</div>}
    </section>

    <div className={styles.bottomSummary}><span>▱　총 <strong>{totalItems}개 품목</strong></span><i /><span>🚚　<strong>{new Set(products.filter((p) => (quantities[p.id] ?? 0) > 0).map((p) => p.supplier)).size}개 공급업체</strong></span></div>
    <button type="button" className={styles.generateButton} disabled={selectedCount === 0} onClick={goToMessages}>▤　발주 메시지 생성 및 복사</button>
    <BottomNav active="발주" />
  </main>;
}
