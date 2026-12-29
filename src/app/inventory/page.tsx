"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import BottomNav from "../components/BottomNav";
import styles from "./page.module.css";

type Product = { id: number; name: string; category: string; stock: number; unit: string; minimum: number; image: string };
const initialProducts: Product[] = [
  { id: 1, name: "푸주", category: "중국식품", stock: 2, unit: "봉", minimum: 5, image: "🥢" },
  { id: 2, name: "양사브", category: "중국식품", stock: 8, unit: "박스", minimum: 3, image: "🥩" },
  { id: 3, name: "건두부", category: "중국식품", stock: 1, unit: "박스", minimum: 3, image: "🟨" },
  { id: 4, name: "숙주", category: "야채", stock: 4, unit: "박스", minimum: 5, image: "🥬" },
  { id: 5, name: "청경채", category: "야채", stock: 1, unit: "박스", minimum: 3, image: "🥬" },
  { id: 6, name: "종이컵", category: "일회용품", stock: 12, unit: "줄", minimum: 5, image: "🥤" },
  { id: 7, name: "고구마당면", category: "중국식품", stock: 6, unit: "봉", minimum: 3, image: "🍜" },
  { id: 8, name: "새송이버섯", category: "야채", stock: 7, unit: "봉", minimum: 4, image: "🍄" },
  { id: 9, name: "소고기", category: "육류", stock: 9, unit: "팩", minimum: 4, image: "🥩" },
  { id: 10, name: "탄산음료", category: "음료", stock: 18, unit: "병", minimum: 6, image: "🥤" },
  { id: 11, name: "배달용기 (중)", category: "일회용품", stock: 5, unit: "박스", minimum: 5, image: "📦" },
  { id: 12, name: "팽이버섯", category: "야채", stock: 2, unit: "봉", minimum: 4, image: "🍄" },
];
const categories = ["전체", "중국식품", "야채", "육류", "음료", "일회용품"];

function SearchIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>; }
function ScanIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10M9 9v6M12 9v6M15 9v6" /></svg>; }
function Chevron() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>; }

