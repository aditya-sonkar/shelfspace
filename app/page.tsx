"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import DraggableBook from "@/components/ui/DraggableBook";

const BOOKS = [
  { isbn: "9780062315007", rotate: -18, cx: -330, cy: -130, w: 130, h: 192, delay: 0.1, dur: 4.0 },
  { isbn: "9780735211292", rotate:  -8, cx: -175, cy: -145, w: 138, h: 204, delay: 0.5, dur: 4.7 },
  { isbn: "9780593135204", rotate: -22, cx: -310, cy:   65, w: 132, h: 195, delay: 0.8, dur: 5.1 },
  { isbn: "9780316769174", rotate:  10, cx: -155, cy:  155, w: 135, h: 200, delay: 0.3, dur: 4.4 },
  { isbn: "9780525559474", rotate:  20, cx:  290, cy: -135, w: 130, h: 192, delay: 0.6, dur: 4.9 },
  { isbn: "9780441013593", rotate:  12, cx:  155, cy: -150, w: 136, h: 200, delay: 0.2, dur: 4.2 },
  { isbn: "9780743273565", rotate:  18, cx:  320, cy:   45, w: 128, h: 189, delay: 0.7, dur: 5.3 },
  { isbn: "9780345391803", rotate:   8, cx:  165, cy:  155, w: 133, h: 196, delay: 0.4, dur: 4.6 },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Prevent the browser from restoring the previous scroll position on refresh
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Transition when the user scrolls past the hero section
      setIsScrolled(window.scrollY > window.innerHeight - 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px 0px -80px 0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll(".reveal, .reveal-scale, .reveal-scale-down");
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="w-full text-white selection:bg-[#7D1920] selection:text-white overflow-x-hidden">

      {/* ═══ HERO SECTION ═══ */}
      <section className="relative min-h-screen flex flex-col overflow-hidden bg-black">

        {/* Background — fixed parallax */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=2600&auto=format&fit=crop')`,
            backgroundAttachment: "fixed",
          }}
        />

        {/* Gradient overlay — bottom only */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.15) 35%, transparent 65%)" }}
        />

        <header 
          className={`z-50 flex h-24 w-full items-center px-8 text-white ${
            isScrolled ? "fixed top-0 mix-blend-difference" : "absolute top-0 left-0 right-0"
          }`}
          style={{ textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}
        >
          {/* Left section: When scrolled, logo goes here */}
          <div className="flex-1 flex items-center z-50">
             <Link 
               href={ROUTES.HOME} 
               className={`flex flex-col group transition-all duration-500 ${isScrolled ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 pointer-events-none absolute"}`}
             >
               <span className="font-editorial-italic text-2xl md:text-3xl tracking-tight transition-opacity hover:opacity-70">shelfspace.</span>
             </Link>
          </div>
          
          {/* Centered Area */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center hero-fade-in z-40">
            {/* When NOT scrolled: Large Centered Logo */}
            <Link 
              href={ROUTES.HOME} 
              className={`flex flex-col items-center group ${
                isScrolled ? "hidden pointer-events-none absolute" : "opacity-100 scale-100"
              }`}
            >
              <span className="font-editorial-italic text-4xl md:text-5xl tracking-tight transition-opacity hover:opacity-70 drop-shadow-lg">shelfspace.</span>
            </Link>
          </div>
          
          {/* Right Navigation */}
          <nav className="flex-1 flex justify-end items-center gap-6 md:gap-8 font-serif text-sm md:text-base tracking-wide transition-all duration-500 z-50">
            <Link href="#about" className="hidden sm:block hover:opacity-70 transition-opacity hover:underline underline-offset-4 animate-slide-in-right opacity-0" style={{ animationDelay: "200ms" }}>About</Link>
            <Link href={ROUTES.LOGIN} className="hover:opacity-70 transition-opacity hover:underline underline-offset-4 animate-slide-in-right opacity-0" style={{ animationDelay: "350ms" }}>Sign In</Link>
          </nav>
        </header>

        {/* Spinning 3D Book */}
        <div className="relative z-20 flex flex-1 items-center justify-center hero-fade-in hero-delay-1 mt-16">
          <Link href={ROUTES.BOOKS} className="relative flex flex-col items-center">
            <div style={{ perspective: "1000px", perspectiveOrigin: "50% 50%" }}>
                {/* Tilt Wrapper — tilts the book right and slightly back like bymatthew.com */}
                <div style={{ width: "120px", height: "172px", transform: "rotateZ(6deg) rotateX(8deg)", transformStyle: "preserve-3d" }}>
                  <div style={{ width: "120px", height: "172px", position: "relative", transformStyle: "preserve-3d", animation: "bookSpin3D 8s linear infinite" }}>
                    {/* Front */}
                    <div style={{ position: "absolute", inset: 0, transform: "translateZ(8px)", backgroundColor: "#fcfbf9", borderRadius: "0 2px 2px 0", boxShadow: "inset -2px 0 6px rgba(0,0,0,0.15), inset 2px 0 4px rgba(255,255,255,0.8)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "20px", border: "1px solid rgba(26,26,26,0.08)", gap: "12px" }}>
                      {/* Minimalist Open Book SVG icon */}
                      <svg className="w-6 h-6 text-[#7D1920]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="font-editorial-italic text-[22px] leading-none text-[#1a1a1a] tracking-tight">shelfspace.</span>
                        <span className="font-serif text-[7px] tracking-widest uppercase text-gray-400">reading journal</span>
                      </div>
                    </div>
                    {/* Back */}
                    <div style={{ position: "absolute", inset: 0, transform: "rotateY(180deg) translateZ(8px)", backgroundColor: "#EBEAE4", borderRadius: "0 2px 2px 0", boxShadow: "inset -2px 0 6px rgba(0,0,0,0.1)" }} />
                    {/* Spine */}
                    <div style={{ position: "absolute", width: "16px", height: "172px", left: "-8px", top: 0, transform: "rotateY(-90deg) translateZ(0)", backgroundColor: "#D8D3C8", display: "flex", alignItems: "center", justifyContent: "center", borderLeft: "1px solid rgba(255,255,255,0.4)" }}>
                    </div>
                    {/* Pages */}
                    <div style={{ position: "absolute", width: "16px", height: "172px", left: "52px", top: 0, transform: "rotateY(90deg) translateZ(60px)", backgroundImage: "repeating-linear-gradient(0deg, #D8D3C8 0px, #F0EBE0 1.5px, #F5F2EA 3px)", borderTop: "1px solid #CCC8BC", borderBottom: "1px solid #CCC8BC" }} />
                  </div>
                </div>
              </div>
            </Link>
          </div>

        {/* Hero Quote + CTA */}
        <div className="relative z-20 pb-12 px-6 text-center flex flex-col items-center hero-fade-in hero-delay-2">
          <h1 className="font-serif text-2xl sm:text-[32px] text-white font-normal leading-tight tracking-normal max-w-2xl text-shadow-md px-4">
            To live a life worth dreaming. <br />
            To think a thought worth feeling.
          </h1>
          <div className="mt-8">
            <Link href={ROUTES.REGISTER} className="inline-flex items-center justify-center bg-[#7D1920] text-white font-serif text-[17px] px-8 py-3 rounded-[20px] shadow-lg hover:bg-[#601217] transition-colors">
              Learn More
            </Link>
          </div>
        </div>

      </section>

      {/* ═══ THE METHOD / PHILOSOPHY SECTION (Light) ═══ */}
      <section className="bg-[#fcfbf9] text-[#1a1a1a] py-36 px-8 md:px-12 lg:px-16 border-b border-[#1a1a1a]/10 relative overflow-hidden">
        <div className="w-full">
          <p className="font-serif text-[10px] tracking-[0.4em] uppercase text-[#7D1920] text-center mb-4 reveal">The Philosophy</p>
          <h2 className="font-serif text-5xl sm:text-6xl font-light text-center leading-tight tracking-tight mb-28 reveal">
            How ShelfSpace Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-b border-[#1a1a1a]/10">
            {[
              {
                num: "01 / LOG",
                title: "Log with Intention",
                desc: "Search millions of volumes or build your own custom editions. Record what you've read, your current pages, and ratings in a clean, minimalist log."
              },
              {
                num: "02 / REFLECT",
                title: "Reflect in Silence",
                desc: "Add personal reflections, private summaries, and star ratings. Cultivate a deeper relationship with the ideas you consume."
              },
              {
                num: "03 / STYLE",
                title: "Style Your Library",
                desc: "Organize your collection into styled shelves. Showcase your aesthetic, share them with friends, or keep them as a private collection."
              }
            ].map((step, idx) => (
              <div 
                key={step.title} 
                className={`reveal p-10 md:p-14 flex flex-col items-center text-center ${
                  idx !== 2 ? 'md:border-r border-[#1a1a1a]/10' : ''
                } ${
                  idx !== 2 ? 'border-b md:border-b-0 border-[#1a1a1a]/10' : ''
                }`}
              >
                <span className="font-serif text-xs text-[#7D1920] tracking-widest mb-6 block font-light">{step.num}</span>
                <h3 className="font-editorial-italic text-3xl text-[#1a1a1a] mb-6">{step.title}</h3>
                <p className="font-serif text-sm sm:text-[15px] text-[#1a1a1a]/60 leading-relaxed max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BOOK COVERS SECTION (Dark) ═══ */}
      <section
        className="bg-[#000] text-white"
        style={{ position: "relative", overflow: "hidden", paddingBottom: "60px" }}
      >
        <div className="text-center pt-20 pb-4" style={{ userSelect: "none", position: "relative", zIndex: 20 }}>
          <p className="font-serif text-[11px] tracking-[0.4em] uppercase text-[#7D1920] mb-4">Millions of titles</p>
          <h2 className="font-serif text-5xl font-light leading-[1.1] mb-3">
            Every book you&apos;ve ever loved,
          </h2>
          <p className="font-serif text-base text-white/40">in one place.</p>
        </div>
        <div style={{ position: "relative", width: "100%", height: "560px" }}>
          
          {/* Central Personal Book Manager Message */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "300px",
              transform: "translate(-50%, -50%)",
              zIndex: 5,
              width: "320px",
              textAlign: "center",
              userSelect: "none",
              pointerEvents: "none",
            }}
          >
            <h3 className="font-serif text-3xl font-light text-white/90 mb-4">
              Your Personal <br /> Book Manager
            </h3>
            <p className="font-serif text-sm text-white/50 leading-relaxed">
              Track what you read, curate your shelves, and bring your entire reading journey into one beautifully organized space.
            </p>
          </div>

          {BOOKS.map((book, i) => (
            <DraggableBook
              key={book.isbn}
              isbn={book.isbn}
              initialLeft={`calc(50% + ${book.cx - book.w / 2}px)`}
              initialTop={300 + book.cy - book.h / 2}
              rotate={book.rotate}
              width={book.w}
              height={book.h}
              delay={book.delay}
              dur={book.dur}
              zIndex={i + 10} // Higher z-index than the text
              className={Math.abs(book.cx) > 200 ? "opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto transition-opacity duration-500" : Math.abs(book.cx) > 160 ? "opacity-0 pointer-events-none sm:opacity-100 sm:pointer-events-auto transition-opacity duration-500" : ""}
            />
          ))}
        </div>
      </section>

      {/* ═══ FEATURES SECTION / Why ShelfSpace Collage (Light) ═══ */}
      <section id="about" className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden bg-[#f5efea] text-[#1a1a1a] py-32 px-6 border-b border-[#1a1a1a]/10">
        
        {/* Collage Images */}
        {/* Left image */}
        <div className="absolute top-[22%] left-[4%] hidden lg:block z-10 w-[140px] h-[190px]">
          <div className="reveal-scale-down w-full h-full" style={{ transitionDelay: "100ms" }}>
            <div 
              className="w-full h-full border border-black/10 p-2 bg-white shadow-md animate-image-float opacity-80 pointer-events-none select-none"
              style={{ "--rot": "-5deg", animationDelay: "0s" } as React.CSSProperties}
            >
              <img
                src="https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=400&auto=format&fit=crop"
                alt="editorial book stack"
                className="w-full h-full object-cover grayscale-[30%]"
              />
            </div>
          </div>
        </div>

        {/* Right image */}
        <div className="absolute top-[18%] right-[6%] hidden lg:block z-10 w-[150px] h-[200px]">
          <div className="reveal-scale-down w-full h-full" style={{ transitionDelay: "300ms" }}>
            <div 
              className="w-full h-full border border-black/10 p-2 bg-white shadow-md animate-image-float opacity-80 pointer-events-none select-none"
              style={{ "--rot": "8deg", animationDelay: "1.5s" } as React.CSSProperties}
            >
              <img
                src="https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=400&auto=format&fit=crop"
                alt="editorial lifestyle reading"
                className="w-full h-full object-cover grayscale-[20%]"
              />
            </div>
          </div>
        </div>

        {/* Bottom Left Collage (Cake + Overlapping Person + Scribble) */}
        <div className="absolute bottom-[8%] left-[8%] hidden md:block z-10 w-[240px] h-[280px]">
          <div className="reveal-scale-down w-full h-full" style={{ transitionDelay: "200ms" }}>
            <div className="relative w-full h-full">
              {/* Main vertical card (Cake) */}
              <div 
                className="absolute top-0 left-0 w-[170px] h-[230px] border border-black/10 p-2 bg-[#fcfbf9] shadow-md animate-image-float select-none"
                style={{ "--rot": "-2deg", animationDelay: "0.7s" } as React.CSSProperties}
              >
                <img
                  src="https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=400&auto=format&fit=crop"
                  alt="strawberry cake"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Overlapping horizontal card (Person) */}
              <div 
                className="absolute bottom-[30px] left-[70px] w-[150px] h-[105px] border border-black/10 p-1.5 bg-[#fcfbf9] shadow-lg z-20 animate-image-float select-none"
                style={{ "--rot": "4deg", animationDelay: "2.2s" } as React.CSSProperties}
              >
                <img
                  src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400&auto=format&fit=crop"
                  alt="editorial portrait"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Handwriting overlay: "to live a life worth dreaming" */}
              <div className="absolute top-[-35px] left-[-20px] z-30 pointer-events-none select-none text-[#7D1920] font-signature text-6xl tracking-wide w-[280px] text-center rotate-[-8deg] leading-none">
                to live a life worth dreaming
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Right Image */}
        <div className="absolute bottom-[6%] right-[10%] hidden md:block z-10 w-[130px] h-[180px]">
          <div className="reveal-scale-down w-full h-full" style={{ transitionDelay: "400ms" }}>
            <div 
              className="w-full h-full border border-black/10 p-2 bg-white shadow-md animate-image-float opacity-80 pointer-events-none select-none"
              style={{ "--rot": "3deg", animationDelay: "1.1s" } as React.CSSProperties}
            >
              <img
                src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=400&auto=format&fit=crop"
                alt="editorial fashion reading"
                className="w-full h-full object-cover grayscale-[10%]"
              />
            </div>
          </div>
        </div>

        {/* Features Content Area */}
        <div className="flex flex-col justify-center items-center px-6 text-center z-20 relative select-none">
          <div className="relative">
            {/* Scribble "shelfspace." background overlay */}
            <div className="absolute top-[-30px] left-[50%] -translate-x-[65%] font-signature text-[#7D1920] text-7xl tracking-wider select-none rotate-[-12deg] z-10">
              shelfspace.
            </div>
            
            <h2 className="font-serif text-5xl sm:text-7xl text-[#1a1a1a] font-normal leading-[1.05] tracking-tight max-w-4xl relative z-20">
              Your reading life, <br />
              beautifully organized.
            </h2>
          </div>

          <p className="font-serif text-[15px] sm:text-base text-[#1a1a1a]/80 max-w-xl mt-8 leading-relaxed font-light">
            Presenting a novel way to curate your shelves, shelfspace covers topics ranging from reading tracking and library management to discovery and collection sharing.
          </p>

          <div className="mt-10">
            <Link href={ROUTES.REGISTER} className="inline-flex items-center justify-center bg-[#7D1920] text-white font-serif text-[15px] tracking-wide px-8 py-3 rounded-full shadow-md hover:bg-[#601217] transition-all duration-300">
              Explore library
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ CURATED COLLECTIONS SECTION (Dark) ═══ */}
      <section className="bg-[#0c0c0c] text-white py-36 px-8 md:px-12 lg:px-16 relative overflow-hidden">
        <div className="w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
            <div className="max-w-xl">
              <p className="font-serif text-[10px] tracking-[0.4em] uppercase text-[#7D1920] mb-4 reveal">Volume I — Curations</p>
              <h2 className="font-serif text-5xl sm:text-6xl font-light leading-tight tracking-tight reveal">
                Curated shelves, <br />built by readers.
              </h2>
            </div>
            <p className="font-serif text-sm sm:text-base text-white/50 max-w-sm leading-relaxed reveal">
              Explore user-curated shelves designed around moods, eras, and personal reflections. More than categories—these are digital bookshelves styled with intention.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-16">
            {[
              {
                title: "Aesthetics of Solitude",
                books: ["The Stranger", "No Longer Human", "Meditations"],
                desc: "A compilation of philosophical texts and novels exploring isolation, existentialism, and deep introspection."
              },
              {
                title: "Midnight Reflections",
                books: ["Kafka on the Shore", "Invisible Cities", "The Midnight Library"],
                desc: "Dreamlike narratives that blur the line between reality and imagination. Best read under a single warm lamp."
              },
              {
                title: "Whispers of the Past",
                books: ["The Great Gatsby", "Stoner", "A Picture of Dorian Gray"],
                desc: "Tragic classics and quiet masterpieces that capture the fleeting nature of time and the weight of legacy."
              }
            ].map((shelf, idx) => (
              <div key={shelf.title} className="reveal flex flex-col justify-between h-full group">
                <div>
                  <h3 className="font-editorial-italic text-3xl text-white/95 mb-6 group-hover:text-[#7D1920] transition-colors duration-300">
                    {shelf.title}
                  </h3>
                  <p className="font-serif text-sm text-white/40 leading-relaxed mb-10">{shelf.desc}</p>
                </div>
                <div className="border-t border-white/5 pt-6">
                  <span className="font-serif text-[10px] tracking-[0.2em] uppercase text-[#7D1920] block mb-3">Featured Titles</span>
                  <ul className="flex flex-col gap-1.5">
                    {shelf.books.map(b => (
                      <li key={b} className="font-serif text-sm text-white/70 italic hover:text-white transition-colors cursor-pointer">{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-[#f5efea] text-[#1a1a1a] py-24 px-8 md:px-12 lg:px-16 border-t border-[#1a1a1a]/10">
        <div className="w-full">
          {/* Top section with columns */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20 text-left">
            <div className="flex flex-col gap-4">
              <span className="font-signature text-4xl text-[#7D1920]">shelfspace.</span>
              <p className="font-serif text-xs text-[#1a1a1a]/60 leading-relaxed max-w-[200px]">
                A digital reading journal for the modern collector of thoughts and stories.
              </p>
            </div>
            
            <div>
              <span className="font-serif text-[10px] tracking-[0.2em] uppercase text-[#7D1920] block mb-6 font-medium">Navigation</span>
              <ul className="flex flex-col gap-3 font-serif text-sm text-[#1a1a1a]/70">
                <li><Link href="#about" className="hover:text-[#1a1a1a] hover:underline underline-offset-4">About</Link></li>
                <li><Link href={ROUTES.LOGIN} className="hover:text-[#1a1a1a] hover:underline underline-offset-4">Sign In</Link></li>
                <li><Link href={ROUTES.REGISTER} className="hover:text-[#1a1a1a] hover:underline underline-offset-4">Register</Link></li>
              </ul>
            </div>

            <div>
              <span className="font-serif text-[10px] tracking-[0.2em] uppercase text-[#7D1920] block mb-6 font-medium">Discover</span>
              <ul className="flex flex-col gap-3 font-serif text-sm text-[#1a1a1a]/70">
                <li className="cursor-pointer hover:text-[#1a1a1a] hover:underline underline-offset-4">Latest Additions</li>
                <li className="cursor-pointer hover:text-[#1a1a1a] hover:underline underline-offset-4">Popular Shelves</li>
                <li className="cursor-pointer hover:text-[#1a1a1a] hover:underline underline-offset-4">Community Logs</li>
              </ul>
            </div>

            <div>
              <span className="font-serif text-[10px] tracking-[0.2em] uppercase text-[#7D1920] block mb-6 font-medium">Philosophy</span>
              <ul className="flex flex-col gap-3 font-serif text-sm text-[#1a1a1a]/70">
                <li className="italic">I. Log with Intention</li>
                <li className="italic">II. Reflect in Silence</li>
                <li className="italic">III. Style Your Library</li>
              </ul>
            </div>

            <div>
              <span className="font-serif text-[10px] tracking-[0.2em] uppercase text-[#7D1920] block mb-6 font-medium">Collections</span>
              <ul className="flex flex-col gap-3 font-serif text-sm text-[#1a1a1a]/70">
                <li className="cursor-pointer hover:text-[#1a1a1a] hover:underline underline-offset-4">Aesthetics of Solitude</li>
                <li className="cursor-pointer hover:text-[#1a1a1a] hover:underline underline-offset-4">Midnight Reflections</li>
                <li className="cursor-pointer hover:text-[#1a1a1a] hover:underline underline-offset-4">Whispers of the Past</li>
              </ul>
            </div>
          </div>

          {/* Large Watermark Logo */}
          <div className="border-t border-[#1a1a1a]/10 pt-16 flex flex-col md:flex-row justify-between items-center gap-8">
            <span className="font-editorial-italic text-[6vw] md:text-[5vw] leading-none text-[#1a1a1a]/5 tracking-tighter select-none">
              shelfspace.
            </span>
            <div className="flex flex-col items-center md:items-end gap-2">
              <span className="font-serif text-[10px] tracking-[0.15em] uppercase text-[#1a1a1a]/40">
                © {new Date().getFullYear()} ShelfSpace. All rights reserved.
              </span>
              <span className="font-serif text-[9px] text-[#1a1a1a]/30 italic">
                Designed for those who dream in pages.
              </span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}