import { useState, useEffect, useRef } from "react";

// ── Palette & shared styles ────────────────────────────────────────────────
const PINK = "#f472b6";
const DARK_PINK = "#db2777";
const SOFT = "#fff0f7";
const BLACK = "#111";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "products", label: "Products" },
  { id: "more", label: "More Products" },
  { id: "calc", label: "Calculator" },
  { id: "contact", label: "Contact" },
];

// ── Slide data (product images as base64 URLs won't load here, so we use
//    placeholder colours + labels that match the real product photos) ───────
const SLIDES = [
  { label: "Crop Tops", sub: "Fresh & Feminine", color: "#fce7f3", accent: "#f9a8d4" },
  { label: "Dresses", sub: "Elegant for Every Occasion", color: "#fdf2f8", accent: "#f472b6" },
  { label: "Hoodies", sub: "Cosy Meets Chic", color: "#ecfdf5", accent: "#6ee7b7" },
  { label: "Jeans", sub: "Perfect Fit, Every Time", color: "#eff6ff", accent: "#93c5fd" },
  { label: "Shirts", sub: "Comfortable & Stylish", color: "#fefce8", accent: "#fde047" },
  { label: "Shoes", sub: "Step Into Style", color: "#f0fdf4", accent: "#86efac" },
];

const SLIDE_DURATION = 4000; // ms per slide

