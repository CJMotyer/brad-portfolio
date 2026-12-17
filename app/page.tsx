'use client';

import { useEffect, useRef, useState } from 'react';
import { regionalCredits, educationalCredits, photographs, imageUrl, headshot, portrait } from './data/portfolio';

type Credit = (typeof regionalCredits)[number];
function CreditTable({ credits, label }: { credits: Credit[]; label: string }) {
  return <div className="table-scroll" role="region" aria-label={label} tabIndex={0}><table><caption className="sr-only">{label}</caption><thead><tr><th scope="col">Production</th><th scope="col">Role</th><th scope="col">Theatre / Company</th><th scope="col">Director</th></tr></thead><tbody>{credits.map((item) => <tr key={item.production}><th scope="row">{item.production}</th><td>{item.role}</td><td>{item.company}</td><td>{item.director}</td></tr>)}</tbody></table></div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  function openPhoto(index: number) {
    setSelectedPhoto(index);
    dialog.current?.showModal();
  }

  const photo = photographs[selectedPhoto];
  return (
    <main>
      <a className="skip-link" href="#about">Skip to content</a>
      <header className="nav-shell">
        <a className="wordmark" href="#top" aria-label="Brad Motyer home">BRAD <span>MOTYER</span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? 'Close ×' : 'Menu +'}</button>
        <nav id="navigation" aria-label="Main navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} onClick={() => setMenuOpen(false)}>
          <a href="#about">About me</a><a href="#reels">Reels</a><a href="#gallery">Gallery</a><a href="#resume">Résumé</a><a href="#contact">Contact <span>↗</span></a>
        </nav>
      </header>

      <section id="top" className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Actor · Singer</p>
          <h1 id="hero-title">Brad Motyer</h1>
          <p className="hero-location">BFA Musical Theatre<br />Kent State University · Class of 2028</p>
          <div className="hero-actions"><a className="button" href="#about">About me</a><a className="button button-outline" href="#resume">My résumé</a></div>
        </div>
        <figure className="hero-portrait">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero-image" src={headshot} width={1333} height={2000} alt="Brad Motyer, headshot by Tara Motyer" fetchPriority="high" />
          <figcaption className="hero-credit">Photo: Tara Motyer</figcaption>
        </figure>
      </section>

      <section id="about" className="about section-pad" aria-labelledby="about-title">
        <figure className="about-portrait">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={portrait} width={1440} height={1440} alt="Portrait of Brad Motyer, photographed by Tara Motyer" loading="lazy" />
          <figcaption>Portrait · Photo: Tara Motyer</figcaption>
        </figure>
        <div className="about-copy"><p className="kicker">Biography</p><h2 id="about-title" className="statement">About me</h2>
          <p className="body-copy">Hello there! I am a performer currently based near Cleveland, OH and currently working towards a BFA in Musical Theatre from Kent State University.</p>
          <p className="body-copy">I was born and raised in Boise, ID where I spent my days camping, hanging out with friends, and swimming. I spent so much time swimming that after graduating from high school, I went on to swim competitively at the collegiate level. After a shoulder injury ended my athletic career, I needed another activity to which I could devote all my time and energy. At the urging of a friend, I auditioned for a local summer stock theatre and the rest is history.</p>
          <p className="body-copy">When not on stage, I love baking, games (board, card, video, you name it), and spending time with my wonderful wife, Emily.</p>
          <div className="facts"><div><span>Voice</span><b>Baritenor · A2–C4</b></div><div><span>Height</span><b>6′ 0″</b></div><div><span>Training</span><b>Kent State · ’28</b></div></div><a className="text-link" href="#resume">View my résumé <span>↘</span></a>
        </div>
      </section>

      <section id="reels" className="reels section-pad" aria-labelledby="reels-title">
        <div className="section-heading"><div><p className="kicker">Watch</p></div><h2 id="reels-title">Reels</h2></div>
        <div className="reel-grid">
          <article className="reel-card"><h3>Acting Reel</h3><div className="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/FTTBQx71CMI" title="Brad Motyer acting reel" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div></article>
          <article className="reel-card"><h3>Vocal Reel</h3><div className="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/CBAo4pMh7DQ" title="Brad Motyer vocal reel" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div></article>
        </div>
      </section>

      <section id="gallery" className="work section-pad" aria-labelledby="gallery-title">
        <div className="section-heading"><div><p className="kicker">Gallery</p></div><h2 id="gallery-title">Production photos</h2></div>
        <p className="gallery-instruction">Select a photograph to view it in full.</p>
        <div className="role-grid">{photographs.map((item, index) => (
          <figure className="role-card" key={item.file}>
            <button className="photo-button" onClick={() => openPhoto(index)} aria-label={`Enlarge photo: ${item.title}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl(item.file)} width={item.width} height={item.height} alt={item.alt} loading="lazy" /><span className="photo-expand" aria-hidden="true">↗</span>
            </button>
            <figcaption><div className="role-meta"><h3>{item.title}</h3></div><p className="role-detail">{item.role} · {item.company}</p><p className="photo-credit">Photo: {item.photographer}</p></figcaption>
          </figure>
        ))}</div>
      </section>

      <section id="resume" className="resume section-pad" aria-labelledby="resume-title"><div className="section-heading"><div><p className="kicker">Credits & training</p></div><h2 id="resume-title">Résumé</h2></div>
        <div className="resume-top"><div><h3>Brad Motyer</h3><p>Actor & singer<br />Height: 6′ 0″ · Baritenor (A2–C4)</p></div><a className="download-button" href="./brad-motyer-resume.pdf" download>Download my résumé <span>↓ PDF</span></a></div>
        <h3 className="resume-label">Regional theatre</h3><p className="table-hint">Swipe the credits to see companies and directors →</p><CreditTable credits={regionalCredits} label="Brad Motyer regional theatre credits" />
        <h3 className="resume-label">Educational theatre</h3><CreditTable credits={educationalCredits} label="Brad Motyer educational theatre credits" />
        <div className="training-grid"><div><h3 className="resume-label">Education & training</h3><p><strong>Kent State University</strong><br />BFA, Musical Theatre · Expected 2028</p><p><strong>The College of Idaho · 2017–2019</strong><br />Chamber Singers Choir<br />Dr Brent Wells, Director</p></div><div><h3 className="resume-label">Special skills</h3><ul className="skills-list"><li>Baritenor · A2–C4</li><li>Music reading & vocal percussion</li><li>Fluent Spanish</li><li>Whistling on pitch & belching on command</li><li>Rollerblading & competitive swimming</li></ul></div></div>
      </section>

      <footer id="contact" className="footer section-pad"><p className="kicker">Say hello</p><h2>Contact me.</h2><p className="contact-copy">For auditions and production enquiries, you can reach me here.</p><a className="email" href="mailto:Bmotyer25@gmail.com">Bmotyer25@gmail.com <span aria-hidden="true">↗</span></a><a className="contact-phone" href="tel:+12087896731">(208) 789-6731</a><div className="footer-row"><p>© {new Date().getFullYear()} Brad Motyer</p><p>Photography: Tara Motyer · Rami Daud · Michael Carrier · Bob Christy</p><a href="#top">Back to top ↑</a></div></footer>

      <dialog ref={dialog} className="photo-dialog" aria-labelledby="photo-title" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <button className="dialog-close" onClick={() => dialog.current?.close()} aria-label="Close enlarged photo" autoFocus>Close ×</button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageUrl(photo.file)} width={photo.width} height={photo.height} alt={photo.alt} />
        <div><h2 id="photo-title">{photo.title}</h2><p>{photo.role} · {photo.company}</p><p>Photo: {photo.photographer}</p></div>
      </dialog>
    </main>
  );
}
