import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const SHAYRI_DATA = [
  {
    id: 1,
    title: "Dosti Ki Roshni",
    emoji: "🌟",
    gradient: "linear-gradient(135deg, #E8A0A7 0%, #C96B74 50%, #a84050 100%)",
    lines: [
      { text: "Andheron mein jo raushni bikhraati hai,", hasAshi: false },
      { text: "Har pal meri zindagi ko chamkaati hai,", hasAshi: false },
      { text: "Woh noor, woh mehfil, woh meri jaan —", hasAshi: false },
      { text: "Meri pyaari ", hasAshi: true, after: ", meri pehchaan." },
    ],
    isLight: true,
  },
  {
    id: 2,
    title: "Mera Dil, Meri ASHI",
    emoji: "💖",
    gradient: "linear-gradient(135deg, #6A1D2A 0%, #4a0f1b 50%, #3A0F1B 100%)",
    lines: [
      { text: "Dil ke kone mein ek naam hai basa,", hasAshi: false },
      { text: "Jo har dua mein mera saath hai raha,", hasAshi: false },
      { text: "Mohabbat ki tasveer, dosti ka raazdaar —", hasAshi: false },
      {
        text: "Meri sab se pyaari ",
        hasAshi: true,
        after: ", mera sar ka taar.",
      },
    ],
    isLight: false,
  },
  {
    id: 3,
    title: "Haseen Yaadein",
    emoji: "🌸",
    gradient: "linear-gradient(135deg, #6B3A86 0%, #4e2464 50%, #3A1B4B 100%)",
    lines: [
      { text: "Yaadein teri jab bhi aati hain paas,", hasAshi: false },
      { text: "Dil mein khilti hain gulaab ki aas,", hasAshi: false },
      { text: "Har lamha tera hai dil ki daulat —", hasAshi: false },
      { text: "", hasAshi: true, after: ", teri dosti hai meri qismat." },
    ],
    isLight: false,
  },
  {
    id: 4,
    title: "Dil Ki Baat",
    emoji: "💝",
    gradient: "linear-gradient(135deg, #4A0F1E 0%, #380a18 50%, #2A0812 100%)",
    lines: [
      { text: "Lafzon mein kahan samaa sakti hai baat,", hasAshi: false },
      { text: "Jo dil mein hai woh hai din aur raat,", hasAshi: false },
      { text: "Tujhe kehna tha itna, sun meri jaan —", hasAshi: false },
      { text: "", hasAshi: true, after: ", tu hai meri duniya, mera armaan." },
    ],
    isLight: false,
  },
  {
    id: 5,
    title: "Pyaar Ka Rishta",
    emoji: "🫶",
    gradient: "linear-gradient(135deg, #d4698a 0%, #b84060 50%, #922045 100%)",
    lines: [
      { text: "Rishte toh bahut hain is duniya mein,", hasAshi: false },
      { text: "Par ek rishta hai dil ki gehraai mein,", hasAshi: false },
      { text: "Na khoon ka, na rivaaj ka bandhan yeh —", hasAshi: false },
      { text: "", hasAshi: true, after: " aur mera ruh ka milan yeh." },
    ],
    isLight: false,
  },
  {
    id: 6,
    title: "Zindagi Ki Khushboo",
    emoji: "🌹",
    gradient: "linear-gradient(135deg, #5a2060 0%, #3d1245 50%, #2a0d32 100%)",
    lines: [
      { text: "Baagbon ki khushboo se bhi pyaari hai tu,", hasAshi: false },
      { text: "Saawan ki pehli baarish se nyaari hai tu,", hasAshi: false },
      {
        text: "Zindagi bejaan thi jab tak na tha tera saath —",
        hasAshi: false,
      },
      { text: "", hasAshi: true, after: ", tu hai meri khushboo, mera josh." },
    ],
    isLight: false,
  },
  {
    id: 7,
    title: "Aankhon Ka Tara",
    emoji: "⭐",
    gradient: "linear-gradient(135deg, #8b2252 0%, #6a1a40 50%, #4a0f2e 100%)",
    lines: [
      { text: "Raat ke aasmaan mein jo sitaara chamkta hai,", hasAshi: false },
      { text: "Woh mujhe teri yaad dilaata rehta hai,", hasAshi: false },
      { text: "Tu hai aankhon ki roshni, dil ki taraash —", hasAshi: false },
      { text: "Meri ", hasAshi: true, after: ", tu hai meri pyaari aawaaz." },
    ],
    isLight: false,
  },
  {
    id: 8,
    title: "Wafa Ki Misaal",
    emoji: "🤝",
    gradient: "linear-gradient(135deg, #3d1a5e 0%, #2a0f45 50%, #1a0830 100%)",
    lines: [
      { text: "Wafa ki misaal poochhe koi toh naam le tera,", hasAshi: false },
      {
        text: "Sachchi dosti ka matlab bata dun, hai naam tera,",
        hasAshi: false,
      },
      { text: "Har mushkil mein sath, har khushi mein bhi —", hasAshi: false },
      { text: "", hasAshi: true, after: " jaisi dostaan milti hai kahan bhi?" },
    ],
    isLight: false,
  },
  {
    id: 9,
    title: "Dua Meri",
    emoji: "🤲",
    gradient: "linear-gradient(135deg, #c0506a 0%, #9a3050 50%, #7a1838 100%)",
    lines: [
      { text: "Har roz uthke teri dua karta hoon main,", hasAshi: false },
      {
        text: "Khuda se teri khushi ki guzaarish karta hoon main,",
        hasAshi: false,
      },
      { text: "Jab tak yeh saansein hain, yeh dil hai mera —", hasAshi: false },
      {
        text: "",
        hasAshi: true,
        after: ", tu zinda rahe, khush rahe — yahi dua mera.",
      },
    ],
    isLight: false,
  },
  {
    id: 10,
    title: "Hamesha Saath",
    emoji: "♾️",
    gradient: "linear-gradient(135deg, #7a2040 0%, #5a1530 50%, #3a0a20 100%)",
    lines: [
      {
        text: "Duniya chahe badal jaaye, waqt chahe guzar jaaye,",
        hasAshi: false,
      },
      { text: "Teri aur meri dosti ka silsila na toot paaye,", hasAshi: false },
      {
        text: "Har janam mein, har pal mein, bas ek khwaahish hai —",
        hasAshi: false,
      },
      {
        text: "",
        hasAshi: true,
        after: ", hamesha saath raho — yahi meri tamannaa.",
      },
    ],
    isLight: false,
  },
];

