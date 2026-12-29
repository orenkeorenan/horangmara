"use client";

import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import BottomNav from "../../components/BottomNav";
import styles from "./page.module.css";

type Entry = { name: string; supplier: string; quantity: number; unit: string };
const fallback: Entry[] = [
  { name: "푸주", supplier: "중국식품", quantity: 10, unit: "봉" },
  { name: "건두부", supplier: "중국식품", quantity: 3, unit: "박스" },
  { name: "숙주", supplier: "야채", quantity: 5, unit: "박스" },
  { name: "청경채", supplier: "야채", quantity: 3, unit: "박스" },
];

function buildMessage(items: Entry[], date: string) {
  return `안녕하세요! 호랑마라입니다.\n\n${date} 발주 요청드립니다.\n\n${items.map((item, i) => `${i + 1}. ${item.name} — ${item.quantity}${item.unit}`).join("\n")}\n\n확인 후 배송 부탁드립니다. 감사합니다!`;
}

function MessageContent() {
  const params = useSearchParams();
  const [edited, setEdited] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState<string | null>(null);
  const [copyAllDone, setCopyAllDone] = useState(false);
  const [showEditor, setShowEditor] = useState<string | null>(null);
  const [manual, setManual] = useState<Record<string, string>>({});
  const [date] = useState(() => new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", weekday: "short" }).format(new Date()));

  const items = useMemo(() => {
    const raw = params.get("items");
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw) as Entry[];
      return Array.isArray(parsed) && parsed.every((x) => x && typeof x.name === "string" && typeof x.supplier === "string" && Number.isFinite(x.quantity) && typeof x.unit === "string") ? parsed.filter((x) => x.quantity > 0) : fallback;
    } catch { return fallback; }
  }, [params]);

  const groups = useMemo(() => Array.from(new Set(items.map((x) => x.supplier))).map((supplier) => ({ supplier, items: items.filter((x) => x.supplier === supplier) })), [items]);
  const messageFor = (supplier: string) => edited[supplier] ?? buildMessage(groups.find((g) => g.supplier === supplier)?.items ?? [], date);
  const copy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied((current) => current === key ? null : current), 1800);
    } catch {
      setCopied("error");
    }
  };
  const allMessages = groups.map((g) => `[ ${g.supplier} ]\n${messageFor(g.supplier)}`).join("\n\n--------------------\n\n");

  return <main className={styles.messageApp}>
    <header className={styles.messageHeader}><Link href="/orders" className={styles.back}>‹</Link><h1>발주 메시지</h1><span /></header>
    <section className={styles.successBanner}><span>✓</span><div><strong>발주 메시지가 준비되었습니다.</strong><small>공급업체별로 메시지를 확인하고 전달하세요.</small></div></section>
    <div className={styles.orderMeta}><span>📅　{date}</span><span>📦　총 {items.length}개 품목</span></div>
    <div className={styles.messageHeading}><h2>공급업체별 발주 메시지</h2><span>{groups.length}개 거래처</span></div>
    {groups.map((group, index) => <section className={styles.messageCard} key={group.supplier}>
      <div className={styles.cardTop}><div className={styles.supplierIcon}>🏪</div><div className={styles.supplierName}><strong>{group.supplier}</strong><small>{group.items.length}개 품목 · 발주 요청</small></div><span className={styles.ready}>전송 준비</span></div>
      <div className={styles.itemsPreview}>{group.items.map((item) => <div key={item.name}><span>{item.name}</span><strong>{item.quantity}{item.unit}</strong></div>)}</div>
      <label className={styles.messageLabel} htmlFor={`message-${index}`}>메시지 내용</label>
      <textarea id={`message-${index}`} value={messageFor(group.supplier)} onChange={(e) => setEdited((prev) => ({ ...prev, [group.supplier]: e.target.value }))} rows={6} />
      <div className={styles.cardActions}>
        <button type="button" className={styles.editButton} onClick={() => setShowEditor(showEditor === group.supplier ? null : group.supplier)}>✎ 직접 수정</button>
        <button type="button" className={styles.copyButton} onClick={() => copy(group.supplier, messageFor(group.supplier))}>{copied === group.supplier ? "✓ 복사 완료" : "▣ 메시지 복사"}</button>
      </div>
      {showEditor === group.supplier && <div className={styles.manualBox}><label>추가 요청사항</label><textarea value={manual[group.supplier] ?? ""} onChange={(e) => setManual((prev) => ({ ...prev, [group.supplier]: e.target.value }))} rows={2} placeholder="예: 오전 중 배송 부탁드립니다." /><button type="button" onClick={() => { const extra = manual[group.supplier]?.trim(); if (extra) setEdited((prev) => ({ ...prev, [group.supplier]: messageFor(group.supplier) + "\n\n" + extra })); setShowEditor(null); }}>요청사항 추가</button></div>}
    </section>)}
    {groups.length === 0 && <div className={styles.empty}>발주 품목이 없습니다. <Link href="/orders">발주 작성으로 돌아가기</Link></div>}
    <section className={styles.copyAllPanel}><div><strong>전체 발주 메시지</strong><small>모든 거래처의 메시지를 한 번에 복사합니다.</small></div><button type="button" disabled={!groups.length} onClick={() => copy("all", allMessages)}>{copied === "all" ? "✓ 전체 복사 완료" : "▣ 전체 메시지 복사"}</button></section>
    {copied === "error" && <p className={styles.error}>클립보드 접근에 실패했습니다. 브라우저 권한을 확인해 주세요.</p>}
    <p className={styles.notice}>※ 메시지를 복사한 뒤 카카오톡 또는 거래처 연락처로 전달해 주세요.</p>
    <BottomNav active="발주" />
  </main>;
}

export default function OrderMessagePage() {
  return (
    <Suspense fallback={<main className={styles.messageApp}><p>발주 메시지를 불러오는 중입니다...</p></main>}>
      <MessageContent />
    </Suspense>
  );
}
