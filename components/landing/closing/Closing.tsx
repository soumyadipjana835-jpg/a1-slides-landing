"use client";

import { useEffect, useRef } from "react";
import { startCosmos } from "./cosmos";
import { startRing } from "./ring";
import "./closing.css";

export function Closing() {
  const footer = useRef<HTMLElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const giant = useRef<SVGSVGElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const ringCanvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stopSky = startCosmos(footer.current!, sky.current!, giant.current!);
    const stopRing = startRing(ring.current!, ringCanvas.current!);
    return () => {
      stopSky();
      stopRing();
    };
  }, []);

  return (
    <div className="closing">
      <section className="cta" aria-labelledby="cta-title">
        <div className="stage cta__stage">
          <i className="cta__bloom"></i><i className="cta__dots"></i>
          <h2 id="cta-title">Make, edit and present <br />slides for free.</h2>
          <p className="cta__sub">Start from a sentence, a template or a PowerPoint file. Download it any time.</p>
          <a className="cta__button" href="#">Create new deck</a>
          <div ref={ring} className="slide-ring" aria-hidden><i className="cta__glow" /><canvas ref={ringCanvas} /></div>
        </div>
      </section>
      <footer ref={footer} className="footer">
        <canvas ref={sky} className="footer__sky" aria-hidden />
        <div className="stage footer__stage">
          <a className="logo" href="#"><span>A1</span>A1 Office</a>
          <div className="cols">
          <nav className="col col--products" aria-label="Products">
            <h3>Products</h3>
            <a href="#">AI Slides</a>
            <a href="#">AI Docs</a>
            <a href="#">AI Sheets</a>
            <a href="#">PDF tools</a>
            <a href="#">Templates</a>
          </nav>
          <nav className="col col--ai" aria-label="AI tools">
            <h3>AI tools</h3>
            <a href="#">AI presentation maker</a>
            <a href="#">AI resume builder</a>
            <a href="#">Chat with PDF</a>
            <a href="#">Pitch deck generator</a>
            <a href="#">All tools</a>
          </nav>
          <nav className="col col--pdf" aria-label="PDF tools">
            <h3>PDF tools</h3>
            <a href="#">Merge PDF</a>
            <a href="#">Compress PDF</a>
            <a href="#">PDF to Word</a>
            <a href="#">All PDF tools</a>
          </nav>
          <nav className="col col--company" aria-label="Company">
            <h3>Company</h3>
            <a href="#">Pricing</a>
            <a href="#">Help &amp; FAQ</a>
            <a href="#">Support</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </nav>
          </div>
          <p className="legal">© 2026 A1 Office · Not affiliated with Microsoft or Google. PDF tools process files in your browser.</p>
          <button className="lang" type="button">English</button>
          <svg ref={giant} className="giant" width="1440" height="680" viewBox="0 0 1440 680" aria-hidden>
            <defs><linearGradient id="fade" x1="0" y1="480" x2="0" y2="662" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff" stopOpacity=".1"/><stop offset="1" stopColor="#fff" stopOpacity=".035"/></linearGradient></defs>
            <text x="164" y="660" textLength="1111" lengthAdjust="spacingAndGlyphs" fill="url(#fade)">A1 OFFICE</text>
          </svg>
        </div>
      </footer>

    </div>
  );
}