export default function InventoryPage() {
  const [products, setProducts] = useState(initialProducts);
  const [category, setCategory] = useState("전체");
  const [query, setQuery] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("중국식품");
  const [newStock, setNewStock] = useState("1");
  const [newUnit, setNewUnit] = useState("봉");
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "전체" || product.category === category;
    const matchesQuery = product.name.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  }), [products, category, query]);

  const urgentCount = products.filter((product) => product.stock <= product.minimum).length;
  const addProduct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newName.trim()) return;
    const product: Product = { id: Date.now(), name: newName.trim(), category: newCategory, stock: Math.max(0, Number(newStock) || 0), unit: newUnit, minimum: 3, image: "📦" };
    setProducts((current) => [product, ...current]);
    setCategory("전체");
    setQuery("");
    setNewName("");
    setNewStock("1");
    setIsAddOpen(false);
  };

  return <main className={styles.inventoryApp}>
    <header className={styles.inventoryHeader}>
      <h1>재고 관리</h1>
      <button className={styles.scanButton} type="button" aria-label="바코드 입고 기능은 준비 중입니다" title="바코드 기능 준비 중"><ScanIcon /></button>
    </header>

    <label className={styles.searchBox}>
      <SearchIcon />
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="상품명 검색..." aria-label="상품명 검색" />
      {query && <button type="button" onClick={() => setQuery("")} aria-label="검색어 지우기">×</button>}
    </label>

    <div className={styles.categoryScroller} role="group" aria-label="상품 카테고리">
      {categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className={category === item ? styles.categoryActive : styles.categoryChip}>
        {item}{item === "전체" ? " 86" : ""}
      </button>)}
    </div>

    <div className={styles.stockChecked}>
      <span className={styles.calendarIcon}>▦</span>
      <strong>재고 최근 확인일</strong>
      <span className={styles.checkedDivider} />
      <time>2026년 12월 28일 (월) 오후 10:24</time>
    </div>

    <section className={styles.productSection}>
      <div className={styles.productHeading}>
        <h2>전체 상품 <span>{filtered.length === products.length ? "86" : filtered.length}</span></h2>
        <span>현재 재고 기준</span>
      </div>
      <div className={styles.productList}>
        {filtered.map((product) => {
          const isLow = product.stock <= product.minimum;
          return <button type="button" className={styles.productRow} key={product.id} onClick={() => setSelected(product)}>
            <span className={styles.productImage}>{product.image}</span>
            <span className={styles.productDetails}>
              <strong>{product.name} <span className={styles.infoMark}>ⓘ</span></strong>
              <small>{product.category} · 최소 {product.minimum}{product.unit}</small>
            </span>
            <span className={styles.stockDetails}>
              <strong>{product.stock}{product.unit}</strong>
              <small className={isLow ? styles.lowStock : styles.normalStock}>{isLow ? (product.stock <= Math.floor(product.minimum / 2) ? "긴급" : "발주 필요") : "정상"}</small>
            </span>
            <span className={styles.rowArrow}><Chevron /></span>
          </button>;
        })}
        {filtered.length === 0 && <div className={styles.emptyState}><span>🔎</span><strong>검색 결과가 없습니다.</strong><small>상품명이나 카테고리를 다시 확인해 주세요.</small></div>}
      </div>
    </section>

    <button className={styles.addFab} type="button" onClick={() => setIsAddOpen(true)}><span>＋</span>상품 추가</button>
    <BottomNav active="재고" />

    {selected && <div className={styles.modalBackdrop} onClick={() => setSelected(null)}>
      <section className={styles.detailSheet} role="dialog" aria-modal="true" aria-labelledby="detail-title" onClick={(event) => event.stopPropagation()}>
        <div className={styles.sheetHandle} />
        <button className={styles.closeButton} onClick={() => setSelected(null)} aria-label="닫기">×</button>
        <div className={styles.detailProductImage}>{selected.image}</div>
        <h2 id="detail-title">{selected.name}</h2>
        <p>{selected.category} · 최소 재고 {selected.minimum}{selected.unit}</p>
        <div className={styles.detailStock}><span>현재 재고</span><strong>{selected.stock}{selected.unit}</strong></div>
        <button className={styles.primaryButton} onClick={() => setSelected(null)}>확인</button>
      </section>
    </div>}

    {isAddOpen && <div className={styles.modalBackdrop} onClick={() => setIsAddOpen(false)}>
      <section className={styles.addSheet} role="dialog" aria-modal="true" aria-labelledby="add-title" onClick={(event) => event.stopPropagation()}>
        <div className={styles.sheetHandle} />
        <div className={styles.sheetTitle}><h2 id="add-title">상품 추가</h2><button className={styles.closeButton} onClick={() => setIsAddOpen(false)} aria-label="닫기">×</button></div>
        <form onSubmit={addProduct}>
          <label>상품명<input autoFocus value={newName} onChange={(event) => setNewName(event.target.value)} placeholder="상품명을 입력하세요" required /></label>
          <label>카테고리<select value={newCategory} onChange={(event) => setNewCategory(event.target.value)}>{categories.slice(1).map((item) => <option key={item}>{item}</option>)}</select></label>
          <div className={styles.formTwoCols}>
            <label>현재 재고<input inputMode="decimal" type="number" min="0" value={newStock} onChange={(event) => setNewStock(event.target.value)} /></label>
            <label>단위<select value={newUnit} onChange={(event) => setNewUnit(event.target.value)}>{["봉", "박스", "팩", "줄", "병", "개"].map((unit) => <option key={unit}>{unit}</option>)}</select></label>
          </div>
          <button className={styles.primaryButton} type="submit">상품 저장</button>
        </form>
      </section>
    </div>}
  </main>;
}
