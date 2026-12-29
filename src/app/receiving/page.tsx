"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import BottomNav from "../components/BottomNav";
import styles from "./page.module.css";

type Shipment = { id:number; supplier:string; code:string; date:string; status:"입고 대기"|"부분 입고"|"입고 완료"; amount:number; items:{name:string;ordered:number;received:number;unit:string;icon:string}[] };
const initial:Shipment[]=[
 {id:301,supplier:"중국식품",code:"PO-251228-001",date:"12월 28일",status:"입고 대기",amount:648000,items:[{name:"푸주",ordered:10,received:0,unit:"봉",icon:"🥢"},{name:"건두부",ordered:3,received:0,unit:"박스",icon:"🟨"},{name:"양사브",ordered:5,received:0,unit:"박스",icon:"🥩"}]},
 {id:302,supplier:"야채",code:"PO-251228-002",date:"12월 28일",status:"입고 대기",amount:346000,items:[{name:"숙주",ordered:5,received:0,unit:"박스",icon:"🌱"},{name:"청경채",ordered:3,received:0,unit:"박스",icon:"🥬"}]},
 {id:303,supplier:"일회용품",code:"PO-251228-003",date:"12월 28일",status:"입고 대기",amount:270000,items:[{name:"배달용기 (중)",ordered:2,received:0,unit:"박스",icon:"🥡"},{name:"종이컵",ordered:3,received:0,unit:"줄",icon:"🥤"},{name:"나무젓가락",ordered:5,received:0,unit:"봉",icon:"🥢"}]},
 {id:304,supplier:"중국식품",code:"PO-251227-004",date:"12월 27일",status:"부분 입고",amount:185000,items:[{name:"푸주",ordered:8,received:5,unit:"봉",icon:"🥢"}]},
 {id:305,supplier:"야채",code:"PO-251226-005",date:"12월 26일",status:"입고 완료",amount:124000,items:[{name:"숙주",ordered:4,received:4,unit:"박스",icon:"🌱"}]},
];
const tabs=["입고 대기","부분 입고","입고 완료","전체 발주"] as const;
const money=(n:number)=>"₩"+n.toLocaleString("ko-KR");
export default function ReceivingPage(){
 const [shipments]=useState(initial); const [tab,setTab]=useState<(typeof tabs)[number]>("입고 대기"); const [query,setQuery]=useState(""); const [month,setMonth]=useState("12.01 - 12.31"); const [barcodeOpen,setBarcodeOpen]=useState(false);
 const pending=shipments.filter(s=>s.status==="입고 대기").length, partial=shipments.filter(s=>s.status==="부분 입고").length, done=shipments.filter(s=>s.status==="입고 완료").length;
 const visible=useMemo(()=>shipments.filter(s=>(tab==="전체 발주"||s.status===tab)&&[s.supplier,s.code,...s.items.map(i=>i.name)].some(v=>v.toLowerCase().includes(query.toLowerCase().trim()))),[shipments,tab,query]);
 return <main className={styles.receivingApp}>
  <header className={styles.header}><h1>입고 관리</h1><button type="button" className={styles.barcodeButton} onClick={()=>setBarcodeOpen(true)}><span>▣</span> 바코드 입고</button></header>
  <div className={styles.tabs}>{tabs.map(t=><button key={t} type="button" onClick={()=>setTab(t)} className={tab===t?styles.tabActive:styles.tab}>{t}{t==="입고 대기"?" ("+pending+")":t==="부분 입고"?" ("+partial+")":""}</button>)}</div>
  <div className={styles.tools}><label className={styles.search}><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="발주번호, 공급업체, 상품명 검색..." />{query&&<button type="button" onClick={()=>setQuery("")}>×</button>}</label><button type="button" className={styles.dateButton} onClick={()=>setMonth(month==="12.01 - 12.31"?"11.01 - 11.30":"12.01 - 12.31")}>▣ {month}⌄</button></div>
  <section className={styles.stats}>
   <article><span className={styles.statIcon}>◇</span><small>발주 총액</small><strong>{money(shipments.reduce((s,x)=>s+x.amount,0))}</strong></article>
   <article className={styles.statFocus}><span className={styles.statIcon}>◷</span><small>입고 대기</small><strong>{pending}건</strong></article>
   <article><span className={styles.statIcon}>🚚</span><small>부분 입고</small><strong>{partial}건</strong></article>
   <article><span className={styles.statIconGreen}>✓</span><small>입고 완료</small><strong>{done}건</strong></article>
  </section>
  <div className={styles.listHeading}><h2>{tab==="전체 발주"?"전체 발주":tab+" 목록"} ({visible.length})</h2><button type="button">최신순⌄</button></div>
  <section className={styles.list}>{visible.map(s=><Link href={"/receiving/"+s.id} className={styles.orderCard} key={s.id}>
   <div className={styles.orderTop}><span className={styles.orderIcon}>{s.supplier==="야채"?"🌿":s.supplier==="일회용품"?"🥡":"🏪"}</span><div className={styles.orderSupplier}><strong>{s.supplier}</strong><small>{s.code}</small></div><span className={s.status==="입고 완료"?styles.done:s.status==="부분 입고"?styles.partial:styles.wait}>{s.status}</span><div className={styles.orderAmount}><small>{s.date} (일)</small><strong>{money(s.amount)}</strong></div><b className={styles.arrow}>›</b></div>
   <div className={styles.preview}>{s.items.slice(0,3).map(i=><span key={i.name} className={styles.productThumb}>{i.icon}</span>)}<span className={styles.itemCount}>총 {s.items.length}개 품목</span><span className={styles.previewArrow}>›</span></div>
  </Link>)}{visible.length===0&&<div className={styles.empty}>해당 입고 내역이 없습니다.</div>}</section>
  <Link href="/orders" className={styles.addButton}><span>＋</span><small>입고 등록</small></Link>
  <BottomNav active="입고"/>
  {barcodeOpen&&<div className={styles.modalBackdrop} onClick={()=>setBarcodeOpen(false)}><section className={styles.modal} role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}><button type="button" className={styles.modalClose} onClick={()=>setBarcodeOpen(false)}>×</button><span className={styles.modalSymbol}>▣</span><h2>바코드 입고</h2><p>바코드 스캔 기능은 카메라 권한 및 스캐너 연동 단계에서 연결할 예정입니다.</p><button type="button" className={styles.modalAction} onClick={()=>setBarcodeOpen(false)}>확인</button></section></div>}
 </main>;
}
