import { Typography } from "antd";
import { useEffect, useRef } from "react";
import "../index.css";

import cycle from "../assets/cycle.png";
import pink from "../assets/pink.png";
import cloud from "../assets/cloud.png";
import bird from "../assets/bird.png";
import bunchleaf from "../assets/bunchleaf.png";

const { Title, Paragraph } = Typography;

const Hero = () => {
  const btnRef = useRef(null);
  const fillRef = useRef(null);

  /* ================= GSAP ENTRY (NO FLASH, NO LIGHT RELOAD) ================= */
  useEffect(() => {
    if (!window.gsap) return;

    const gsap = window.gsap;

    // 🔒 HARD RESET — THIS IS THE KEY
    gsap.set(".hero-title", { opacity: 0, y: 40 });
    gsap.set(".hero-text", { opacity: 0, y: 30 });
    gsap.set(".dir-btn", { opacity: 0, y: 20 });

    gsap.set(".cloud", { opacity: 0, y: -30 });
    gsap.set(".cycle", { opacity: 0, x: -80 });

    gsap.set([".bird", ".pink-leaf", ".bunch-leaf"], {
      opacity: 0,
      scale: 0.9,
    });

    gsap.set(".dot", { opacity: 0, scale: 0 });

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    tl.to(".hero-title", {
      opacity: 1,
      y: 0,
      duration: 0.8,
    })
      .to(
        ".hero-text",
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
        },
        "-=0.4"
      )
      .to(
        ".dir-btn",
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
        },
        "-=0.3"
      )
      .to(
        ".cycle",
        {
          opacity: 1,
          x: 0,
          duration: 1,
        },
        "-=0.6"
      )
      .to(
        ".cloud",
        {
          opacity: 0.7,
          y: 0,
          duration: 0.8,
        },
        "-=0.8"
      )
      .to(
        [".bird", ".pink-leaf", ".bunch-leaf"],
        {
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.15,
        },
        "-=0.6"
      )
      .to(
        ".dot",
        {
          opacity: 0.6,
          scale: 1,
          duration: 0.4,
          stagger: 0.1,
        },
        "-=0.5"
      );

    return () => tl.kill();
  }, []);

  /* ================= DIRECTION BUTTON ================= */
  useEffect(() => {
    const btn = btnRef.current;
    const fill = fillRef.current;
    if (!btn || !fill) return;

    const enter = (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const horizontal =
        Math.abs(x - rect.width / 2) > Math.abs(y - rect.height / 2);

      if (horizontal) {
        fill.style.transform =
          x < rect.width / 2
            ? "translateX(-100%)"
            : "translateX(100%)";
      } else {
        fill.style.transform =
          y < rect.height / 2
            ? "translateY(-100%)"
            : "translateY(100%)";
      }

      requestAnimationFrame(() => {
        fill.style.transform = "translate(0,0)";
      });
    };

    const leave = () => {
      fill.style.transform = "translateX(-100%)";
    };

    btn.addEventListener("mouseenter", enter);
    btn.addEventListener("mouseleave", leave);

    return () => {
      btn.removeEventListener("mouseenter", enter);
      btn.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <section className="hero">
      {/* SINGLE cloud */}
      <img src={cloud} className="cloud cloud-1" alt="" />

      <img src={bird} className="bird" alt="" />
      <img src={pink} className="pink-leaf" alt="" />
      <img src={bunchleaf} className="bunch-leaf" alt="" />
      <img src={cycle} className="cycle" alt="" />

      <span className="dot dot-1"></span>
      <span className="dot dot-2"></span>
      <span className="dot dot-3"></span>
      <span className="dot dot-4"></span>

      <div className="hero-content">
        <Title className="hero-title">Marée</Title>
        <Paragraph className="hero-text">
          Welcome to Marée, a brand new illustration & design portfolio just
          waiting for your work to start populating its templates!
        </Paragraph>

        <button className="dir-btn" ref={btnRef}>
          <span className="fill" ref={fillRef}></span>
          <span className="text">PURCHASE</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