// ── Slideshow Component ───────────────────────────────────────────────────
function Slideshow() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);
  const progressRef = useRef(null);
  const startTimeRef = useRef(null);

  const startTimer = (idx) => {
    clearInterval(intervalRef.current);
    cancelAnimationFrame(progressRef.current);
    setProgress(0);
    startTimeRef.current = performance.now();

    const tick = (now) => {
      const elapsed = now - startTimeRef.current;
      const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgress(pct);
      if (pct < 100) {
        progressRef.current = requestAnimationFrame(tick);
      }
    };
    progressRef.current = requestAnimationFrame(tick);

    intervalRef.current = setInterval(() => {
      setCurrent((c) => {
        const next = (c + 1) % SLIDES.length;
        startTimer(next);
        return next;
      });
    }, SLIDE_DURATION);
  };

  useEffect(() => {
    startTimer(0);
    return () => {
      clearInterval(intervalRef.current);
      cancelAnimationFrame(progressRef.current);
    };
  }, []);

  const goTo = (idx) => {
    setCurrent(idx);
    startTimer(idx);
  };

  const slide = SLIDES[current];

  return (
    <div style={{ position: "relative", overflow: "hidden", borderRadius: 20, margin: "24px 0" }}>
      {/* Slide panel */}
      <div
        style={{
          background: `linear-gradient(135deg, ${slide.color} 0%, ${slide.accent}55 100%)`,
          borderRadius: 20,
          height: 340,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transition: "background 0.6s ease",
          border: `2px solid ${slide.accent}`,
          position: "relative",
        }}
      >
        {/* Decorative circles */}
        <div style={{
          position: "absolute", top: -40, right: -40, width: 160, height: 160,
          borderRadius: "50%", background: slide.accent, opacity: 0.18,
        }} />
        <div style={{
          position: "absolute", bottom: -30, left: -30, width: 100, height: 100,
          borderRadius: "50%", background: PINK, opacity: 0.15,
        }} />

        <div style={{ fontSize: 56, marginBottom: 8 }}>✨</div>
        <h2 style={{
          fontSize: 38, fontFamily: "'Georgia', serif", color: BLACK,
          margin: 0, letterSpacing: 2, textAlign: "center",
        }}>{slide.label}</h2>
        <p style={{ color: "#555", fontSize: 16, marginTop: 8, fontStyle: "italic" }}>
          {slide.sub}
        </p>
        <div style={{
          marginTop: 18, padding: "10px 28px", background: PINK, color: "#fff",
          borderRadius: 30, fontSize: 14, fontWeight: 600, letterSpacing: 1,
          cursor: "pointer", boxShadow: `0 4px 16px ${PINK}88`,
        }}>
          Shop Now
        </div>

        {/* Slide counter */}
        <div style={{
          position: "absolute", top: 16, right: 20,
          background: "rgba(255,255,255,0.7)", borderRadius: 20,
          padding: "4px 12px", fontSize: 12, color: "#555",
        }}>
          {current + 1} / {SLIDES.length}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 5, background: "#fce7f3", borderRadius: "0 0 8px 8px", overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: `linear-gradient(90deg, ${PINK}, ${DARK_PINK})`,
            transition: "width 0.05s linear",
          }}
        />
      </div>

      {/* Dot navigation */}
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 14 }}>
        {SLIDES.map((s, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              width: i === current ? 28 : 10,
              height: 10,
              borderRadius: 5,
              background: i === current ? DARK_PINK : "#fbb6ce",
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s ease",
              padding: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Navbar ────────────────────────────────────────────────────────────────
function Navbar({ active, setPage }) {
  return (
    <nav style={{
      background: `linear-gradient(90deg, ${PINK} 0%, ${DARK_PINK} 100%)`,
      display: "flex", flexWrap: "wrap", justifyContent: "center",
      gap: 8, padding: "14px 20px",
      boxShadow: "0 4px 20px #f472b633",
    }}>
      {NAV_LINKS.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => setPage(id)}
          style={{
            background: active === id ? BLACK : "white",
            color: active === id ? "white" : BLACK,
            border: `2px solid ${active === id ? BLACK : "transparent"}`,
            borderRadius: 8, padding: "8px 16px",
            fontFamily: "'Courier New', monospace",
            fontWeight: 600, fontSize: 13,
            cursor: "pointer", transition: "all 0.2s",
          }}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}

// ── Pages ─────────────────────────────────────────────────────────────────

function HomePage() {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
      <div style={{ textAlign: "center", padding: "20px 0 10px" }}>
        {/* Logo placeholder */}
        <div style={{
          width: 120, height: 120, borderRadius: "50%",
          background: `linear-gradient(135deg, ${PINK}, ${DARK_PINK})`,
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          marginBottom: 12, boxShadow: `0 8px 30px ${PINK}66`,
        }}>
          <span style={{ fontSize: 48, color: "white" }}>🎀</span>
        </div>
        <h1 style={{
          fontSize: 64, letterSpacing: 8, fontFamily: "'Georgia', serif",
          margin: 0, background: `linear-gradient(90deg, ${PINK}, ${DARK_PINK})`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>OVELA</h1>
        <h2 style={{ color: "#888", fontVariant: "small-caps", fontSize: 20, margin: "4px 0 8px" }}>
          Women Wear Shop
        </h2>
        <p style={{ fontSize: 13, color: "#aaa", letterSpacing: 2 }}>
          Available all over Lebanon 🇱🇧
        </p>
      </div>

      <Slideshow />

      <div style={{
        textAlign: "center", padding: "24px 16px",
        borderTop: `2px solid ${SOFT}`,
        color: "#555", fontSize: 16, lineHeight: 1.8,
      }}>
        Welcome to Ovela — your online destination for modern and stylish women's fashion.
      </div>
    </div>
  );
}

function AboutPage() {
  const paras = [
    "We are a small online women wear business that focuses on providing modern, stylish, and affordable fashion for women. We carefully select our clothing to match the latest trends and ensure high quality for all our customers.",
    "Our products come from trusted manufacturers in China and Turkey, offering a wide range of fashionable outfits including dresses, shirts, jeans, and more. We aim to bring the newest styles directly to your wardrobe.",
    "We provide delivery services all over Lebanon, making it easy and convenient for customers to shop from anywhere. Our goal is to make online shopping simple, enjoyable, and accessible for everyone.",
    "At Ovela, we believe every woman deserves to feel confident and beautiful in what she wears. That is why we focus on quality, comfort, and modern fashion in every piece we offer.",
  ];
  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: 32 }}>
      <h1 style={{ textAlign: "center", fontFamily: "'Georgia', serif", color: DARK_PINK, letterSpacing: 4 }}>
        About Us
      </h1>
      <hr style={{ borderColor: PINK, marginBottom: 32 }} />
      {paras.map((p, i) => (
        <p key={i} style={{
          textAlign: "justify", lineHeight: 1.9, color: "#333",
          padding: "16px 20px", background: i % 2 === 0 ? SOFT : "white",
          borderLeft: `4px solid ${PINK}`, borderRadius: 8, marginBottom: 16,
        }}>{p}</p>
      ))}
    </div>
  );
}

function ProductCard({ name, desc, price, sizes, emoji }) {
  return (
    <div style={{
      background: "white", borderRadius: 16, overflow: "hidden",
      boxShadow: "0 4px 20px rgba(0,0,0,0.08)", border: `1px solid #fce7f3`,
      textAlign: "center", padding: 20,
    }}>
      <div style={{
        width: "100%", height: 200, background: `linear-gradient(135deg, ${SOFT}, #fce7f3)`,
        borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 72, marginBottom: 12,
      }}>{emoji}</div>
      <h3 style={{ margin: "0 0 4px", fontFamily: "'Georgia', serif" }}>{name}</h3>
      <p style={{ color: "#888", fontSize: 13, margin: "0 0 12px" }}>{desc}</p>
      <div style={{ fontSize: 18, fontWeight: 700, color: DARK_PINK, marginBottom: 4 }}>{price}</div>
      <div style={{ fontSize: 12, color: "#aaa", marginBottom: 12 }}>Sizes: {sizes}</div>
      <button style={{
        background: `linear-gradient(90deg, ${PINK}, ${DARK_PINK})`,
        color: "white", border: "none", borderRadius: 20,
        padding: "8px 24px", cursor: "pointer", fontWeight: 600,
        boxShadow: `0 3px 10px ${PINK}66`,
      }}>View All</button>
    </div>
  );
}

function ProductsPage() {
  const items = [
    { name: "Dresses", desc: "Elegant and modern dresses for all occasions.", price: "$40", sizes: "S · M · L", emoji: "👗" },
    { name: "Shirts", desc: "Comfortable and stylish shirts.", price: "$25", sizes: "S · M · L", emoji: "👚" },
    { name: "Jeans", desc: "Trendy jeans with perfect fit.", price: "$35", sizes: "S · M · L", emoji: "👖" },
  ];
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 32 }}>
      <h1 style={{ textAlign: "center", fontFamily: "'Georgia', serif", color: DARK_PINK, letterSpacing: 3, marginBottom: 8 }}>
        Special Wear You Should Have
      </h1>
      <hr style={{ borderColor: PINK, marginBottom: 32 }} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24, marginBottom: 48 }}>
        {items.map((it) => <ProductCard key={it.name} {...it} />)}
      </div>

      {/* Price Table */}
      <h2 style={{ textAlign: "center", fontFamily: "'Georgia', serif", color: DARK_PINK, marginBottom: 16 }}>
        Price Table
      </h2>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "white", borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
        <thead>
          <tr style={{ background: `linear-gradient(90deg, ${PINK}, ${DARK_PINK})`, color: "white" }}>
            {["Category", "Price", "Sizes"].map(h => (
              <th key={h} style={{ padding: "14px 20px", textAlign: "center", fontFamily: "'Courier New', monospace" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((r, i) => (
            <tr key={r.name} style={{ background: i % 2 === 0 ? SOFT : "white" }}>
              <td style={{ padding: "12px 20px", textAlign: "center" }}>{r.name}</td>
              <td style={{ padding: "12px 20px", textAlign: "center", color: DARK_PINK, fontWeight: 700 }}>{r.price}</td>
              <td style={{ padding: "12px 20px", textAlign: "center" }}>{r.sizes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MoreProductsPage() {
  const items = [
    { name: "Hoodies", emoji: "🧥", desc: "Cosy meets chic." },
    { name: "Crop Tops", emoji: "👕", desc: "Fresh & feminine." },
    { name: "Shoes", emoji: "👟", desc: "Step into style." },
  ];
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 32 }}>
      <h1 style={{ textAlign: "center", fontFamily: "'Georgia', serif", color: DARK_PINK, letterSpacing: 3 }}>
        More Categories
      </h1>
      <hr style={{ borderColor: PINK, marginBottom: 32 }} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
        {items.map((it) => (
          <div key={it.name} style={{
            background: "white", borderRadius: 16, padding: 24, textAlign: "center",
            boxShadow: "0 4px 20px rgba(0,0,0,0.07)", border: "1px solid #fce7f3",
          }}>
            <div style={{ fontSize: 72, marginBottom: 12 }}>{it.emoji}</div>
            <h3 style={{ fontFamily: "'Georgia', serif", margin: "0 0 8px" }}>{it.name}</h3>
            <p style={{ color: "#888", fontSize: 13, marginBottom: 16 }}>{it.desc}</p>
            <button style={{
              background: PINK, color: "white", border: "none",
              borderRadius: 20, padding: "8px 24px", cursor: "pointer", fontWeight: 600,
            }}>View</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function CalculatorPage() {
  const [form, setForm] = useState({ category: "Dress", brand: "", price: "", quantity: "", currency: "$" });
  const [result, setResult] = useState("");
  const [dressRows, setDressRows] = useState([]);
  const [shoeRows, setShoeRows] = useState([]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const price = parseFloat(form.price);
    const qty = parseInt(form.quantity);
    if (isNaN(price) || price < 20 || price > 1500) { setResult("⚠️ Unit Price must be between 20 and 1500"); return false; }
    if (isNaN(qty) || qty < 1 || qty > 15) { setResult("⚠️ Quantity must be between 1 and 15"); return false; }
    return true;
  };

  const calculate = () => {
    if (!validate()) return;
    const total = parseFloat(form.price) * parseInt(form.quantity) * (form.currency === "$" ? 90000 : 11000);
    setResult(`✅ Total Amount in L.L = ${total.toLocaleString()}`);
  };

  const addRow = () => {
    if (!validate()) return;
    const row = { brand: form.brand, price: form.price, quantity: form.quantity, currency: form.currency };
    if (form.category === "Dress") setDressRows((r) => [...r, row]);
    else setShoeRows((r) => [...r, row]);
    setResult("✅ Row added to table!");
  };

  const RowTable = ({ title, rows }) => (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ textAlign: "center", fontFamily: "'Georgia', serif", color: DARK_PINK }}>{title}</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "white", borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
        <thead>
          <tr style={{ background: `linear-gradient(90deg, ${PINK}, ${DARK_PINK})`, color: "white" }}>
            {["Brand", "Unit Price", "Quantity", "Currency"].map(h => (
              <th key={h} style={{ padding: "12px 16px", textAlign: "center" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0
            ? <tr><td colSpan={4} style={{ textAlign: "center", padding: 20, color: "#bbb" }}>No items yet</td></tr>
            : rows.map((r, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? SOFT : "white" }}>
                <td style={{ padding: "10px 16px", textAlign: "center" }}>{r.brand}</td>
                <td style={{ padding: "10px 16px", textAlign: "center", color: DARK_PINK, fontWeight: 700 }}>{r.price}</td>
                <td style={{ padding: "10px 16px", textAlign: "center" }}>{r.quantity}</td>
                <td style={{ padding: "10px 16px", textAlign: "center" }}>{r.currency}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );

  const fieldStyle = { width: "100%", padding: "10px 14px", border: `1.5px solid #fbb6ce`, borderRadius: 8, fontFamily: "'Courier New', monospace", fontSize: 14, outline: "none", boxSizing: "border-box" };

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: 32 }}>
      <h1 style={{ textAlign: "center", fontFamily: "'Georgia', serif", color: DARK_PINK, letterSpacing: 3 }}>
        Calculation Table System
      </h1>
      <hr style={{ borderColor: PINK, marginBottom: 32 }} />

      <div style={{ background: "white", borderRadius: 16, padding: 28, boxShadow: "0 4px 20px rgba(0,0,0,0.07)", border: "1px solid #fce7f3", marginBottom: 32 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
          {[
            { label: "Category", el: <select style={fieldStyle} value={form.category} onChange={e => set("category", e.target.value)}><option>Dress</option><option>Shoes</option></select> },
            { label: "Brand", el: <input style={fieldStyle} value={form.brand} onChange={e => set("brand", e.target.value)} placeholder="e.g. Zara" /> },
            { label: "Unit Price", el: <input style={fieldStyle} type="number" value={form.price} onChange={e => set("price", e.target.value)} placeholder="20 – 1500" /> },
            { label: "Quantity", el: <input style={fieldStyle} type="number" value={form.quantity} onChange={e => set("quantity", e.target.value)} placeholder="1 – 15" /> },
            { label: "Currency", el: <select style={fieldStyle} value={form.currency} onChange={e => set("currency", e.target.value)}><option value="$">Dollar ($)</option><option value="€">Euro (€)</option></select> },
          ].map(({ label, el }) => (
            <div key={label}>
              <label style={{ fontSize: 12, color: "#888", fontWeight: 600, display: "block", marginBottom: 6, letterSpacing: 1 }}>{label.toUpperCase()}</label>
              {el}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
          <button onClick={calculate} style={{ background: `linear-gradient(90deg, ${PINK}, ${DARK_PINK})`, color: "white", border: "none", borderRadius: 30, padding: "11px 28px", fontWeight: 700, cursor: "pointer", boxShadow: `0 4px 12px ${PINK}66` }}>
            ✦ Calculate Amount
          </button>
          <button onClick={addRow} style={{ background: "white", color: DARK_PINK, border: `2px solid ${PINK}`, borderRadius: 30, padding: "11px 28px", fontWeight: 700, cursor: "pointer" }}>
            + Add to Table
          </button>
        </div>

        {result && (
          <div style={{ textAlign: "center", marginTop: 16, padding: "12px 20px", background: result.startsWith("⚠️") ? "#fff7ed" : "#f0fdf4", borderRadius: 10, color: result.startsWith("⚠️") ? "#d97706" : "#15803d", fontWeight: 600, fontSize: 16 }}>
            {result}
          </div>
        )}
      </div>

      <RowTable title="Dress Table" rows={dressRows} />
      <RowTable title="Shoes Table" rows={shoeRows} />
    </div>
  );
}

function ContactPage() {
  const contacts = [
    { icon: "📞", label: "Phone", value: "+961 76 815 950" },
    { icon: "✉️", label: "Email", value: "ovela.wear@gmail.com" },
    { icon: "📸", label: "Instagram", value: "@ovela.wear" },
    { icon: "👍", label: "Facebook", value: "ovela.wear" },
    { icon: "🎵", label: "TikTok", value: "@ovela.wear" },
  ];
  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 32, textAlign: "center" }}>
      <h1 style={{ fontFamily: "'Georgia', serif", color: DARK_PINK, letterSpacing: 5, fontSize: 44 }}>REACH US</h1>
      <div style={{ fontSize: 80, margin: "20px 0" }}>🎀</div>
      <hr style={{ borderColor: PINK, marginBottom: 32 }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
        {contacts.map(({ icon, label, value }) => (
          <div key={label} style={{
            display: "flex", alignItems: "center", gap: 16,
            background: SOFT, borderRadius: 12, padding: "14px 28px",
            width: "100%", maxWidth: 400, border: `1px solid #fbb6ce`,
            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
          }}>
            <span style={{ fontSize: 24 }}>{icon}</span>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontSize: 11, color: "#aaa", letterSpacing: 2, fontWeight: 600 }}>{label.toUpperCase()}</div>
              <div style={{ fontWeight: 600, color: BLACK }}>{value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── App Shell ─────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");

  const pages = {
    home: <HomePage />,
    about: <AboutPage />,
    products: <ProductsPage />,
    more: <MoreProductsPage />,
    calc: <CalculatorPage />,
    contact: <ContactPage />,
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fdf2f8", fontFamily: "'Courier New', monospace" }}>
      <Navbar active={page} setPage={setPage} />
      <div style={{ paddingBottom: 60 }}>
        {pages[page]}
      </div>
      <footer style={{
        textAlign: "center", padding: "20px", borderTop: `2px solid ${SOFT}`,
        color: "#bbb", fontSize: 12, letterSpacing: 2,
      }}>
        © 2025 OVELA · Women Wear Shop · Lebanon 🇱🇧
      </footer>
    </div>
  );
}