const CARDS_PER_PAGE = 4;

type ShayriLine = {
  text: string;
  hasAshi: boolean;
  after?: string;
};

type ShayriItem = (typeof SHAYRI_DATA)[0];

function FloatingHeart({
  style,
  delay,
  size,
  char,
}: {
  style: React.CSSProperties;
  delay: number;
  size: number;
  char: string;
}) {
  return (
    <span
      style={{
        position: "absolute",
        fontSize: `${size}px`,
        animationDelay: `${delay}s`,
        animationDuration: "6s",
        animationIterationCount: "infinite",
        ...style,
      }}
      className="animate-float-heart-slow pointer-events-none select-none"
    >
      {char}
    </span>
  );
}

const ASHI_STYLE: React.CSSProperties = {
  background: "linear-gradient(135deg, #D4A017, #FF6B9D)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
  fontWeight: 800,
  fontStyle: "normal",
};

function ShayriLineText({
  line,
  lineColor,
}: { line: ShayriLine; lineColor: string }) {
  if (!line.hasAshi) {
    return (
      <p
        style={{
          color: lineColor,
          fontSize: "0.9rem",
          fontStyle: "italic",
          lineHeight: 1.8,
          margin: 0,
        }}
        className="font-playfair"
      >
        {line.text}
      </p>
    );
  }
  return (
    <p
      style={{
        color: lineColor,
        fontSize: "0.9rem",
        fontStyle: "italic",
        lineHeight: 1.8,
        margin: 0,
      }}
      className="font-playfair"
    >
      {line.text}
      <span style={ASHI_STYLE}>ASHI</span>
      {line.after}
    </p>
  );
}

