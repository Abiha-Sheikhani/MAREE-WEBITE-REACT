import { Typography } from "antd";
import { useEffect, useRef } from "react";
import "../App.css";


import pink from "../assets/pink.png";

import bench from "../assets/bench.png";
import leaf from "../assets/leaf.png";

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
  useEffect(() => {
  if (!window.gsap || !window.ScrollTrigger) return;

  const gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);

  /* TEXT PARALLAX */
  gsap.to(".hero-content", {
    y: -80,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  /* MAIN IMAGE DEPTH */
  gsap.to(".bunch-leaf", {
    y: 120,
    scrollTrigger: {
      trigger: ".hero",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });

  /* CLOUD SLOW FLOAT */
  gsap.to(".cloud", {
    y: -60,
    scrollTrigger: {
      trigger: ".hero",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });

  /* DOTS — DIFFERENT SPEEDS (IMPORTANT) */
  gsap.utils.toArray(".dot").forEach((dot, i) => {
    gsap.to(dot, {
      y: -40 - i * 15,
      scrollTrigger: {
        trigger: ".hero",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

}, []);


  return (
    <section className="hero">
  <div className="hero-content">
       
        <Paragraph className="end-text">
       Your brand new folio with a professional layout and quite a cheerful <span> <strong>personality!</strong></span>
        </Paragraph>

        <button className="dir-btn" ref={btnRef}>
          <span className="fill" ref={fillRef}></span>
          <span className="text">PURCHASE</span>
        </button>
      </div>

      {/* SINGLE cloud */}
      <img src={leaf} className="cloudd cloudd-1" alt="" />

    
      
      <img src={bench} className="bunch-leaff" alt="" />
    
      <span className="dot dot-1"></span>
      <span className="dot dot-2"></span>
      <span className="dot dot-3"></span>
      <span className="dot dot-4"></span>

    
    </section>
  );
};

export default Hero;
