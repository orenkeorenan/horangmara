"use client";

import Link from "next/link";
import { useState } from "react";
import BottomNav from "../components/BottomNav";
import styles from "./page.module.css";

const suppliers = [
  { name: "중국식품", detail: "푸주 · 건두부 · 양사브", icon: "🏪" },
  { name: "야채", detail: "숙주 · 청경채 · 버섯류", icon: "🥬" },
  { name: "일회용품", detail: "용기 · 컵 · 포장재", icon: "🧺" },
];

export default function MorePage() {
  const [alerts, setAlerts] = useState({ lowStock: true, receiving: true, orderReminder: false });
  const [expanded, setExpanded] = useState<string | null>("store");
  const [showStoreEdit, setShowStoreEdit] = useState(false);
  const [storeName, setStoreName] = useState("호랑마라");
  const [manager, setManager] = useState("매장 관리자");
  const [saved, setSaved] = useState(false);
  const toggle = (key: keyof typeof alerts) => setAlerts((current) => ({ ...current, [key]: !current[key] }));

  return <main className={styles.moreApp}>
    <header className={styles.header}><div><p>HORANG MARA · MANAGEMENT</p><h1>더보기</h1><span>매장과 앱 설정을 관리하세요.</span></div><div className={styles.profileIcon}>🐯</div></header>

    <section className={styles.storeCard}>
      <div className={styles.storeTop}><span className={styles.storeLogo}>호</span><div><strong>{storeName}</strong><small>{manager} · 매장 운영 계정</small></div><span className={styles.active}>운영 중</span></div>
      <button type="button" className={styles.editStore} onClick={() => { setShowStoreEdit(true); setSaved(false); }}>매장 정보 수정 <span>›</span></button>
    </section>

    <section className={styles.section}>
      <h2>매장 관리</h2>
      <div className={styles.menuCard}>
        <button type="button" className={styles.menuRow} onClick={() => setExpanded(expanded === "store" ? null : "store")}><span className={styles.menuIcon}>🏬</span><span><strong>매장 기본 정보</strong><small>매장명 및 관리자 정보</small></span><b>{expanded === "store" ? "⌃" : "⌄"}</b></button>
        {expanded === "store" && <div className={styles.expandedInfo}><div><span>매장명</span><strong>{storeName}</strong></div><div><span>관리자</span><strong>{manager}</strong></div><div><span>서비스</span><strong>재고 · 발주 · 입고</strong></div></div>}
        <Link href="/inventory" className={styles.menuRow}><span className={styles.menuIcon}>📦</span><span><strong>재고 관리</strong><small>상품 및 재고 현황 확인</small></span><b>›</b></Link>
        <Link href="/orders" className={styles.menuRow}><span className={styles.menuIcon}>🛒</span><span><strong>발주 관리</strong><small>발주 상품 및 거래처별 요청</small></span><b>›</b></Link>
        <Link href="/receiving" className={styles.menuRow}><span className={styles.menuIcon}>🚚</span><span><strong>입고 관리</strong><small>배송 및 입고 내역 확인</small></span><b>›</b></Link>
      </div>
    </section>

    <section className={styles.section}>
      <h2>거래처 관리 <span>{suppliers.length}개</span></h2>
      <div className={styles.menuCard}>
        {suppliers.map((supplier) => <div className={styles.supplierRow} key={supplier.name}><span className={styles.menuIcon}>{supplier.icon}</span><span><strong>{supplier.name}</strong><small>{supplier.detail}</small></span><span className={styles.registered}>등록됨</span></div>)}
        <p className={styles.cardFootnote}>거래처 추가 및 상품별 연결 기능은 데이터베이스 연동 단계에서 확장합니다.</p>
      </div>
    </section>

    <section className={styles.section}>
      <h2>알림 설정</h2>
      <div className={styles.menuCard}>
        <div className={styles.toggleRow}><span><strong>재고 부족 알림</strong><small>최소 재고 이하 상품 안내</small></span><button type="button" role="switch" aria-checked={alerts.lowStock} className={alerts.lowStock ? styles.switchOn : styles.switchOff} onClick={() => toggle("lowStock")}><i /></button></div>
        <div className={styles.toggleRow}><span><strong>입고 예정 알림</strong><small>입고 확인이 필요한 건 안내</small></span><button type="button" role="switch" aria-checked={alerts.receiving} className={alerts.receiving ? styles.switchOn : styles.switchOff} onClick={() => toggle("receiving")}><i /></button></div>
        <div className={styles.toggleRow}><span><strong>발주 리마인더</strong><small>정기 발주 확인 안내</small></span><button type="button" role="switch" aria-checked={alerts.orderReminder} className={alerts.orderReminder ? styles.switchOn : styles.switchOff} onClick={() => toggle("orderReminder")}><i /></button></div>
        <p className={styles.cardFootnote}>현재 알림 설정은 이 화면에서만 유지됩니다.</p>
      </div>
    </section>

    <section className={styles.section}>
      <h2>앱 정보</h2>
      <div className={styles.menuCard}>
        <div className={styles.simpleRow}><span><strong>앱 버전</strong><small>호랑마라 매장 관리</small></span><b>v0.1.0</b></div>
        <div className={styles.simpleRow}><span><strong>데이터 관리</strong><small>백업 및 복원 기능 준비 중</small></span><b className={styles.preparing}>준비 중</b></div>
        <div className={styles.simpleRow}><span><strong>고객 지원</strong><small>문의 및 도움말</small></span><b>준비 중</b></div>
      </div>
    </section>

    <footer className={styles.footer}><span>🐯</span><strong>호랑마라</strong><small>매장 운영을 더 간편하게.</small><p>© 2026 HORANG MARA</p></footer>
    <BottomNav active="더보기" />

    {showStoreEdit && <div className={styles.backdrop} onClick={() => setShowStoreEdit(false)}><section className={styles.sheet} role="dialog" aria-modal="true" aria-labelledby="edit-title" onClick={(event) => event.stopPropagation()}><div className={styles.handle} /><div className={styles.sheetHead}><h2 id="edit-title">매장 정보 수정</h2><button type="button" onClick={() => setShowStoreEdit(false)} aria-label="닫기">×</button></div><label>매장명<input value={storeName} onChange={(event) => { setStoreName(event.target.value); setSaved(false); }} /></label><label>관리자 이름<input value={manager} onChange={(event) => { setManager(event.target.value); setSaved(false); }} /></label>{saved && <p className={styles.saved}>변경 내용이 화면에 반영되었습니다.</p>}<button type="button" className={styles.saveButton} onClick={() => { setSaved(true); setShowStoreEdit(false); }}>저장</button></section></div>}
  </main>;
}
