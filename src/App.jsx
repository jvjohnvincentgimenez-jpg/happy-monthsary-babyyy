import React, { useEffect, useRef, useState } from "react";

const reasons = [
  "You make ordinary days feel like something worth remembering.",
  "The world feels a little softer whenever I hear your voice.",
  "You have a way of making my heart feel at home.",
  "Even a small moment with you becomes my favorite part of the day.",
  "You make me want to be a kinder, braver version of myself.",
  "There is no one else I would rather laugh, dream, and grow with.",
];

function HeartIcon({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M20.8 8.7c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="5.5" width="17" height="15" rx="3" />
      <path d="M7.5 3.5v4M16.5 3.5v4M3.5 9.5h17M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01" />
    </svg>
  );
}

function App() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [reasonIndex, setReasonIndex] = useState(0);
  const [clickHearts, setClickHearts] = useState([]);
  const nextHeartId = useRef(0);
  const heartTimers = useRef(new Set());

  useEffect(() => {
    function showClickHearts(event) {
      const burst = Array.from({ length: 4 }, (_, index) => ({
        id: nextHeartId.current++,
        x: event.clientX + (Math.random() - 0.5) * 28,
        y: event.clientY + (Math.random() - 0.5) * 20,
        drift: `${(Math.random() - 0.5) * 58}px`,
        rise: `${52 + Math.random() * 38}px`,
        rotation: `${(Math.random() - 0.5) * 42}deg`,
        delay: `${index * 35}ms`,
        symbol: index % 2 === 0 ? "♥" : "♡",
      }));

      setClickHearts((hearts) => [...hearts, ...burst]);
      const timer = window.setTimeout(() => {
        setClickHearts((hearts) =>
          hearts.filter((heart) => !burst.some((particle) => particle.id === heart.id)),
        );
        heartTimers.current.delete(timer);
      }, 1100);
      heartTimers.current.add(timer);
    }

    document.addEventListener("pointerdown", showClickHearts);
    return () => {
      document.removeEventListener("pointerdown", showClickHearts);
      heartTimers.current.forEach((timer) => window.clearTimeout(timer));
      heartTimers.current.clear();
    };
  }, []);

  function showNextReason() {
    setReasonIndex((current) => (current + 1) % reasons.length);
  }

  return (
    <main className="page-shell">
      <div className="click-hearts" aria-hidden="true">
        {clickHearts.map((heart) => (
          <span
            className="click-heart"
            key={heart.id}
            style={{
              left: `${heart.x}px`,
              top: `${heart.y}px`,
              "--heart-drift": heart.drift,
              "--heart-rise": heart.rise,
              "--heart-rotation": heart.rotation,
              animationDelay: heart.delay,
            }}
          >
            {heart.symbol}
          </span>
        ))}
      </div>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#home" aria-label="Our Little Corner home">
          <span className="brand-mark">
            <HeartIcon />
          </span>
          <span>our little corner</span>
        </a>
        <div className="topbar-note">
          <span className="status-dot" />
          made with all my love
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            A LITTLE SOMETHING JUST FOR YOU
            <span className="eyebrow-line" />
          </div>
          <h1>
            Every day with you
            <br />
            is my <em>favorite.</em>
          </h1>
          <p className="hero-description">
            A tiny corner of the internet to celebrate our love, our little
            moments, and every monthsary still to come.
          </p>
          <a className="primary-button" href="#our-time">
            <HeartIcon className="button-heart" />
            Our little story
            <span aria-hidden="true">↓</span>
          </a>
          <div className="handwritten">
            <span className="handwritten-heart">♡</span>
            my person, always
          </div>
        </div>

        <div className="hero-art" aria-label="A bouquet of pink roses">
          <div className="art-glow" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <span className="floating-heart heart-one" aria-hidden="true">♥</span>
          <span className="floating-heart heart-two" aria-hidden="true">♡</span>
          <span className="floating-heart heart-three" aria-hidden="true">♥</span>
          <span className="rose rose-main" aria-hidden="true">🌹</span>
          <span className="rose rose-left" aria-hidden="true">🌹</span>
          <span className="rose rose-right" aria-hidden="true">🌹</span>
          <div className="art-caption">
            <span>for Kylie, my favorite girl</span>
            <HeartIcon />
          </div>
          <span className="art-sparkle sparkle-one" aria-hidden="true">✦</span>
          <span className="art-sparkle sparkle-two" aria-hidden="true">✧</span>
          <span className="art-sparkle sparkle-three" aria-hidden="true">✦</span>
        </div>
      </section>

      <section className="our-time section-card" id="our-time">
        <div className="section-heading">
          <div>
            <p className="section-kicker">LOOK HOW FAR WE'VE COME</p>
            <h2>Our time together</h2>
          </div>
          <div className="text-button monthsary-date">
            <CalendarIcon />
            January 8
          </div>
        </div>

        <div className="stats-layout">
          <div className="month-count">
            <span className="month-count-number">1</span>
            <span className="month-count-label">
              beautiful month
              <br />
              and counting
            </span>
            <HeartIcon className="count-heart" />
          </div>
          <div className="stats-divider" />
          <div className="countdown">
            <div className="countdown-topline">
              <span className="countdown-icon"><CalendarIcon /></span>
              <span>OUR NEXT LITTLE CELEBRATION</span>
            </div>
            <div className="countdown-number">
              31
              <span>days</span>
            </div>
            <p>
              until our next monthsary
              <span className="next-date"> · January 8</span>
            </p>
          </div>
          <div className="days-pill">
            <HeartIcon />
            <span>
              <strong>30</strong>
              <small>days of us</small>
            </span>
          </div>
        </div>
      </section>

      <section className="lower-grid">
        <article className="love-note-card">
          <div className="card-topline">
            <span className="card-icon"><HeartIcon /></span>
            <span>A NOTE FOR YOU</span>
            <span className="note-doodle" aria-hidden="true">♡</span>
          </div>
          <h2>Happy first monthsary</h2>
          <p>
            Just a few words from my heart to yours. Because you deserve to be
            reminded how very loved you are.
          </p>
          <button className="card-link" onClick={() => setLetterOpen(true)}>
            Open your letter <span aria-hidden="true">↗</span>
          </button>
          <div className="note-decoration" aria-hidden="true">♡</div>
        </article>

        <article className="reason-card">
          <div className="card-topline">
            <span className="sparkle-icon" aria-hidden="true">✦</span>
            <span>A REMINDER, JUST BECAUSE</span>
          </div>
          <div className="reason-content" aria-live="polite">
            <span className="quote-mark" aria-hidden="true">“</span>
            <p>{reasons[reasonIndex]}</p>
          </div>
          <button className="card-link" onClick={showNextReason}>
            One more reason <span aria-hidden="true">↻</span>
          </button>
          <span className="reason-flower" aria-hidden="true">✿</span>
        </article>
      </section>

      <footer className="footer">
        <span>made for you, with all my heart</span>
        <HeartIcon />
        <span>and a little bit of magic</span>
      </footer>

      {letterOpen && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLetterOpen(false);
          }}
        >
          <section
            className="modal-card letter-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="letter-modal-title"
          >
            <button
              className="modal-close"
              onClick={() => setLetterOpen(false)}
              aria-label="Close"
            >
              ×
            </button>
            <span className="letter-stamp"><HeartIcon /></span>
            <p className="section-kicker">A LITTLE NOTE FROM MY HEART</p>
            <h2 id="letter-modal-title">Happy first monthsary, babyyy kooo!! ❤️</h2>
            <div className="letter-body">
              <p>
                I just want to let you know kung gaano ako ka-thankful na ikaw
                yung girlfriend ko. Honestly, I'm really happy na I get to
                experience this kind of love with you. I appreciate you more
                than you know, especially yung mga little things na ginagawa mo
                for me.
              </p>
              <p>
                Like whenever I have a fever, you always make sure to check on
                me and ask how I'm feeling. Every time naman na lalabas ako, you
                never forget to remind me to be careful. And I also love how
                considerate you are, not just with my feelings but also sa mga
                bagay na nangyayari around us. Maybe those things seem simple
                to you, pero for me, they mean a lot. It makes me feel na
                someone genuinely cares about me, and that someone is you.
              </p>
              <p>
                You're my first girlfriend, babyy, and I want you to know na I
                don't take this relationship for granted. I'm still learning
                how to be a good boyfriend, and I know I still have a lot to
                learn, but I promise that I'll always try to understand you, be
                patient with you, and give you the love and care that you
                deserve.
              </p>
              <p>
                I don't expect us to be perfect naman. I just hope na whatever
                challenges come our way, we choose to understand each other
                instead of giving up. I want us to grow together, make more
                memories, and experience more firsts together.
              </p>
              <p>
                Thank you for being so caring, thoughtful, and considerate,
                babyy. I hope I can make you feel as loved and appreciated as
                you make me feel every day. I'm really lucky to have you.
              </p>
              <p className="letter-signoff">
                Happy first monthsary ulit, babyyy kooo!! ❤️
              </p>
            </div>
            <button className="primary-button letter-close" onClick={() => setLetterOpen(false)}>
              Sending you a hug <span aria-hidden="true">♡</span>
            </button>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
