import { useState, useEffect, useRef, useCallback } from "react";

// ─── DEFAULT CONTENT (fully editable via admin) ────────────────────────────
const DEFAULT_CONTENT = {
  adminPassword: "iloveyou",
  theme: {
    primary: "#FF91AF",
    secondary: "#87CEEB",
    accent: "#FFB7C5",
    bg1: "#FFF0F5",
    bg2: "#E8F4FD",
    font: "Pacifico",
    bodyFont: "Nunito",
  },
  welcome: {
    title: "Hey Princess ❤️",
    subtitle: "I made something special just for you...",
    buttonText: "Open Your Surprise 🎁",
    emoji: "🌸",
  },
  apologyLetter: {
    title: "A Letter From My Heart 💌",
    content: `My dearest love,

I've been sitting here trying to find the perfect words to say how truly sorry I am. Words feel so small compared to how big my heart feels when I think of you.

I messed up. I know that. And you deserved so much better from me. You always do.

You are the most beautiful, kind, and wonderful person in my entire world — and the thought of having hurt you breaks my heart into a million little pieces. 💔

I am so deeply sorry. Not just because I want things to be okay between us, but because YOU matter to me more than anything. Your happiness matters. Your heart matters.

Every moment with you is a gift. Every smile you give me is something I treasure. And I promise — I promise with everything I have — to do better. To be better. For you.

You are my favorite person. My sunshine. My home. And I would do anything to see you smile again.

Will you give me the chance to make it right? 🥺`,
    buttonText: "Continue 💕",
  },
  questions: [
    {
      id: 1,
      question: "Are you still angry at me? 🥺",
      yesText: "Yes 😤",
      noText: "No 😊",
      yesResponse: "Okay okay, I understand... 🥺\nBut please keep reading, I promise it gets better 💕",
      noResponse: "Yayyy! That makes me SO happy! ❤️",
      noLeadsNext: false,
      yesLeadsNext: true,
    },
    {
      id: 2,
      question: "Do you miss me even a little? 🥺",
      yesText: "Yes 🥺",
      noText: "Nope 😒",
      yesResponse: "I KNEW IT! I miss you sooo much too! 💕✨",
      noResponse: "Not even a tiny bit? 😢\nOkay fine, but I miss you tons...",
      noLeadsNext: true,
      yesLeadsNext: false,
    },
    {
      id: 3,
      question: "Can I make it up to you? 🙏",
      yesText: "Maybe... 💭",
      noText: "Absolutely not 😤",
      yesResponse: "YES! I'll make everything so special for you! ✨🌸",
      noResponse: "Please? I'll be on my best behavior 🥺👉👈",
      noLeadsNext: true,
      yesLeadsNext: false,
    },
    {
      id: 4,
      question: "Do you still smile when you think about us? 😊",
      yesText: "Sometimes 😊",
      noText: "Nah 😐",
      yesResponse: "That smile is my entire world! 🌍❤️",
      noResponse: "We have SO many good memories though! 🥺 Remember...?",
      noLeadsNext: true,
      yesLeadsNext: false,
    },
    {
      id: 5,
      question: "Will you forgive me? 🥺❤️",
      yesText: "Yes ❤️",
      noText: "Hmm... 🤔",
      yesResponse: "THANK YOU THANK YOU THANK YOU! You are the most amazing person EVER! 🎉💕✨",
      noResponse: "Just a little bit? Even 1%? 🥺",
      noLeadsNext: true,
      yesLeadsNext: false,
      onlyYesAllowed: true,
    },
    {
      id: 6,
      question: "Can I keep loving you forever? 💕",
      yesText: "Forever & ever 💍",
      noText: "Umm...",
      yesResponse: "You just made me the happiest person alive! 🎊💕",
      noResponse: "Too long? How about just... always? 🥺",
      noLeadsNext: true,
      yesLeadsNext: false,
      onlyYesAllowed: true,
    },
  ],
  memories: {
    title: "Our Beautiful Memories 📸",
    subtitle: "Every moment with you is priceless...",
    items: [
      { id: 1, type: "note", content: "The first time you laughed at my terrible jokes ✨", emoji: "😂" },
      { id: 2, type: "note", content: "Late night conversations that felt like magic 🌙", emoji: "💫" },
      { id: 3, type: "note", content: "When you look at me like I'm your whole world 🥺", emoji: "❤️" },
      { id: 4, type: "note", content: "Every small moment that made us, US 🌸", emoji: "🌸" },
      { id: 5, type: "note", content: "Your smile — my favorite thing in the universe 💕", emoji: "😊" },
      { id: 6, type: "note", content: "All the inside jokes only we understand 🤭", emoji: "🤭" },
    ],
  },
  loveLetter: {
    title: "One Last Thing... 💌",
    content: `My love,

If I could go back in time, I would choose you again. And again. And again.

You are not just my girlfriend — you are my best friend, my safe place, my favorite adventure, and my greatest blessing.

Every single day with you is a gift I don't take for granted. Your laugh, your kindness, your beautiful heart — they are everything to me.

I know I made a mistake. But I also know that what we have is worth fighting for, worth fixing, worth every effort.

You deserve the absolute world, and I want to spend forever trying to give it to you.

Thank you for being you. Thank you for giving me a chance. Thank you for loving me.

I love you. More than words. More than anything.

Always and forever yours,
With all my heart ❤️`,
    buttonText: "One Last Hug? 🥺",
    closingText: "I Love You ❤️",
  },
  successScreen: {
    title: "You just made everything right! 🎊",
    subtitle: "I love you to the moon and back and back again... ❤️",
    emoji: "💕",
  },
};

// ─── UTILS ──────────────────────────────────────────────────────────────────
const loadContent = () => {
  try {
    const saved = localStorage.getItem("romantic_content");
    return saved ? { ...DEFAULT_CONTENT, ...JSON.parse(saved) } : DEFAULT_CONTENT;
  } catch { return DEFAULT_CONTENT; }
};

const saveContent = (content) => {
  localStorage.setItem("romantic_content", JSON.stringify(content));
};

