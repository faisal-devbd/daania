import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import SplitType from 'split-type';
import { Volume2, VolumeX } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  { left: "Intro", center: "Trust the PROCESS", right: "Intro", video: "https://muhurtobd.com/wp-content/uploads/2026/07/Untitled-design-1-1.webm" },
  { left: "Unrld", center: "", right: "Studio", image: "https://muhurtobd.com/wp-content/uploads/2026/07/1.png" },
  { left: "Intuition", center: "Deep Knowing", right: "Space", image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2000&auto=format&fit=crop" },
  { left: "Authenticity", center: "True Expression", right: "Resonance", image: "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?q=80&w=2000&auto=format&fit=crop" },
  { left: "Presence", center: "Now Moment", right: "Truth", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2000&auto=format&fit=crop" },
  { left: "Listening", center: "Deep Attention", right: "Feeling", image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=2000&auto=format&fit=crop" },
  { left: "Curiosity", center: "Open Exploration", right: "Clarity", image: "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?q=80&w=2000&auto=format&fit=crop" },
  { left: "Patience", center: "Calm Waiting", right: "Emptiness", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2000&auto=format&fit=crop" },
  { left: "Surrender", center: "Let Go Control", right: "Awareness", image: "https://images.unsplash.com/photo-1510784722466-f2aa9c52fff6?q=80&w=2000&auto=format&fit=crop" },
  { left: "Simplicity", center: "Pure Essence", right: "Minimalism", image: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?q=80&w=2000&auto=format&fit=crop" },
  { left: "Flow", center: "Effortless Action", right: "Harmony", image: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=2000&auto=format&fit=crop" },
  { left: "Harmony", center: "Balanced State", right: "Integration", image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=2000&auto=format&fit=crop" },
  { left: "Transcendence", center: "Beyond Form", right: "Unity", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop" },
];

class SoundManager {
  sounds: Record<string, HTMLAudioElement> = {};
  isEnabled = false;

  constructor() {
    this.init();
  }

  init() {
    this.loadSound("hover", "https://assets.codepen.io/7558/click-reverb-001.mp3", 0.15);
    this.loadSound("click", "https://assets.codepen.io/7558/shutter-fx-001.mp3", 0.3);
    this.loadSound("textChange", "https://assets.codepen.io/7558/whoosh-fx-001.mp3", 0.3);
  }

  loadSound(name: string, url: string, volume: number) {
    if (typeof window !== 'undefined') {
      const audio = new Audio(url);
      audio.preload = "auto";
      audio.volume = volume;
      this.sounds[name] = audio;
    }
  }

  enableAudio() {
    if (!this.isEnabled) {
      this.isEnabled = true;
    }
  }

  play(soundName: string, delay = 0) {
    if (this.isEnabled && this.sounds[soundName]) {
      if (delay > 0) {
        setTimeout(() => {
          this.sounds[soundName].currentTime = 0;
          this.sounds[soundName].play().catch(() => {});
        }, delay);
      } else {
        this.sounds[soundName].currentTime = 0;
        this.sounds[soundName].play().catch(() => {});
      }
    }
  }
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [loadingCounter, setLoadingCounter] = useState(0);
  const [currentSection, setCurrentSection] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [debugVisible, setDebugVisible] = useState(false);
  const [debugInfo, setDebugInfo] = useState("");

  const lenisRef = useRef<Lenis | null>(null);
  const soundManagerRef = useRef<SoundManager | null>(null);
  const splitTextsRef = useRef<{ [key: string]: SplitType }>({});
  
  const isAnimatingRef = useRef(false);
  const isSnappingRef = useRef(false);
  const currentSectionRef = useRef(0);
  const fixedSectionHeight = useRef(0);
  const fixedSectionTop = useRef(0);

  // Loading Sequence
  useEffect(() => {
    let counter = 0;
    const interval = setInterval(() => {
      counter += Math.random() * 3 + 1;
      if (counter >= 100) {
        counter = 100;
        clearInterval(interval);
        setTimeout(() => {
          gsap.to(".loading-counter", { opacity: 0, y: -20, duration: 0.6, ease: "power2.inOut" });
          gsap.to(".loading-text", {
            opacity: 0, y: -20, duration: 0.6, ease: "power2.inOut",
            onComplete: () => {
              gsap.to(".loading-overlay", {
                y: "-100%", duration: 1.2, ease: "power3.inOut", delay: 0.3,
                onComplete: () => {
                  setLoading(false);
                  animateColumns();
                }
              });
            }
          });
        }, 200);
      }
      setLoadingCounter(counter);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const animateColumns = () => {
    gsap.fromTo(".artist",
      { opacity: 0, y: 20 },
      { opacity: (i, el) => el.classList.contains('active') ? 1 : 0.3, y: 0, duration: 0.8, stagger: 0.06, ease: "power2.out", clearProps: "all" }
    );
    gsap.fromTo(".category",
      { opacity: 0, y: 20 },
      { opacity: (i, el) => el.classList.contains('active') ? 1 : 0.3, y: 0, duration: 0.8, stagger: 0.06, delay: 0.2, ease: "power2.out", clearProps: "all" }
    );
  };

  useEffect(() => {
    if (loading) return;

    soundManagerRef.current = new SoundManager();

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // Setup SplitType
    document.querySelectorAll(".featured-content h3").forEach((h3, index) => {
      const split = new SplitType(h3 as HTMLElement, { types: 'words', wordClass: 'word' });
      splitTextsRef.current[`featured-${index}`] = split;
      
      // Wrap words
      split.words?.forEach(word => {
        const wrapper = document.createElement("div");
        wrapper.className = "word-mask";
        word.parentNode?.insertBefore(wrapper, word);
        wrapper.appendChild(word);
        
        if (index !== 0) {
          gsap.set(word, { yPercent: 100, opacity: 0 });
        } else {
          gsap.set(word, { yPercent: 0, opacity: 1 });
        }
      });
    });

    // ScrollTrigger
    const fixedSection = document.querySelector(".fixed-section") as HTMLElement;
    if (fixedSection) {
      fixedSectionTop.current = fixedSection.offsetTop;
      fixedSectionHeight.current = fixedSection.offsetHeight;
    }
    
    ScrollTrigger.create({
      trigger: ".fixed-section",
      start: "top top",
      end: "bottom bottom",
      pin: ".fixed-container",
      pinSpacing: true,
      onUpdate: (self) => {
        if (isSnappingRef.current) return;
        const progress = self.progress;
        const targetSection = Math.min(SECTIONS.length - 1, Math.floor(progress * SECTIONS.length));
        
        if (targetSection !== currentSectionRef.current && !isAnimatingRef.current) {
          const nextSection = currentSectionRef.current + (targetSection > currentSectionRef.current ? 1 : -1);
          snapToSection(nextSection);
        }
        setDebugInfo(`Section: ${currentSectionRef.current}, Target: ${targetSection}, Progress: ${progress.toFixed(3)}`);
      }
    });

    ScrollTrigger.create({
      trigger: ".end-section",
      start: "top center",
      end: "bottom bottom",
      onUpdate: (self) => {
        const elsToBlur = [".footer", ".left-column", ".right-column", ".featured"];
        if (self.progress > 0.1) {
          elsToBlur.forEach(s => document.querySelector(s)?.classList.add("blur"));
          const newHeight = Math.max(0, 100 - ((self.progress - 0.1) / 0.9) * 100);
          gsap.to(".fixed-container", { height: `${newHeight}vh`, duration: 0.1, ease: "power1.out" });
          
          const moveY = (-(self.progress - 0.1) / 0.9) * 200;
          gsap.to(".header", { y: moveY * 1.5, duration: 0.1, ease: "power1.out" });
          gsap.to(".content", { y: moveY, yPercent: -50, duration: 0.1, ease: "power1.out" });
          gsap.to(".footer", { y: moveY * 0.5, duration: 0.1, ease: "power1.out" });
        } else {
          elsToBlur.forEach(s => document.querySelector(s)?.classList.remove("blur"));
          gsap.to(".fixed-container", { height: "100vh", duration: 0.1, ease: "power1.out" });
          gsap.to(".header", { y: 0, duration: 0.1, ease: "power1.out" });
          gsap.to(".content", { y: 0, yPercent: -50, duration: 0.1, ease: "power1.out" });
          gsap.to(".footer", { y: 0, duration: 0.1, ease: "power1.out" });
        }
      }
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'h') setDebugVisible(v => !v);
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [loading]);

  const snapToSection = (targetSection: number) => {
    if (targetSection < 0 || targetSection >= SECTIONS.length || targetSection === currentSectionRef.current || isAnimatingRef.current) return;
    
    isSnappingRef.current = true;
    changeSection(targetSection);
    
    const targetPosition = fixedSectionTop.current + (fixedSectionHeight.current * targetSection) / SECTIONS.length;
    lenisRef.current?.scrollTo(targetPosition, {
      duration: 0.6,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      lock: true,
      onComplete: () => { isSnappingRef.current = false; }
    });
  };

  const navigateToSection = (index: number) => {
    if (index === currentSectionRef.current || isAnimatingRef.current || isSnappingRef.current) return;
    
    if (soundManagerRef.current) {
      soundManagerRef.current.enableAudio();
      setSoundEnabled(true);
      soundManagerRef.current.play("click");
    }

    isSnappingRef.current = true;
    changeSection(index);
    
    const targetPosition = fixedSectionTop.current + (fixedSectionHeight.current * index) / SECTIONS.length;
    lenisRef.current?.scrollTo(targetPosition, {
      duration: 0.8,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      lock: true,
      onComplete: () => { isSnappingRef.current = false; }
    });
  };

  const changeSection = (newSection: number) => {
    if (newSection === currentSectionRef.current || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    const isScrollingDown = newSection > currentSectionRef.current;
    const previousSection = currentSectionRef.current;
    
    currentSectionRef.current = newSection;
    setCurrentSection(newSection);
    
    const duration = 0.64;
    const ease = "power2.inOut";

    // Text Animations
    const prevWords = splitTextsRef.current[`featured-${previousSection}`]?.words;
    if (prevWords) {
      gsap.to(prevWords, {
        yPercent: isScrollingDown ? -100 : 100, opacity: 0, duration: duration * 0.6,
        stagger: isScrollingDown ? 0.03 : -0.03, ease,
        onComplete: () => {
          gsap.set(`#featured-${previousSection}`, { visibility: "hidden" });
        }
      });
    }

    const newWords = splitTextsRef.current[`featured-${newSection}`]?.words;
    if (newWords) {
      soundManagerRef.current?.play("textChange", 250);
      gsap.set(`#featured-${newSection}`, { visibility: "visible", opacity: 1 });
      gsap.set(newWords, { yPercent: isScrollingDown ? 100 : -100, opacity: 0 });
      gsap.to(newWords, {
        yPercent: 0, opacity: 1, duration,
        stagger: isScrollingDown ? 0.05 : -0.05, ease
      });
    }

    // Background Animations
    const parallaxAmount = 5;
    document.querySelectorAll(".background-image").forEach((bg, i) => {
      bg.classList.remove("previous", "active");
      if (i === newSection) {
        if (isScrollingDown) {
          gsap.set(bg, { opacity: 1, y: 0, clipPath: "inset(100% 0 0 0)" });
          gsap.to(bg, { clipPath: "inset(0% 0 0 0)", duration, ease });
        } else {
          gsap.set(bg, { opacity: 1, y: 0, clipPath: "inset(0 0 100% 0)" });
          gsap.to(bg, { clipPath: "inset(0 0 0% 0)", duration, ease });
        }
        bg.classList.add("active");
      } else if (i === previousSection) {
        bg.classList.add("previous");
        gsap.to(bg, { y: isScrollingDown ? `${parallaxAmount}%` : `-${parallaxAmount}%`, duration, ease });
        gsap.to(bg, { opacity: 0, delay: duration * 0.5, duration: duration * 0.5, ease,
          onComplete: () => {
            bg.classList.remove("previous");
            gsap.set(bg, { y: 0 });
            isAnimatingRef.current = false;
          }
        });
      } else {
        gsap.to(bg, { opacity: 0, duration: duration * 0.3, ease });
      }
    });
  };

  const toggleSound = () => {
    if (soundManagerRef.current) {
      soundManagerRef.current.isEnabled = !soundEnabled;
      setSoundEnabled(!soundEnabled);
    }
  };

  const handleHover = () => {
    if (soundManagerRef.current?.isEnabled) {
      soundManagerRef.current.play("hover");
    }
  };

  return (
    <>
      <div 
        className="loading-overlay" 
        style={{ display: loading ? 'flex' : 'none', position: 'fixed', zIndex: 9999, top: 0, left: 0, width: '100%', height: '100%', backgroundColor: '#fff', color: '#000', alignItems: 'center', justifyContent: 'center' }}
      >
        <span className="loading-text">Loading</span>
        <span className="loading-counter">[{loadingCounter.toFixed(0).padStart(2, "0")}]</span>
      </div>

      {debugVisible && (
        <div className="debug-info" style={{ display: 'block' }}>
          {debugInfo}
        </div>
      )}

      <button 
        className={`sound-toggle ${!soundEnabled ? 'disabled' : ''}`} 
        onClick={toggleSound}
        style={{ zIndex: 1000 }}
      >
        {soundEnabled ? <Volume2 size={16} color="white" /> : <VolumeX size={16} color="white" />}
      </button>

      <div className="scroll-container">
        <div className="fixed-section" style={{ height: `${SECTIONS.length * 100}vh` }}>
          <div className="fixed-container">
            <div className="background-container">
              {SECTIONS.map((section, idx) => (
                section.video ? (
                  <video
                    key={`bg-${idx}`}
                    src={section.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className={`background-image ${idx === currentSection ? 'active' : ''}`}
                    id={`background-${idx}`}
                  />
                ) : (
                  <img
                    key={`bg-${idx}`}
                    src={section.image}
                    alt={`Background ${idx + 1}`}
                    className={`background-image ${idx === currentSection ? 'active' : ''}`}
                    id={`background-${idx}`}
                  />
                )
              ))}
            </div>

            <div className="grid-container">
              {/* <div className="header">
                <span className="header-row">The DAANIA</span>
                <span className="header-row">Process</span>
              </div> */}

              <div className="content">
                <div className="left-column">
                  {SECTIONS.map((section, idx) => (
                    <div
                      key={`artist-${idx}`}
                      id={`artist-${idx}`}
                      className={`artist ${idx === currentSection ? 'active' : ''}`}
                      onClick={() => navigateToSection(idx)}
                      onMouseEnter={handleHover}
                    >
                      {section.left}
                    </div>
                  ))}
                </div>

                <div className="featured">
                  {SECTIONS.map((section, idx) => (
                    <div
                      key={`featured-${idx}`}
                      id={`featured-${idx}`}
                      className={`featured-content ${idx === currentSection ? 'active' : ''}`}
                    >
                      <h3>{section.center}</h3>
                    </div>
                  ))}
                </div>

                <div className="right-column">
                  {SECTIONS.map((section, idx) => (
                    <div
                      key={`category-${idx}`}
                      id={`category-${idx}`}
                      className={`category ${idx === currentSection ? 'active' : ''}`}
                      onClick={() => navigateToSection(idx)}
                      onMouseEnter={handleHover}
                    >
                      {section.right}
                    </div>
                  ))}
                </div>
              </div>

              <div className="footer">
                <span className="header-row"></span>
                <span className="header-row"></span>
                <div className="progress-indicator">
                  <div className="progress-numbers">
                    <span>{(currentSection + 1).toString().padStart(2, "0")}</span>
                    <span>{SECTIONS.length}</span>
                  </div>
                  <div 
                    className="progress-fill"
                    style={{ width: `${(currentSection / (SECTIONS.length - 1)) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="end-section">
          <p className="fin">fin</p>
        </div>
      </div>
    </>
  );
}