function ShayriCard({ card, index }: { card: ShayriItem; index: number }) {
  const titleColor = card.isLight ? "#7a1838" : "#F5D78E";
  const lineColor = card.isLight ? "#4A0F1E" : "rgba(255,245,247,0.92)";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, delay: (index % CARDS_PER_PAGE) * 0.1 }}
      className="ornate-border card-hover-lift cursor-pointer"
      data-ocid={`gallery.item.${index + 1}`}
      style={{
        background: card.gradient,
        borderRadius: "16px",
        padding: "2rem 1.5rem",
        position: "relative",
        minHeight: "280px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxShadow:
          "0 0 0 1.5px rgba(212,160,23,0.5), 0 8px 32px rgba(74,15,30,0.35)",
      }}
    >
      {/* Corner hearts */}
      <span
        style={{
          position: "absolute",
          top: "10px",
          left: "12px",
          fontSize: "16px",
          opacity: 0.7,
        }}
      >
        ❤️
      </span>
      <span
        style={{
          position: "absolute",
          top: "10px",
          right: "12px",
          fontSize: "16px",
          opacity: 0.7,
        }}
      >
        ❤️
      </span>
      <span
        style={{
          position: "absolute",
          bottom: "10px",
          left: "12px",
          fontSize: "16px",
          opacity: 0.7,
        }}
      >
        ❤️
      </span>
      <span
        style={{
          position: "absolute",
          bottom: "10px",
          right: "12px",
          fontSize: "16px",
          opacity: 0.7,
        }}
      >
        ❤️
      </span>

      {/* Top ornament */}
      <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
        <span style={{ fontSize: "22px" }}>{card.emoji}</span>
        <div
          style={{
            width: "80px",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, #D4A017, transparent)",
            margin: "6px auto",
          }}
        />
      </div>

      {/* Title */}
      <h3
        className="font-playfair"
        style={{
          color: titleColor,
          fontSize: "1.1rem",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          textAlign: "center",
          marginBottom: "1rem",
        }}
      >
        {card.title}
      </h3>

      {/* Gold divider */}
      <div
        style={{
          width: "100px",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, #D4A017, #F5D78E, #D4A017, transparent)",
          marginBottom: "1rem",
        }}
      />

      {/* Shayri lines */}
      <div style={{ textAlign: "center" }}>
        {card.lines.map((line) => (
          <ShayriLineText
            key={line.text.slice(0, 10)}
            line={line}
            lineColor={lineColor}
          />
        ))}
      </div>

      {/* Bottom ornament */}
      <div style={{ marginTop: "1rem", textAlign: "center" }}>
        <div
          style={{
            width: "80px",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, #D4A017, transparent)",
            margin: "0 auto 4px",
          }}
        />
        <span style={{ fontSize: "14px", opacity: 0.8 }}>💕</span>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const totalPages = Math.ceil(SHAYRI_DATA.length / CARDS_PER_PAGE);
  const currentCards = SHAYRI_DATA.slice(
    currentPage * CARDS_PER_PAGE,
    (currentPage + 1) * CARDS_PER_PAGE,
  );

  const changePage = (newPage: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(newPage);
      setIsTransitioning(false);
    }, 300);
  };

  const scrollToGallery = () => {
    document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNavClick = (link: string) => {
    if (link === "Poetry Gallery") scrollToGallery();
    else if (link === "About ASHI") scrollToAbout();
  };

  const handleNavMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.color = "#4B2033";
  };
  const handleNavMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.color = "#2B1B1F";
  };

  const handleShareMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "scale(1.05)";
  };
  const handleShareMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "scale(1)";
  };

  const handleCTAMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 6px 24px rgba(74,15,30,0.45)";
  };
  const handleCTAMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "0 4px 16px rgba(74,15,30,0.3)";
  };

  const handleFooterMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.color = "#F5D78E";
  };
  const handleFooterMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.color = "rgba(255,245,247,0.7)";
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Bestie Shayri for ASHI",
        text: "Beautiful friendship poetry 💕",
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied! Share it with your bestie 💕");
    }
  };

  return (
    <div style={{ fontFamily: "'Lato', sans-serif", overflowX: "hidden" }}>
      {/* STICKY HEADER */}
      <header
        data-ocid="nav.panel"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? "rgba(255,255,255,0.97)" : "#ffffff",
          boxShadow: scrolled
            ? "0 2px 20px rgba(74,15,30,0.12)"
            : "0 1px 0 rgba(74,15,30,0.08)",
          transition: "all 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "20px" }} className="animate-heartbeat">
              💛
            </span>
            <span
              className="font-dancing"
              style={{
                fontSize: "1.6rem",
                fontWeight: 700,
                color: "#4B2033",
                lineHeight: 1,
              }}
            >
              Ashi's Heartstrings
            </span>
          </div>

          <nav
            style={{ display: "flex", gap: "2rem", alignItems: "center" }}
            className="hidden md:flex"
          >
            {["Home", "Poetry Gallery", "About ASHI"].map((link) => (
              <button
                key={link}
                type="button"
                data-ocid="nav.link"
                onClick={() => handleNavClick(link)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "0.95rem",
                  color: "#2B1B1F",
                  fontWeight: 600,
                  transition: "color 0.2s",
                  padding: "4px 0",
                }}
                onMouseEnter={handleNavMouseEnter}
                onMouseLeave={handleNavMouseLeave}
              >
                {link}
              </button>
            ))}
          </nav>

          <button
            type="button"
            data-ocid="nav.primary_button"
            onClick={scrollToGallery}
            style={{
              background: "linear-gradient(135deg, #4B2033, #7a2050)",
              color: "white",
              border: "none",
              borderRadius: "999px",
              padding: "10px 24px",
              fontFamily: "'Lato', sans-serif",
              fontWeight: 700,
              fontSize: "0.9rem",
              cursor: "pointer",
              letterSpacing: "0.04em",
              boxShadow: "0 4px 16px rgba(74,15,30,0.3)",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={handleCTAMouseEnter}
            onMouseLeave={handleCTAMouseLeave}
          >
            Read Poetry 💕
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section
        className="hero-bg"
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          paddingTop: "72px",
        }}
      >
        {/* Bokeh lights */}
        {[
          {
            top: "15%",
            left: "10%",
            w: 200,
            blur: 80,
            color: "rgba(212,160,23,0.12)",
          },
          {
            top: "60%",
            right: "8%",
            w: 250,
            blur: 100,
            color: "rgba(255,90,122,0.1)",
          },
          {
            top: "30%",
            right: "20%",
            w: 150,
            blur: 60,
            color: "rgba(200,80,120,0.08)",
          },
          {
            bottom: "20%",
            left: "25%",
            w: 180,
            blur: 70,
            color: "rgba(212,160,23,0.07)",
          },
        ].map((b) => (
          <div
            key={b.color}
            style={{
              position: "absolute",
              top: b.top,
              left: b.left,
              right: b.right,
              bottom: b.bottom,
              width: b.w,
              height: b.w,
              borderRadius: "50%",
              background: b.color,
              filter: `blur(${b.blur}px)`,
              pointerEvents: "none",
            }}
          />
        ))}

        {/* Floating hearts */}
        <FloatingHeart
          style={{ top: "20%", left: "8%" }}
          delay={0}
          size={24}
          char="💖"
        />
        <FloatingHeart
          style={{ top: "40%", left: "15%" }}
          delay={1.5}
          size={18}
          char="❤️"
        />
        <FloatingHeart
          style={{ top: "70%", left: "5%" }}
          delay={0.8}
          size={20}
          char="💕"
        />
        <FloatingHeart
          style={{ top: "25%", right: "10%" }}
          delay={2}
          size={22}
          char="💗"
        />
        <FloatingHeart
          style={{ top: "55%", right: "6%" }}
          delay={0.5}
          size={16}
          char="💓"
        />
        <FloatingHeart
          style={{ top: "75%", right: "20%" }}
          delay={1.2}
          size={26}
          char="💝"
        />
        <FloatingHeart
          style={{ top: "10%", left: "40%" }}
          delay={3}
          size={14}
          char="✨"
        />
        <FloatingHeart
          style={{ top: "80%", left: "35%" }}
          delay={1.8}
          size={18}
          char="💖"
        />
        <FloatingHeart
          style={{ top: "35%", right: "35%" }}
          delay={0.3}
          size={12}
          char="🌸"
        />

        {/* Hero content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{
            position: "relative",
            zIndex: 10,
            textAlign: "center",
            padding: "3rem 2rem",
            maxWidth: "700px",
          }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            style={{ fontSize: "48px", marginBottom: "1rem" }}
          >
            💛
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-playfair"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#ffffff",
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: "1rem",
              textShadow: "0 4px 20px rgba(0,0,0,0.5)",
            }}
          >
            A Love Letter to My Bestie <br />
            <span className="ashi-name" style={{ fontSize: "1.1em" }}>
              ASHI
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="font-lato"
            style={{
              color: "rgba(255,245,247,0.85)",
              fontSize: "1.15rem",
              lineHeight: 1.7,
              maxWidth: "500px",
              margin: "0 auto 2.5rem",
            }}
          >
            Ten heartfelt shayri verses woven with love, memories, and the
            beautiful bond we share — dedicated entirely to you, my dearest{" "}
            <strong style={{ color: "#F5D78E" }}>ASHI</strong>. 🌹
          </motion.p>

          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: "spring" }}
            data-ocid="hero.primary_button"
            onClick={scrollToGallery}
            style={{
              background: "linear-gradient(135deg, #C9A45A, #D4A017, #E8C060)",
              color: "#2A0F1E",
              border: "none",
              borderRadius: "999px",
              padding: "14px 40px",
              fontFamily: "'Lato', sans-serif",
              fontWeight: 700,
              fontSize: "1.05rem",
              cursor: "pointer",
              letterSpacing: "0.06em",
              boxShadow:
                "0 8px 30px rgba(212,160,23,0.4), 0 2px 0 rgba(255,255,255,0.2) inset",
              transition: "all 0.3s ease",
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
          >
            ✨ Explore Shayri
          </motion.button>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            style={{
              marginTop: "2rem",
              fontSize: "24px",
              letterSpacing: "0.5rem",
            }}
          >
            💕 💖 💕 💖 💕
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
          style={{
            position: "absolute",
            bottom: "30px",
            left: "50%",
            transform: "translateX(-50%)",
            color: "rgba(255,245,247,0.5)",
            fontSize: "24px",
          }}
        >
          ↓
        </motion.div>
      </section>

      {/* POETRY GALLERY */}
      <section
        id="gallery"
        className="blush-bg"
        style={{ padding: "5rem 2rem", position: "relative" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
        >
          <div style={{ fontSize: "32px", marginBottom: "0.75rem" }}>
            🌸 💖 🌸
          </div>
          <h2
            className="font-playfair"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              color: "#3A1B2A",
              fontWeight: 800,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            Poetry for <span className="ashi-name">ASHI</span>
          </h2>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "1.5px",
                background: "linear-gradient(90deg, transparent, #C9A45A)",
              }}
            />
            <span style={{ fontSize: "18px" }}>💛</span>
            <div
              style={{
                width: "60px",
                height: "1.5px",
                background: "linear-gradient(90deg, #C9A45A, transparent)",
              }}
            />
          </div>
          <p
            className="font-lato"
            style={{
              color: "#6b3048",
              fontSize: "1rem",
              maxWidth: "500px",
              margin: "1rem auto 0",
            }}
          >
            Ten verses of friendship, love, and devotion — each one written from
            the heart 💕
          </p>
        </motion.div>

        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "1.75rem",
              }}
            >
              {currentCards.map((card, index) => (
                <ShayriCard key={card.id} card={card} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Pagination */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
              marginTop: "3rem",
            }}
          >
            <button
              type="button"
              data-ocid="gallery.pagination_prev"
              onClick={() => changePage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              style={{
                background:
                  currentPage === 0
                    ? "rgba(74,15,30,0.1)"
                    : "linear-gradient(135deg, #4B2033, #7a2050)",
                color: currentPage === 0 ? "#9a6070" : "white",
                border: "none",
                borderRadius: "999px",
                padding: "10px 24px",
                cursor: currentPage === 0 ? "not-allowed" : "pointer",
                fontFamily: "'Lato', sans-serif",
                fontWeight: 600,
                fontSize: "0.9rem",
                transition: "all 0.2s",
              }}
            >
              ← Previous
            </button>

            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={`page-${i + 1}`}
                  type="button"
                  data-ocid="gallery.tab"
                  onClick={() => changePage(i)}
                  style={{
                    width: i === currentPage ? "24px" : "10px",
                    height: "10px",
                    borderRadius: "999px",
                    background:
                      i === currentPage
                        ? "linear-gradient(135deg, #D4A017, #C96B74)"
                        : "rgba(74,15,30,0.2)",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    padding: 0,
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              data-ocid="gallery.pagination_next"
              onClick={() =>
                changePage(Math.min(totalPages - 1, currentPage + 1))
              }
              disabled={currentPage === totalPages - 1}
              style={{
                background:
                  currentPage === totalPages - 1
                    ? "rgba(74,15,30,0.1)"
                    : "linear-gradient(135deg, #4B2033, #7a2050)",
                color: currentPage === totalPages - 1 ? "#9a6070" : "white",
                border: "none",
                borderRadius: "999px",
                padding: "10px 24px",
                cursor:
                  currentPage === totalPages - 1 ? "not-allowed" : "pointer",
                fontFamily: "'Lato', sans-serif",
                fontWeight: 600,
                fontSize: "0.9rem",
                transition: "all 0.2s",
              }}
            >
              Next →
            </button>
          </div>

          <p
            className="font-lato"
            style={{
              textAlign: "center",
              color: "#9a6070",
              fontSize: "0.85rem",
              marginTop: "1rem",
            }}
          >
            Page {currentPage + 1} of {totalPages} · {SHAYRI_DATA.length} verses
            total
          </p>
        </div>
      </section>

      {/* FEATURE TILES */}
      <section
        style={{
          background: "linear-gradient(135deg, #3B1626 0%, #2A0F1E 100%)",
          padding: "4rem 2rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {[
            { id: "bh1", h: "💖", top: "15%", left: "5%", size: 16, delay: 0 },
            {
              id: "bh2",
              h: "💕",
              top: "30%",
              left: "21%",
              size: 24,
              delay: 0.8,
            },
            {
              id: "bh3",
              h: "❤️",
              top: "45%",
              left: "37%",
              size: 16,
              delay: 1.6,
            },
            {
              id: "bh4",
              h: "💗",
              top: "60%",
              left: "53%",
              size: 24,
              delay: 2.4,
            },
            {
              id: "bh5",
              h: "💝",
              top: "75%",
              left: "69%",
              size: 16,
              delay: 3.2,
            },
            {
              id: "bh6",
              h: "💖",
              top: "90%",
              left: "85%",
              size: 24,
              delay: 4.0,
            },
          ].map(({ id, h, top, left, size, delay }) => (
            <span
              key={id}
              style={{
                position: "absolute",
                top,
                left,
                fontSize: `${size}px`,
                opacity: 0.15,
                animationDelay: `${delay}s`,
              }}
              className="animate-float-heart-slow"
            >
              {h}
            </span>
          ))}
        </div>

        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
            position: "relative",
            zIndex: 1,
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              background:
                "linear-gradient(135deg, rgba(212,160,23,0.15), rgba(212,160,23,0.05))",
              border: "1px solid rgba(212,160,23,0.3)",
              borderRadius: "20px",
              padding: "2.5rem 2rem",
            }}
          >
            <div style={{ fontSize: "36px", marginBottom: "1rem" }}>💌</div>
            <h3
              className="font-playfair"
              style={{
                color: "#F5D78E",
                fontSize: "1.4rem",
                fontWeight: 700,
                marginBottom: "0.75rem",
              }}
            >
              Share Your Friendship Shayri
            </h3>
            <p
              className="font-lato"
              style={{
                color: "rgba(255,245,247,0.75)",
                fontSize: "0.95rem",
                lineHeight: 1.7,
                marginBottom: "1.5rem",
              }}
            >
              Every bond of friendship deserves to be celebrated with words.
              Share these verses with your own bestie and spread the love.
            </p>
            <button
              type="button"
              data-ocid="share.primary_button"
              onClick={handleShare}
              style={{
                background: "linear-gradient(135deg, #C9A45A, #D4A017)",
                color: "#2A0F1E",
                border: "none",
                borderRadius: "999px",
                padding: "12px 28px",
                fontFamily: "'Lato', sans-serif",
                fontWeight: 700,
                fontSize: "0.95rem",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={handleShareMouseEnter}
              onMouseLeave={handleShareMouseLeave}
            >
              Share Now 💫
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            style={{
              background:
                "linear-gradient(135deg, rgba(255,90,122,0.15), rgba(200,80,120,0.08))",
              border: "1px solid rgba(255,90,122,0.25)",
              borderRadius: "20px",
              padding: "2.5rem 2rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {[
              {
                id: "th1",
                h: "💖",
                right: "5%",
                top: "10%",
                size: 20,
                delay: 0,
              },
              {
                id: "th2",
                h: "💕",
                right: "13%",
                top: "28%",
                size: 26,
                delay: 0.6,
              },
              {
                id: "th3",
                h: "❤️",
                right: "21%",
                top: "46%",
                size: 32,
                delay: 1.2,
              },
              {
                id: "th4",
                h: "💗",
                right: "29%",
                top: "64%",
                size: 38,
                delay: 1.8,
              },
            ].map(({ id, h, right, top, size, delay }) => (
              <span
                key={id}
                style={{
                  position: "absolute",
                  right,
                  top,
                  fontSize: `${size}px`,
                  opacity: 0.35,
                  animationDelay: `${delay}s`,
                }}
                className="animate-float-heart-slow"
              >
                {h}
              </span>
            ))}
            <div style={{ fontSize: "36px", marginBottom: "1rem" }}>👑</div>
            <h3
              className="font-playfair"
              style={{
                color: "#FFAEC0",
                fontSize: "1.4rem",
                fontWeight: 700,
                marginBottom: "0.75rem",
              }}
            >
              Celebrate Our Friend <span style={ASHI_STYLE}>ASHI</span>
            </h3>
            <p
              className="font-lato"
              style={{
                color: "rgba(255,245,247,0.75)",
                fontSize: "0.95rem",
                lineHeight: 1.7,
                marginBottom: "1.5rem",
              }}
            >
              <span style={ASHI_STYLE}>ASHI</span> — a name that means the
              world. May every verse here make you feel as loved as you truly
              are. 🌹
            </p>
            <div style={{ fontSize: "28px", letterSpacing: "0.4rem" }}>
              💖 💕 💗 💓 💝
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT ASHI */}
      <section
        id="about"
        style={{
          background: "linear-gradient(180deg, #F6D9DE 0%, #f0c4ce 100%)",
          padding: "5rem 2rem",
          textAlign: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: "650px", margin: "0 auto" }}
        >
          <div style={{ fontSize: "48px", marginBottom: "1rem" }}>🌹</div>
          <h2
            className="font-playfair"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              color: "#3A1B2A",
              fontWeight: 800,
              marginBottom: "1.5rem",
            }}
          >
            About <span className="ashi-name">ASHI</span>
          </h2>
          <div
            style={{
              width: "80px",
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, #C9A45A, transparent)",
              margin: "0 auto 2rem",
            }}
          />
          <p
            className="font-playfair"
            style={{
              color: "#4A0F1E",
              fontSize: "1.15rem",
              lineHeight: 1.9,
              fontStyle: "italic",
              marginBottom: "1.5rem",
            }}
          >
            "Some friendships are written in the stars — destined, eternal, and
            full of grace. ASHI is that rare soul who turns ordinary days into
            golden memories and makes life feel like poetry."
          </p>
          <p
            className="font-lato"
            style={{ color: "#7a3048", fontSize: "1rem", lineHeight: 1.8 }}
          >
            These shayri verses are a small tribute to a friendship that words
            can never fully capture. Every line carries a piece of my heart —
            dedicated to you, forever. 💕
          </p>
          <div
            style={{
              marginTop: "2rem",
              fontSize: "32px",
              letterSpacing: "0.5rem",
            }}
          >
            💖 ✨ 💖
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "linear-gradient(135deg, #2A0F1E, #4B2033, #2A0F1E)",
          padding: "3rem 2rem 1.5rem",
          color: "rgba(255,245,247,0.85)",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1.5rem",
              marginBottom: "2rem",
              paddingBottom: "2rem",
              borderBottom: "1px solid rgba(212,160,23,0.2)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "20px" }}>💛</span>
              <span
                className="font-dancing"
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "#F5D78E",
                }}
              >
                Ashi's Heartstrings
              </span>
            </div>
            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              {["Poetry Gallery", "About ASHI"].map((link) => (
                <button
                  key={link}
                  type="button"
                  data-ocid="footer.link"
                  onClick={() => handleNavClick(link)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "rgba(255,245,247,0.7)",
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "0.9rem",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={handleFooterMouseEnter}
                  onMouseLeave={handleFooterMouseLeave}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <p
              className="font-lato"
              style={{
                color: "rgba(255,245,247,0.5)",
                fontSize: "0.82rem",
                margin: 0,
              }}
            >
              © {new Date().getFullYear()} Ashi's Heartstrings. Made with 💕 for
              my dearest ASHI.
            </p>
            <p
              className="font-lato"
              style={{
                color: "rgba(255,245,247,0.4)",
                fontSize: "0.8rem",
                margin: 0,
              }}
            >
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#F5D78E", textDecoration: "none" }}
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