// ─── FLOATING PARTICLES ─────────────────────────────────────────────────────
const FloatingParticles = ({ theme }) => {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    emoji: ["❤️","💕","🌸","✨","💫","🌺","💗","🌷","⭐","🦋","🌼","💖"][i % 12],
    x: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 8,
    size: 14 + Math.random() * 16,
  }));

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          left: `${p.x}%`,
          bottom: "-50px",
          fontSize: p.size,
          animation: `floatUp ${p.duration}s ${p.delay}s infinite linear`,
          opacity: 0.7,
        }}>{p.emoji}</div>
      ))}
    </div>
  );
};

// ─── CONFETTI ───────────────────────────────────────────────────────────────
const Confetti = ({ active }) => {
  if (!active) return null;
  const pieces = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: ["#FF91AF","#87CEEB","#FFB7C5","#FFD700","#FF69B4","#87CEEB","#FFA0C5"][i % 7],
    delay: Math.random() * 2,
    size: 6 + Math.random() * 8,
    rotate: Math.random() * 360,
  }));

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999, overflow: "hidden" }}>
      {pieces.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          left: `${p.x}%`,
          top: "-20px",
          width: p.size,
          height: p.size,
          background: p.color,
          borderRadius: Math.random() > 0.5 ? "50%" : "2px",
          transform: `rotate(${p.rotate}deg)`,
          animation: `confettiFall 3s ${p.delay}s ease-in forwards`,
        }} />
      ))}
    </div>
  );
};

