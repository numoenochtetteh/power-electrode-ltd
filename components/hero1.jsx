"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowDown, Play, Pause } from "lucide-react";
import Link from "next/link";

export function Hero1() {
  const film = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const video = film.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      if (preference.matches) video.pause();
      else video.play().catch(() => {});
    }
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  return (
    <section className="pe-hero">
      <video ref={film} muted playsInline loop preload="none" poster="/images/frame1.webp"
        aria-hidden="true" src="/video/vid10.mp4" onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      <div className="pe-wrap pe-hero-inner">
        <div className="pe-intro">
          <p className="pe-label">Power Electrode Ltd</p>
          <h1>Welding electrodes.<br />Made in Ghana<span>.</span></h1>
          <p className="pe-lead">From sheet metal repairs to structural steelwork, we manufacture and supply electrodes for welders across Ghana.</p>
          <div className="pe-actions">
            <Link className="pe-btn" href="/products">Explore products <ArrowRight size={18} /></Link>
            <Link className="pe-btn pe-outline" href="/contact#enquiry">Request a quote</Link>
          </div>
        </div>
        <div className="pe-filmbar">
          <a href="#range"><ArrowDown size={17} /> Compare grades</a>
          {!failed && <button type="button" onClick={() => {
            if (playing) film.current.pause();
            else film.current.play().catch(() => setFailed(true));
          }} aria-label={playing ? "Pause background video" : "Play background video"}>
            {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
          </button>}
        </div>
      </div>
    </section>
  );
}
