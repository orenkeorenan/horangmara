"use client";

import Link from "next/link";
import { useState } from "react";
import BottomNav from "../components/BottomNav";
import styles from "./page.module.css";

export default function MorePage(){
 const [storeName,setStoreName]=useState("호랑마라"),[manager,setManager]=useState("매장 관리자"),[showEdit,setShowEdit]=useState(false),[saved,setSaved]=useState(false);
 const [notice,setNotice]=useState(false);
 const [appSettings,setAppSettings]=useState(false);
 const [dataInfo,setDataInfo]=useState(false);
 const [report,setReport]=useState(false);
 const openEdit=()=>{setSaved(false);setShowEdit(true)};
 return <main className={styles.moreApp}>
  <header className={styles.header}><h1>더보기</h1><div><button type="button" aria-label="알림" onClick={()=>setNotice(!notice)} className={styles.headerButton}>♧<i/></button><button type="button" aria-label="계정" onClick={openEdit} className={styles.headerButton}>◎</button></div></header>
  {notice&&<div className={styles.notice}>새로운 알림이 없습니다.</div>}
  <section className={styles.storeBanner}><div className={styles.brandMark}><strong>호랑마라</strong><span>🐯</span></div><div className={styles.storeText}><strong>{storeName}</strong><small>매장 재고 · 발주 관리</small></div><button type="button" onClick={openEdit}>✎ 매장 정보 수정</button></section>
  <section className={styles.quickSection}><h2>빠른 작업</h2><div className={styles.quickGrid}>
   <Link href="/inventory"><span>⬡</span><strong>상품 관리</strong></Link><Link href="/orders"><span>🛒</span><strong>발주 작성</strong></Link><Link href="/receiving"><span>🚚</span><strong>입고 등록</strong></Link><Link href="/receiving"><span>▦</span><strong>바코드 입고</strong></Link>
  </div></section>
  <section className={styles.section}><h2>관리 메뉴</h2><div className={styles.menuCard}>
   <Link href="/inventory" className={styles.menuRow}><span className={styles.menuIcon}>⬡</span><strong>상품 관리</strong><small>상품 등록, 카테고리, 최소재고 설정</small><b>›</b></Link>
   <button type="button" className={styles.menuRow} onClick={()=>setReport(!report)}><span className={styles.menuIcon}>♧</span><strong>공급업체 관리</strong><small>공급업체 추가, 수정, 담당자 정보</small><b>›</b></button>
   {report&&<div className={styles.inlinePanel}>중국식품 · 야채 · 일회용품 <span>거래처 상세 관리는 DB 연동 후 제공됩니다.</span></div>}
   <Link href="/orders" className={styles.menuRow}><span className={styles.menuIcon}>▤</span><strong>발주 내역</strong><small>발주 조회, 상태 관리 (대기 · 부분입고 · 완료)</small><b>›</b></Link>
   <Link href="/receiving" className={styles.menuRow}><span className={styles.menuIcon}>🚚</span><strong>입고 내역</strong><small>입고 조회, 수정, 입고 취소</small><b>›</b></Link>
   <Link href="/inventory" className={styles.menuRow}><span className={styles.menuIcon}>▥</span><strong>재고 현황</strong><small>현재 재고, 재고 변동 내역</small><b>›</b></Link>
  </div></section>
  <section className={styles.reportCard}><div className={styles.reportHead}><strong>▥ 통계 및 리포트</strong><button type="button" onClick={()=>setReport(!report)}>바로보기 ›</button></div><div className={styles.reportStats}><div><small>발주 금액 (이번 달)</small><strong>₩4,832,000</strong></div><i/><div><small>입고 금액 (이번 달)</small><strong>₩4,264,000</strong></div><i/><div><small>발주 건수 (이번 달)</small><strong>12건</strong></div></div>{report&&<p className={styles.reportNote}>통계는 실제 발주 및 입고 데이터가 연결되면 자동 집계됩니다.</p>}</section>
  <section className={styles.section}><h2>설정</h2><div className={styles.menuCard}>
   <button type="button" className={styles.menuRow} onClick={()=>setAppSettings(!appSettings)}><span className={styles.menuIcon}>⚙</span><strong>앱 설정</strong><small>단위, 알림, 기본 옵션</small><b>›</b></button>
   {appSettings&&<div className={styles.inlinePanel}>수량 단위와 알림 기본값 설정은 다음 설정 단계에서 연결합니다.</div>}
   <button type="button" className={styles.menuRow} onClick={()=>setDataInfo(!dataInfo)}><span className={styles.menuIcon}>☁</span><strong>데이터 관리</strong><small>백업, 내보내기 (Excel), 가져오기</small><b>›</b></button>
   {dataInfo&&<div className={styles.inlinePanel}>데이터 백업 및 Excel 내보내기는 데이터베이스 연결 후 제공됩니다.</div>}
  </div></section>
  <footer className={styles.footer}>HORANG MARA · STORE MANAGEMENT</footer>
  <BottomNav active="더보기"/>
  {showEdit&&<div className={styles.backdrop} onClick={()=>setShowEdit(false)}><section className={styles.sheet} role="dialog" aria-modal="true" aria-labelledby="edit-title" onClick={e=>e.stopPropagation()}><div className={styles.handle}/><div className={styles.sheetHead}><h2 id="edit-title">매장 정보 수정</h2><button type="button" onClick={()=>setShowEdit(false)}>×</button></div><label>매장명<input value={storeName} onChange={e=>setStoreName(e.target.value)}/></label><label>관리자 이름<input value={manager} onChange={e=>setManager(e.target.value)}/></label>{saved&&<p className={styles.saved}>변경 내용이 화면에 반영되었습니다.</p>}<button type="button" className={styles.saveButton} onClick={()=>{setSaved(true);setShowEdit(false)}}>저장</button></section></div>}
 </main>;
}