// ─── PAGE 1: WELCOME ────────────────────────────────────────────────────────
const WelcomePage = ({ content, theme, onNext }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: `linear-gradient(135deg, ${theme.bg1} 0%, ${theme.bg2} 50%, #FFE4F0 100%)`,
      padding: "20px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Clouds */}
      {[{t:8,l:5,s:1.2},{t:15,l:70,s:0.8},{t:5,l:40,s:1},{t:20,l:85,s:0.6}].map((c,i) => (
        <div key={i} style={{
          position: "absolute",
          top: `${c.t}%`,
          left: `${c.l}%`,
          fontSize: 40 * c.s,
          animation: `cloudFloat ${6+i}s ease-in-out infinite alternate`,
          opacity: 0.6,
        }}>☁️</div>
      ))}

      <div style={{
        textAlign: "center",
        position: "relative",
        zIndex: 1,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(30px) scale(0.9)",
        transition: "all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}>
        <div style={{ fontSize: 80, marginBottom: 16, animation: "heartbeat 1.5s ease-in-out infinite" }}>
          {content.welcome.emoji}
        </div>

        <h1 style={{
          fontFamily: theme.font + ", cursive",
          fontSize: "clamp(2.5rem, 8vw, 5rem)",
          color: theme.primary,
          marginBottom: 16,
          textShadow: `0 2px 20px ${theme.primary}50`,
          lineHeight: 1.2,
        }}>{content.welcome.title}</h1>

        <p style={{
          fontFamily: theme.bodyFont + ", sans-serif",
          fontSize: "clamp(1rem, 3vw, 1.3rem)",
          color: "#888",
          marginBottom: 40,
          maxWidth: 400,
        }}>{content.welcome.subtitle}</p>

        <button onClick={onNext} style={{
          background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
          color: "white",
          border: "none",
          borderRadius: 50,
          padding: "18px 40px",
          fontSize: "1.1rem",
          fontFamily: theme.bodyFont + ", sans-serif",
          fontWeight: 700,
          cursor: "pointer",
          boxShadow: `0 8px 30px ${theme.primary}60`,
          transition: "all 0.3s ease",
          animation: "pulse 2s ease-in-out infinite",
        }}
          onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
        >{content.welcome.buttonText}</button>
      </div>
    </div>
  );
};

// ─── PAGE 2: APOLOGY LETTER ─────────────────────────────────────────────────
const ApologyPage = ({ content, theme, onNext }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: `linear-gradient(135deg, #FFF0F5 0%, #E8F4FD 100%)`,
      padding: "20px",
    }}>
      <div style={{
        maxWidth: 680,
        width: "100%",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "all 1s ease",
      }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 60, animation: "heartbeat 2s ease-in-out infinite" }}>💌</div>
          <h2 style={{
            fontFamily: theme.font + ", cursive",
            fontSize: "clamp(1.8rem, 5vw, 2.8rem)",
            color: theme.primary,
            marginTop: 8,
          }}>{content.apologyLetter.title}</h2>
        </div>

        <div style={{
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(20px)",
          borderRadius: 24,
          padding: "clamp(24px, 5vw, 48px)",
          boxShadow: `0 20px 60px ${theme.primary}20, 0 0 0 1px ${theme.primary}15`,
          border: `2px solid ${theme.accent}40`,
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute",
            top: -20, right: -20,
            fontSize: 100,
            opacity: 0.05,
          }}>❤️</div>

          <p style={{
            fontFamily: theme.bodyFont + ", sans-serif",
            fontSize: "clamp(0.95rem, 2.5vw, 1.1rem)",
            color: "#555",
            lineHeight: 1.9,
            whiteSpace: "pre-wrap",
          }}>{content.apologyLetter.content}</p>

          <div style={{ textAlign: "center", marginTop: 32 }}>
            <button onClick={onNext} style={{
              background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
              color: "white",
              border: "none",
              borderRadius: 50,
              padding: "16px 36px",
              fontSize: "1rem",
              fontFamily: theme.bodyFont + ", sans-serif",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: `0 8px 24px ${theme.primary}50`,
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
              onMouseLeave={e => e.target.style.transform = "scale(1)"}
            >{content.apologyLetter.buttonText}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── PAGE 3: QUESTIONS ───────────────────────────────────────────────────────
const QuestionsPage = ({ content, theme, onNext }) => {
  const [qIndex, setQIndex] = useState(0);
  const [response, setResponse] = useState(null);
  const [noMoved, setNoMoved] = useState(false);
  const [yesScale, setYesScale] = useState(1);
  const [noClickCount, setNoClickCount] = useState(0);
  const [visible, setVisible] = useState(true);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const questions = content.questions;
  const q = questions[qIndex];

  const handleYes = () => {
    setResponse("yes");
  };

  const handleNo = () => {
    const count = noClickCount + 1;
    setNoClickCount(count);
    setYesScale(prev => Math.min(prev + 0.15, 2));
    setNoMoved(true);
    const newX = (Math.random() - 0.5) * 200;
    const newY = (Math.random() - 0.5) * 100;
    setNoPos({ x: newX, y: newY });

    if (q.onlyYesAllowed) {
      setResponse("no");
      return;
    }

    setResponse("no");
  };

  const handleContinue = () => {
    setVisible(false);
    setTimeout(() => {
      if (qIndex < questions.length - 1) {
        setQIndex(i => i + 1);
        setResponse(null);
        setNoMoved(false);
        setYesScale(1);
        setNoClickCount(0);
        setNoPos({ x: 0, y: 0 });
        setVisible(true);
      } else {
        onNext();
      }
    }, 400);
  };

  const funnyCuteReactions = [
    "Okay but like... are you suuure? 🥺",
    "Even my plants think you should say yes 🌱",
    "The YES button is getting lonely... 😢",
    "Did you mean to click that? 🤔",
    "My heart just broke a little... 💔",
    "WAIT come back— I have snacks 🍰",
    "Okay fine but I'm pouting now 🥺",
  ];

  const noResponseText = response === "no"
    ? (q.onlyYesAllowed
        ? funnyCuteReactions[Math.min(noClickCount - 1, funnyCuteReactions.length - 1)]
        : q.noResponse)
    : q.yesResponse;

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: `linear-gradient(135deg, #FFF0F5 0%, #E8F4FD 100%)`,
      padding: "20px",
    }}>
      <div style={{
        maxWidth: 560,
        width: "100%",
        textAlign: "center",
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(0.95)",
        transition: "all 0.4s ease",
      }}>
        <div style={{ fontSize: 20, color: "#aaa", marginBottom: 16, fontFamily: theme.bodyFont + ", sans-serif" }}>
          {qIndex + 1} / {questions.length}
        </div>

        {!response ? (
          <div>
            <div style={{
              background: "rgba(255,255,255,0.8)",
              backdropFilter: "blur(20px)",
              borderRadius: 24,
              padding: "40px 32px",
              boxShadow: `0 20px 60px ${theme.primary}20`,
              border: `2px solid ${theme.accent}40`,
              marginBottom: 32,
            }}>
              <div style={{ fontSize: 60, marginBottom: 16 }}>🥺</div>
              <h3 style={{
                fontFamily: theme.font + ", cursive",
                fontSize: "clamp(1.4rem, 4vw, 2rem)",
                color: "#555",
                lineHeight: 1.4,
              }}>{q.question}</h3>
            </div>

            <div style={{ display: "flex", gap: 16, justifyContent: "center", alignItems: "center", position: "relative", minHeight: 80 }}>
              <button onClick={handleYes} style={{
                background: `linear-gradient(135deg, ${theme.primary}, #FF6B9D)`,
                color: "white",
                border: "none",
                borderRadius: 50,
                padding: "16px 32px",
                fontSize: `${1 * yesScale}rem`,
                fontFamily: theme.bodyFont + ", sans-serif",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: `0 8px 24px ${theme.primary}50`,
                transform: `scale(${yesScale})`,
                transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}>{q.yesText}</button>

              {!q.onlyYesAllowed && (
                <button onClick={handleNo} style={{
                  background: "rgba(255,255,255,0.9)",
                  color: "#aaa",
                  border: "2px solid #ddd",
                  borderRadius: 50,
                  padding: "14px 28px",
                  fontSize: "0.9rem",
                  fontFamily: theme.bodyFont + ", sans-serif",
                  fontWeight: 600,
                  cursor: "pointer",
                  transform: noMoved ? `translate(${noPos.x}px, ${noPos.y}px)` : "none",
                  transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  position: noMoved ? "relative" : "static",
                }}>{q.noText}</button>
              )}

              {q.onlyYesAllowed && noClickCount > 0 && (
                <button onClick={handleNo} style={{
                  background: "rgba(255,255,255,0.7)",
                  color: "#ccc",
                  border: "2px dashed #eee",
                  borderRadius: 50,
                  padding: "10px 20px",
                  fontSize: "0.75rem",
                  fontFamily: theme.bodyFont + ", sans-serif",
                  cursor: "pointer",
                  transform: `translate(${noPos.x}px, ${noPos.y}px)`,
                  transition: "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  position: "relative",
                }}>{q.noText}</button>
              )}
            </div>
          </div>
        ) : (
          <div style={{
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(20px)",
            borderRadius: 24,
            padding: "40px 32px",
            boxShadow: `0 20px 60px ${theme.primary}20`,
            border: `2px solid ${theme.accent}40`,
          }}>
            <div style={{ fontSize: 60, marginBottom: 16, animation: "heartbeat 1s ease-in-out infinite" }}>
              {response === "yes" ? "🎉" : "🥺"}
            </div>
            <p style={{
              fontFamily: theme.bodyFont + ", sans-serif",
              fontSize: "clamp(1rem, 3vw, 1.25rem)",
              color: "#555",
              lineHeight: 1.7,
              whiteSpace: "pre-wrap",
              marginBottom: 28,
            }}>{response === "yes" ? q.yesResponse : noResponseText}</p>

            <button onClick={response === "yes" ? handleContinue : (q.onlyYesAllowed ? null : handleContinue)} style={{
              background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
              color: "white",
              border: "none",
              borderRadius: 50,
              padding: "14px 32px",
              fontSize: "1rem",
              fontFamily: theme.bodyFont + ", sans-serif",
              fontWeight: 700,
              cursor: response === "no" && q.onlyYesAllowed ? "not-allowed" : "pointer",
              opacity: response === "no" && q.onlyYesAllowed ? 0.5 : 1,
              boxShadow: `0 8px 24px ${theme.primary}50`,
              transition: "all 0.3s ease",
              display: response === "no" && q.onlyYesAllowed ? "none" : "block",
              margin: "0 auto",
            }}>{response === "yes" ? (qIndex < questions.length - 1 ? "Next Question 💕" : "Keep Going 🌸") : "Try again? 🥺"}</button>

            {response === "no" && q.onlyYesAllowed && (
              <button onClick={() => { setResponse(null); }} style={{
                background: `linear-gradient(135deg, ${theme.primary}, #FF6B9D)`,
                color: "white",
                border: "none",
                borderRadius: 50,
                padding: "14px 32px",
                fontSize: "1rem",
                fontFamily: theme.bodyFont + ", sans-serif",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: `0 8px 24px ${theme.primary}50`,
                margin: "0 auto",
                display: "block",
              }}>Okay wait — YES! ❤️</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── PAGE 4: MEMORY WALL ─────────────────────────────────────────────────────
const MemoryWall = ({ content, theme, onNext }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(135deg, #FFF0F5 0%, #E8F4FD 100%)`,
      padding: "40px 20px",
    }}>
      <div style={{
        maxWidth: 800,
        margin: "0 auto",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "all 1s ease",
      }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 60 }}>📸</div>
          <h2 style={{
            fontFamily: theme.font + ", cursive",
            fontSize: "clamp(1.8rem, 5vw, 2.8rem)",
            color: theme.primary,
            marginTop: 8,
          }}>{content.memories.title}</h2>
          <p style={{ fontFamily: theme.bodyFont + ", sans-serif", color: "#999", fontSize: "1rem" }}>
            {content.memories.subtitle}
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 20,
          marginBottom: 48,
        }}>
          {content.memories.items.map((item, i) => (
            <div key={item.id} style={{
              background: "rgba(255,255,255,0.8)",
              backdropFilter: "blur(20px)",
              borderRadius: 20,
              padding: "24px 20px",
              boxShadow: `0 10px 30px ${theme.primary}15`,
              border: `2px solid ${theme.accent}30`,
              textAlign: "center",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0) rotate(0deg)" : "translateY(20px)",
              transition: `all 0.6s ease ${i * 0.1}s`,
              cursor: "default",
            }}>
              {item.type === "image" && item.url ? (
                <img src={item.url} alt={item.content} style={{ width: "100%", borderRadius: 12, marginBottom: 12 }} />
              ) : (
                <div style={{ fontSize: 40, marginBottom: 12 }}>{item.emoji || "💕"}</div>
              )}
              <p style={{
                fontFamily: theme.bodyFont + ", sans-serif",
                fontSize: "0.95rem",
                color: "#666",
                lineHeight: 1.6,
              }}>{item.content}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <button onClick={onNext} style={{
            background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
            color: "white",
            border: "none",
            borderRadius: 50,
            padding: "18px 44px",
            fontSize: "1.1rem",
            fontFamily: theme.bodyFont + ", sans-serif",
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: `0 8px 30px ${theme.primary}50`,
            transition: "all 0.3s ease",
          }}
            onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.target.style.transform = "scale(1)"}
          >One More Thing... 💌</button>
        </div>
      </div>
    </div>
  );
};

// ─── PAGE 5: LOVE LETTER / ENVELOPE ─────────────────────────────────────────
const LoveLetterPage = ({ content, theme, onNext }) => {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [typingDone, setTypingDone] = useState(false);
  const fullText = content.loveLetter.content;

  useEffect(() => {
    if (!envelopeOpen) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setTyped(fullText.slice(0, i + 1));
        i++;
      } else {
        setTypingDone(true);
        clearInterval(interval);
      }
    }, 18);
    return () => clearInterval(interval);
  }, [envelopeOpen, fullText]);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: `linear-gradient(135deg, #FFF0F5 0%, #E8F4FD 100%)`,
      padding: "40px 20px",
    }}>
      <div style={{ maxWidth: 680, width: "100%", textAlign: "center" }}>
        <h2 style={{
          fontFamily: theme.font + ", cursive",
          fontSize: "clamp(1.8rem, 5vw, 2.8rem)",
          color: theme.primary,
          marginBottom: 32,
        }}>{content.loveLetter.title}</h2>

        {!envelopeOpen ? (
          <div
            onClick={() => setEnvelopeOpen(true)}
            style={{
              cursor: "pointer",
              display: "inline-block",
              animation: "float 3s ease-in-out infinite",
            }}
          >
            <div style={{
              fontSize: 120,
              filter: `drop-shadow(0 10px 30px ${theme.primary}40)`,
              transition: "transform 0.3s ease",
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >💌</div>
            <p style={{ fontFamily: theme.bodyFont + ", sans-serif", color: "#aaa", marginTop: 16 }}>
              Tap to open 🥺
            </p>
          </div>
        ) : (
          <div style={{
            background: "rgba(255,255,255,0.85)",
            backdropFilter: "blur(24px)",
            borderRadius: 28,
            padding: "clamp(28px, 5vw, 52px)",
            boxShadow: `0 30px 80px ${theme.primary}25`,
            border: `2px solid ${theme.accent}40`,
            textAlign: "left",
            position: "relative",
            overflow: "hidden",
            animation: "slideUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}>
            <div style={{
              position: "absolute",
              top: -30, right: -30,
              fontSize: 120,
              opacity: 0.04,
            }}>💌</div>

            <p style={{
              fontFamily: theme.bodyFont + ", sans-serif",
              fontSize: "clamp(0.95rem, 2.5vw, 1.1rem)",
              color: "#555",
              lineHeight: 2,
              whiteSpace: "pre-wrap",
              minHeight: 200,
            }}>
              {typed}
              {!typingDone && <span style={{ animation: "blink 1s step-end infinite", fontWeight: "bold", color: theme.primary }}>|</span>}
            </p>

            {typingDone && (
              <div style={{ textAlign: "center", marginTop: 36 }}>
                <div style={{
                  fontFamily: theme.font + ", cursive",
                  fontSize: "clamp(2rem, 6vw, 3.5rem)",
                  color: theme.primary,
                  marginBottom: 24,
                  animation: "heartbeat 1.5s ease-in-out infinite",
                }}>{content.loveLetter.closingText}</div>

                <button onClick={onNext} style={{
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.secondary})`,
                  color: "white",
                  border: "none",
                  borderRadius: 50,
                  padding: "18px 44px",
                  fontSize: "1.1rem",
                  fontFamily: theme.bodyFont + ", sans-serif",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: `0 10px 30px ${theme.primary}60`,
                  animation: "pulse 2s ease-in-out infinite",
                }}>{content.loveLetter.buttonText}</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── PAGE 6: SUCCESS ─────────────────────────────────────────────────────────
const SuccessPage = ({ content, theme }) => {
  const [confetti, setConfetti] = useState(true);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: `linear-gradient(135deg, ${theme.primary}20 0%, ${theme.secondary}20 100%)`,
      padding: "40px 20px",
      textAlign: "center",
    }}>
      <Confetti active={confetti} />

      <div style={{ animation: "bounceIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
        <div style={{ fontSize: 100, animation: "spin 3s ease-in-out infinite alternate" }}>
          {content.successScreen.emoji}
        </div>
        <h1 style={{
          fontFamily: theme.font + ", cursive",
          fontSize: "clamp(2rem, 6vw, 4rem)",
          color: theme.primary,
          marginTop: 16,
          textShadow: `0 2px 20px ${theme.primary}50`,
        }}>{content.successScreen.title}</h1>
        <p style={{
          fontFamily: theme.bodyFont + ", sans-serif",
          fontSize: "clamp(1rem, 3vw, 1.3rem)",
          color: "#888",
          marginTop: 16,
          maxWidth: 500,
          lineHeight: 1.7,
        }}>{content.successScreen.subtitle}</p>

        <div style={{ marginTop: 40, fontSize: 40 }}>
          {"❤️💕🌸✨💫🌺❤️".split("").map((e, i) => (
            <span key={i} style={{
              display: "inline-block",
              animation: `heartbeat ${1 + i * 0.15}s ease-in-out infinite`,
              margin: "0 4px",
            }}>{e}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── ADMIN PANEL ─────────────────────────────────────────────────────────────
const AdminPanel = ({ content, onSave, onClose }) => {
  const [draft, setDraft] = useState(JSON.parse(JSON.stringify(content)));
  const [tab, setTab] = useState("theme");
  const [history, setHistory] = useState([JSON.parse(JSON.stringify(content))]);
  const [histIndex, setHistIndex] = useState(0);
  const [saved, setSaved] = useState(false);
  const [dragIdx, setDragIdx] = useState(null);

  const push = (newDraft) => {
    const next = history.slice(0, histIndex + 1);
    next.push(JSON.parse(JSON.stringify(newDraft)));
    setHistory(next);
    setHistIndex(next.length - 1);
    setDraft(newDraft);
  };

  const undo = () => {
    if (histIndex > 0) { setHistIndex(i => i - 1); setDraft(JSON.parse(JSON.stringify(history[histIndex - 1]))); }
  };
  const redo = () => {
    if (histIndex < history.length - 1) { setHistIndex(i => i + 1); setDraft(JSON.parse(JSON.stringify(history[histIndex + 1]))); }
  };

  const handleSave = () => {
    onSave(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateNested = (path, value) => {
    const keys = path.split(".");
    const nd = JSON.parse(JSON.stringify(draft));
    let obj = nd;
    for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
    obj[keys[keys.length - 1]] = value;
    push(nd);
  };

  const addQuestion = () => {
    const nd = JSON.parse(JSON.stringify(draft));
    nd.questions.push({
      id: Date.now(),
      question: "New question? 🥺",
      yesText: "Yes ❤️",
      noText: "No 😒",
      yesResponse: "Yay! 🎉",
      noResponse: "Aww 🥺",
      noLeadsNext: true,
      yesLeadsNext: false,
    });
    push(nd);
  };

  const removeQuestion = (idx) => {
    const nd = JSON.parse(JSON.stringify(draft));
    nd.questions.splice(idx, 1);
    push(nd);
  };

  const updateQuestion = (idx, key, value) => {
    const nd = JSON.parse(JSON.stringify(draft));
    nd.questions[idx][key] = value;
    push(nd);
  };

  const moveQuestion = (from, to) => {
    if (to < 0 || to >= draft.questions.length) return;
    const nd = JSON.parse(JSON.stringify(draft));
    const [q] = nd.questions.splice(from, 1);
    nd.questions.splice(to, 0, q);
    push(nd);
  };

  const addMemory = () => {
    const nd = JSON.parse(JSON.stringify(draft));
    nd.memories.items.push({ id: Date.now(), type: "note", content: "A beautiful memory ✨", emoji: "💕" });
    push(nd);
  };

  const removeMemory = (idx) => {
    const nd = JSON.parse(JSON.stringify(draft));
    nd.memories.items.splice(idx, 1);
    push(nd);
  };

  const updateMemory = (idx, key, value) => {
    const nd = JSON.parse(JSON.stringify(draft));
    nd.memories.items[idx][key] = value;
    push(nd);
  };

  const handleImageUpload = (idx, file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const nd = JSON.parse(JSON.stringify(draft));
      nd.memories.items[idx].type = "image";
      nd.memories.items[idx].url = e.target.result;
      push(nd);
    };
    reader.readAsDataURL(file);
  };

  const tabs = [
    { id: "theme", label: "🎨 Theme" },
    { id: "welcome", label: "🌸 Welcome" },
    { id: "apology", label: "💌 Apology" },
    { id: "questions", label: "🥺 Questions" },
    { id: "memories", label: "📸 Memories" },
    { id: "letter", label: "💕 Love Letter" },
    { id: "success", label: "🎊 Success" },
    { id: "security", label: "🔒 Security" },
  ];

  const inp = (value, onChange, multiline = false) => {
    const style = {
      width: "100%",
      background: "rgba(255,255,255,0.9)",
      border: "2px solid #FFD0E0",
      borderRadius: 12,
      padding: "10px 14px",
      fontFamily: "Nunito, sans-serif",
      fontSize: "0.9rem",
      color: "#555",
      outline: "none",
      boxSizing: "border-box",
      resize: multiline ? "vertical" : "none",
    };
    return multiline
      ? <textarea value={value} onChange={e => onChange(e.target.value)} rows={5} style={style} />
      : <input type="text" value={value} onChange={e => onChange(e.target.value)} style={style} />;
  };

  const label = (text) => (
    <div style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, color: "#888", fontSize: "0.8rem", marginBottom: 4, marginTop: 14, textTransform: "uppercase", letterSpacing: 1 }}>{text}</div>
  );

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 10000,
      background: "rgba(0,0,0,0.5)",
      backdropFilter: "blur(8px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 16,
    }}>
      <div style={{
        background: "#FFF5F8",
        borderRadius: 24,
        width: "100%",
        maxWidth: 860,
        maxHeight: "90vh",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 30px 80px rgba(255,100,150,0.3)",
        overflow: "hidden",
      }}>
        {/* Header */}
        <div style={{
          background: "linear-gradient(135deg, #FF91AF, #87CEEB)",
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}>
          <div style={{ fontFamily: "Pacifico, cursive", color: "white", fontSize: "1.3rem" }}>
            ✨ Admin Panel
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={undo} disabled={histIndex === 0} style={{ background: "rgba(255,255,255,0.3)", border: "none", borderRadius: 8, color: "white", padding: "6px 12px", cursor: "pointer", fontWeight: 700 }}>↩</button>
            <button onClick={redo} disabled={histIndex === history.length - 1} style={{ background: "rgba(255,255,255,0.3)", border: "none", borderRadius: 8, color: "white", padding: "6px 12px", cursor: "pointer", fontWeight: 700 }}>↪</button>
            <button onClick={handleSave} style={{
              background: saved ? "#4CAF50" : "white",
              color: saved ? "white" : "#FF91AF",
              border: "none", borderRadius: 8, padding: "6px 16px",
              fontFamily: "Nunito, sans-serif", fontWeight: 700, cursor: "pointer",
              transition: "all 0.3s",
            }}>{saved ? "✓ Saved!" : "💾 Save"}</button>
            <button onClick={onClose} style={{ background: "rgba(255,255,255,0.3)", border: "none", borderRadius: 8, color: "white", padding: "6px 12px", cursor: "pointer", fontWeight: 700, fontSize: "1.1rem" }}>✕</button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex",
          overflowX: "auto",
          gap: 4,
          padding: "12px 16px 0",
          borderBottom: "2px solid #FFE4F0",
          flexShrink: 0,
          scrollbarWidth: "none",
        }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: tab === t.id ? "linear-gradient(135deg, #FF91AF, #87CEEB)" : "transparent",
              color: tab === t.id ? "white" : "#aaa",
              border: "none",
              borderRadius: "10px 10px 0 0",
              padding: "8px 14px",
              fontFamily: "Nunito, sans-serif",
              fontWeight: 700,
              fontSize: "0.8rem",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.2s",
            }}>{t.label}</button>
          ))}
        </div>

        {/* Content */}
        <div style={{ overflowY: "auto", padding: "20px 24px", flex: 1 }}>

          {tab === "theme" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  ["Primary Color", "theme.primary"],
                  ["Secondary Color", "theme.secondary"],
                  ["Accent Color", "theme.accent"],
                  ["Background 1", "theme.bg1"],
                  ["Background 2", "theme.bg2"],
                ].map(([lbl, path]) => (
                  <div key={path}>
                    {label(lbl)}
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <input type="color" value={draft.theme[path.split(".")[1]]}
                        onChange={e => updateNested(path, e.target.value)}
                        style={{ width: 48, height: 36, border: "none", borderRadius: 8, cursor: "pointer" }} />
                      <input type="text" value={draft.theme[path.split(".")[1]]}
                        onChange={e => updateNested(path, e.target.value)}
                        style={{ flex: 1, background: "rgba(255,255,255,0.9)", border: "2px solid #FFD0E0", borderRadius: 8, padding: "6px 10px", fontFamily: "Nunito, sans-serif" }} />
                    </div>
                  </div>
                ))}
              </div>
              {label("Display Font (Google Fonts name)")}
              {inp(draft.theme.font, v => updateNested("theme.font", v))}
              {label("Body Font (Google Fonts name)")}
              {inp(draft.theme.bodyFont, v => updateNested("theme.bodyFont", v))}
              <div style={{ marginTop: 20, padding: 16, background: "rgba(255,255,255,0.6)", borderRadius: 12 }}>
                <div style={{ fontFamily: "Nunito, sans-serif", fontSize: "0.85rem", color: "#aaa" }}>
                  💡 After changing fonts, the page will reload with the new font loaded from Google Fonts.
                  <br />Popular cute options: Pacifico, Caveat, Dancing Script, Satisfy, Cookie, Kalam
                </div>
              </div>
            </div>
          )}

          {tab === "welcome" && (
            <div>
              {label("Main Title")}
              {inp(draft.welcome.title, v => updateNested("welcome.title", v))}
              {label("Subtitle")}
              {inp(draft.welcome.subtitle, v => updateNested("welcome.subtitle", v))}
              {label("Button Text")}
              {inp(draft.welcome.buttonText, v => updateNested("welcome.buttonText", v))}
              {label("Main Emoji")}
              {inp(draft.welcome.emoji, v => updateNested("welcome.emoji", v))}
            </div>
          )}

          {tab === "apology" && (
            <div>
              {label("Letter Title")}
              {inp(draft.apologyLetter.title, v => updateNested("apologyLetter.title", v))}
              {label("Letter Content")}
              {inp(draft.apologyLetter.content, v => updateNested("apologyLetter.content", v), true)}
              {label("Button Text")}
              {inp(draft.apologyLetter.buttonText, v => updateNested("apologyLetter.buttonText", v))}
            </div>
          )}

          {tab === "questions" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, color: "#888" }}>
                  {draft.questions.length} Questions
                </div>
                <button onClick={addQuestion} style={{
                  background: "linear-gradient(135deg, #FF91AF, #87CEEB)",
                  color: "white", border: "none", borderRadius: 10,
                  padding: "8px 16px", fontFamily: "Nunito, sans-serif", fontWeight: 700, cursor: "pointer",
                }}>+ Add Question</button>
              </div>

              {draft.questions.map((q, i) => (
                <div key={q.id} style={{
                  background: "rgba(255,255,255,0.8)",
                  borderRadius: 16,
                  padding: 16,
                  marginBottom: 16,
                  border: "2px solid #FFE4F0",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <div style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, color: "#FF91AF" }}>
                      Question {i + 1}
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => moveQuestion(i, i - 1)} disabled={i === 0} style={{ background: "#f0f0f0", border: "none", borderRadius: 6, padding: "4px 10px", cursor: "pointer" }}>↑</button>
                      <button onClick={() => moveQuestion(i, i + 1)} disabled={i === draft.questions.length - 1} style={{ background: "#f0f0f0", border: "none", borderRadius: 6, padding: "4px 10px", cursor: "pointer" }}>↓</button>
                      <button onClick={() => removeQuestion(i)} style={{ background: "#FFE4E4", color: "#FF6B6B", border: "none", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontWeight: 700 }}>✕</button>
                    </div>
                  </div>
                  {[
                    ["Question Text", "question"],
                    ["YES Button", "yesText"],
                    ["NO Button", "noText"],
                    ["YES Response", "yesResponse"],
                    ["NO Response", "noResponse"],
                  ].map(([lbl, key]) => (
                    <div key={key}>
                      {label(lbl)}
                      {["yesResponse", "noResponse"].includes(key)
                        ? <textarea value={q[key]} onChange={e => updateQuestion(i, key, e.target.value)} rows={2}
                            style={{ width: "100%", background: "rgba(255,255,255,0.9)", border: "2px solid #FFD0E0", borderRadius: 8, padding: "8px 12px", fontFamily: "Nunito, sans-serif", fontSize: "0.85rem", boxSizing: "border-box", resize: "vertical" }} />
                        : <input type="text" value={q[key]} onChange={e => updateQuestion(i, key, e.target.value)}
                            style={{ width: "100%", background: "rgba(255,255,255,0.9)", border: "2px solid #FFD0E0", borderRadius: 8, padding: "8px 12px", fontFamily: "Nunito, sans-serif", fontSize: "0.85rem", boxSizing: "border-box" }} />
                      }
                    </div>
                  ))}
                  <div style={{ marginTop: 8, display: "flex", gap: 12, alignItems: "center" }}>
                    <label style={{ fontFamily: "Nunito, sans-serif", fontSize: "0.85rem", color: "#888", display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
                      <input type="checkbox" checked={!!q.onlyYesAllowed} onChange={e => updateQuestion(i, "onlyYesAllowed", e.target.checked)} />
                      Only YES allowed (NO button escapes)
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "memories" && (
            <div>
              {label("Section Title")}
              {inp(draft.memories.title, v => updateNested("memories.title", v))}
              {label("Subtitle")}
              {inp(draft.memories.subtitle, v => updateNested("memories.subtitle", v))}

              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 16, marginBottom: 8 }}>
                <button onClick={addMemory} style={{
                  background: "linear-gradient(135deg, #FF91AF, #87CEEB)",
                  color: "white", border: "none", borderRadius: 10,
                  padding: "8px 16px", fontFamily: "Nunito, sans-serif", fontWeight: 700, cursor: "pointer",
                }}>+ Add Memory</button>
              </div>

              {draft.memories.items.map((item, i) => (
                <div key={item.id} style={{
                  background: "rgba(255,255,255,0.8)",
                  borderRadius: 16, padding: 16, marginBottom: 12,
                  border: "2px solid #FFE4F0",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <div style={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, color: "#FF91AF" }}>Memory {i + 1}</div>
                    <button onClick={() => removeMemory(i)} style={{ background: "#FFE4E4", color: "#FF6B6B", border: "none", borderRadius: 6, padding: "4px 10px", cursor: "pointer", fontWeight: 700 }}>✕</button>
                  </div>
                  {label("Caption / Note")}
                  {inp(item.content, v => updateMemory(i, "content", v))}
                  {label("Emoji (if no image)")}
                  {inp(item.emoji || "💕", v => updateMemory(i, "emoji", v))}
                  {label("Upload Image (optional)")}
                  <input type="file" accept="image/*" onChange={e => e.target.files[0] && handleImageUpload(i, e.target.files[0])}
                    style={{ fontFamily: "Nunito, sans-serif", fontSize: "0.85rem" }} />
                  {item.type === "image" && item.url && (
                    <img src={item.url} alt="" style={{ marginTop: 8, width: 80, height: 60, objectFit: "cover", borderRadius: 8 }} />
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === "letter" && (
            <div>
              {label("Section Title")}
              {inp(draft.loveLetter.title, v => updateNested("loveLetter.title", v))}
              {label("Love Letter Content")}
              {inp(draft.loveLetter.content, v => updateNested("loveLetter.content", v), true)}
              {label("Closing Text (e.g. I Love You ❤️)")}
              {inp(draft.loveLetter.closingText, v => updateNested("loveLetter.closingText", v))}
              {label("Final Button Text")}
              {inp(draft.loveLetter.buttonText, v => updateNested("loveLetter.buttonText", v))}
            </div>
          )}

          {tab === "success" && (
            <div>
              {label("Success Title")}
              {inp(draft.successScreen.title, v => updateNested("successScreen.title", v))}
              {label("Success Subtitle")}
              {inp(draft.successScreen.subtitle, v => updateNested("successScreen.subtitle", v))}
              {label("Main Emoji")}
              {inp(draft.successScreen.emoji, v => updateNested("successScreen.emoji", v))}
            </div>
          )}

          {tab === "security" && (
            <div>
              {label("Admin Password")}
              {inp(draft.adminPassword, v => updateNested("adminPassword", v))}
              <div style={{ marginTop: 12, padding: 12, background: "rgba(255,200,200,0.2)", borderRadius: 10, fontFamily: "Nunito, sans-serif", fontSize: "0.85rem", color: "#aaa" }}>
                ⚠️ Changing the password takes effect after saving. To access admin again, use the new password.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── ADMIN LOGIN ──────────────────────────────────────────────────────────────
const AdminLogin = ({ correctPassword, onSuccess, onClose }) => {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);

  const attempt = () => {
    if (pw === correctPassword) {
      onSuccess();
    } else {
      setErr(true);
      setTimeout(() => setErr(false), 1500);
      setPw("");
    }
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "rgba(0,0,0,0.5)",
      backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20,
    }}>
      <div style={{
        background: "rgba(255,255,255,0.95)",
        borderRadius: 24,
        padding: "40px 32px",
        textAlign: "center",
        boxShadow: "0 20px 60px rgba(255,100,150,0.3)",
        maxWidth: 360, width: "100%",
      }}>
        <div style={{ fontSize: 50, marginBottom: 12 }}>🔒</div>
        <h3 style={{ fontFamily: "Pacifico, cursive", color: "#FF91AF", marginBottom: 20 }}>Admin Panel</h3>
        <input
          type="password"
          value={pw}
          onChange={e => setPw(e.target.value)}
          onKeyDown={e => e.key === "Enter" && attempt()}
          placeholder="Enter password..."
          style={{
            width: "100%",
            padding: "12px 16px",
            borderRadius: 12,
            border: `2px solid ${err ? "#FF6B6B" : "#FFD0E0"}`,
            fontFamily: "Nunito, sans-serif",
            fontSize: "1rem",
            outline: "none",
            boxSizing: "border-box",
            background: err ? "#FFF0F0" : "white",
            marginBottom: 16,
            transition: "all 0.3s",
          }}
        />
        {err && <div style={{ color: "#FF6B6B", fontFamily: "Nunito, sans-serif", marginBottom: 12 }}>Wrong password 🥺</div>}
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: "12px", background: "#f0f0f0", border: "none", borderRadius: 12,
            fontFamily: "Nunito, sans-serif", fontWeight: 700, cursor: "pointer", color: "#aaa",
          }}>Cancel</button>
          <button onClick={attempt} style={{
            flex: 1, padding: "12px",
            background: "linear-gradient(135deg, #FF91AF, #87CEEB)",
            border: "none", borderRadius: 12,
            fontFamily: "Nunito, sans-serif", fontWeight: 700, cursor: "pointer", color: "white",
          }}>Enter ✨</button>
        </div>
      </div>
    </div>
  );
};

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GlobalStyles = ({ theme }) => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(theme.font)}:wght@400&family=${encodeURIComponent(theme.bodyFont)}:wght@400;600;700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: ${theme.bg1}; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #FFF0F5; }
    ::-webkit-scrollbar-thumb { background: ${theme.primary}60; border-radius: 3px; }

    @keyframes floatUp {
      0% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
      100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
    }
    @keyframes heartbeat {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.12); }
    }
    @keyframes pulse {
      0%, 100% { box-shadow: 0 8px 30px ${theme.primary}40; }
      50% { box-shadow: 0 8px 50px ${theme.primary}80; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-18px); }
    }
    @keyframes cloudFloat {
      0% { transform: translateX(0); }
      100% { transform: translateX(30px); }
    }
    @keyframes confettiFall {
      0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
      100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
    }
    @keyframes slideUp {
      from { transform: translateY(30px) scale(0.95); opacity: 0; }
      to { transform: translateY(0) scale(1); opacity: 1; }
    }
    @keyframes bounceIn {
      0% { transform: scale(0.3); opacity: 0; }
      50% { transform: scale(1.1); }
      100% { transform: scale(1); opacity: 1; }
    }
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
    @keyframes spin {
      0% { transform: rotate(-5deg) scale(1); }
      100% { transform: rotate(5deg) scale(1.1); }
    }
  `}</style>
);

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [content, setContent] = useState(loadContent);
  const [page, setPage] = useState(0);
  const [adminLogin, setAdminLogin] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const tapTimer = useRef(null);

  // Secret tap: 5 taps on bottom-right corner opens admin login
  const handleSecretTap = () => {
    const next = tapCount + 1;
    setTapCount(next);
    clearTimeout(tapTimer.current);
    tapTimer.current = setTimeout(() => setTapCount(0), 2000);
    if (next >= 5) {
      setTapCount(0);
      setAdminLogin(true);
    }
  };

  const handleSaveContent = (newContent) => {
    setContent(newContent);
    saveContent(newContent);
  };

  const theme = content.theme;
  const pages = [
    <WelcomePage key="welcome" content={content} theme={theme} onNext={() => setPage(1)} />,
    <ApologyPage key="apology" content={content} theme={theme} onNext={() => setPage(2)} />,
    <QuestionsPage key="questions" content={content} theme={theme} onNext={() => setPage(3)} />,
    <MemoryWall key="memories" content={content} theme={theme} onNext={() => setPage(4)} />,
    <LoveLetterPage key="letter" content={content} theme={theme} onNext={() => setPage(5)} />,
    <SuccessPage key="success" content={content} theme={theme} />,
  ];

  return (
    <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden" }}>
      <GlobalStyles theme={theme} />
      <FloatingParticles theme={theme} />

      <div style={{ position: "relative", zIndex: 1 }}>
        {pages[page]}
      </div>

      {/* Progress dots */}
      <div style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: 8,
        zIndex: 100,
      }}>
        {pages.map((_, i) => (
          <div key={i} style={{
            width: i === page ? 20 : 8,
            height: 8,
            borderRadius: 4,
            background: i === page ? theme.primary : `${theme.primary}40`,
            transition: "all 0.3s ease",
          }} />
        ))}
      </div>

      {/* Secret admin trigger — bottom right corner */}
      <div
        onClick={handleSecretTap}
        style={{
          position: "fixed",
          bottom: 0,
          right: 0,
          width: 60,
          height: 60,
          zIndex: 200,
          cursor: "default",
        }}
      />

      {adminLogin && !adminOpen && (
        <AdminLogin
          correctPassword={content.adminPassword}
          onSuccess={() => { setAdminLogin(false); setAdminOpen(true); }}
          onClose={() => setAdminLogin(false)}
        />
      )}

      {adminOpen && (
        <AdminPanel
          content={content}
          onSave={handleSaveContent}
          onClose={() => setAdminOpen(false)}
        />
      )}
    </div>
  );
}
