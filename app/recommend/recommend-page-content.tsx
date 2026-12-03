"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { recommendUrl, recommendedProducts } from "../recommended-products";
import styles from "./recommend.module.css";

type Category = "전체" | (typeof recommendedProducts)[number]["category"];
const categories: Category[] = ["전체", "훈련 후 관리", "간편 간식", "간편 보충"];

export default function RecommendPageContent() {
  const [category, setCategory] = useState<Category>("전체");
  const [notice, setNotice] = useState("");
  const visibleProducts = recommendedProducts.filter((product) => category === "전체" || product.category === category);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(recommendUrl);
      setNotice("아마온 추천 제품 주소를 복사했습니다. SNS 프로필에 붙여넣으세요.");
    } catch {
      setNotice("아래 주소를 길게 눌러 복사해 주세요.");
    }
  }

  async function shareLink() {
    if (!navigator.share) return copyLink();
    try {
      await navigator.share({ title: "아마ON by 한끼방패 추천 제품", text: "훈련과 일상에 필요한 제품을 한곳에", url: recommendUrl });
    } catch { /* 공유 창을 닫은 경우에는 안내를 띄우지 않습니다. */ }
  }

  return <main className={styles.page}>
    <header className={styles.header}>
      <Link href="/" className={styles.brand} aria-label="아마온 홈으로"><Image src="/amaon-emblem-2026.png" alt="아마ON by 한끼방패" width={60} height={60} /></Link>
      <nav aria-label="추천 제품 메뉴"><Link href="/">홈</Link><Link href="/weekly">위클리</Link><Link href="/#players">선수</Link></nav>
    </header>

    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <small>AMAON PICKS · by 한끼방패</small>
        <h1>선수의 훈련과 일상에<br /><em>필요한 선택</em></h1>
        <p>아마온이 소개하는 제품을 한 페이지에 모았습니다. 필요한 상품을 살펴보고 각각의 판매 페이지에서 자세한 정보를 확인하세요.</p>
        <a href="#products" className={styles.heroAction}>추천 제품 보기 <span aria-hidden="true">↓</span></a>
      </div>
      <div className={styles.heroVisual} role="img" aria-label="벤플로와 바로 먹는 고구마가 함께 소개된 야구장 이미지" />
    </section>

    <section className={styles.sharePanel} aria-label="추천 제품 페이지 공유">
      <div><small>ONE LINK · SNS PROFILE</small><h2>이 페이지 하나로 공유하세요.</h2><p>인스타그램·스레드·블로그 프로필이나 게시물에 아래 주소를 붙여넣으면 추천 제품을 함께 소개할 수 있습니다.</p></div>
      <div className={styles.shareControls}><code>{recommendUrl}</code><div><button type="button" onClick={() => void copyLink()}>주소 복사</button><button type="button" onClick={() => void shareLink()}>공유하기 ↗</button></div></div>
      {notice && <p className={styles.notice} role="status">{notice}</p>}
    </section>

    <section id="products" className={styles.products} aria-labelledby="products-title">
      <div className={styles.sectionHeading}><div><small>CURATED FOR PLAYERS</small><h2 id="products-title">아마ON by 한끼방패<br />추천 제품</h2></div><span>{String(recommendedProducts.length).padStart(2, "0")} PRODUCTS</span></div>
      <div className={styles.filters} aria-label="제품 종류">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <div className={styles.grid}>{visibleProducts.map((product, index) => <article className={styles.card} key={product.id}>
        <div className={`${styles.photo} ${product.theme === "violet" ? styles.violet : styles.amber}`}><Image src={product.thumbnail} alt={`${product.name} 제품 이미지`} fill sizes="(max-width: 700px) 100vw, 50vw" priority={index === 0} /></div>
        <div className={styles.cardCopy}><small>{product.category}</small><h3>{product.name}</h3><p>{product.description}</p><a href={product.href} target="_blank" rel="sponsored noopener noreferrer" aria-label={`${product.name} 판매 페이지 보기 (새 창)`}>제품 보러가기 <span aria-hidden="true">↗</span></a></div>
      </article>)}</div>
      <p className={styles.disclosure}>광고·제휴 안내: 일부 상품 링크를 통해 구매가 이루어지면 아마온이 수수료를 받을 수 있습니다. 제품 정보와 판매 조건은 연결된 판매 페이지에서 확인해 주세요.</p>
    </section>

    <footer className={styles.footer}><Link href="/">아마ON 홈으로</Link><span>© AMAON by 한끼방패</span></footer>
  </main>;
}
