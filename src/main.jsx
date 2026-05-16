import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  CircleDollarSign,
  Clock,
  Gauge,
  Leaf,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Radar,
  Route,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Tractor,
  Zap,
} from "lucide-react";
import { clsx } from "clsx";
import "./styles.css";

const cn = (...classes) => clsx(classes);

const serviceModes = [
  {
    id: "silage",
    name: "Kiszonka",
    subtitle: "Równe cięcie i pewna logistyka pod silos.",
    price: 640,
    accent: "Lime",
  },
  {
    id: "yield",
    name: "Wydajność+",
    subtitle: "Tempo dopasowane do wilgotności i masy.",
    price: 720,
    accent: "Graphite",
  },
  {
    id: "fleet",
    name: "Flota",
    subtitle: "Koszenie z transportem i koordynacją przyczep.",
    price: 860,
    accent: "Blue",
  },
];

const starterRequests = [
  { id: 1, farm: "Maj Farm", place: "Siedlce", hectares: 38, date: "12.09.2026", mode: "Kiszonka", status: "Nowe" },
  { id: 2, farm: "Rol-Trans", place: "Płock", hectares: 54, date: "18.09.2026", mode: "Wydajność+", status: "Wycena" },
];

const process = [
  ["01", "Skan pola", "Areał, dojazd i warunki są zapisane w formularzu."],
  ["02", "Okno zbioru", "Termin jest planowany dynamicznie razem z typem usługi."],
  ["03", "Praca maszyny", "Kalkulator reaguje na każdy parametr bez przeładowania."],
  ["04", "Panel zleceń", "Nowe zgłoszenia trafiają od razu do listy w aplikacji."],
];

function Pill({ children, className }) {
  return <span className={cn("pill", className)}>{children}</span>;
}

function App() {
  const [mode, setMode] = useState(serviceModes[0]);
  const [area, setArea] = useState(42);
  const [distance, setDistance] = useState(12);
  const [priority, setPriority] = useState("standard");
  const [openFaq, setOpenFaq] = useState(0);
  const [requests, setRequests] = useState(starterRequests);
  const [toast, setToast] = useState("");
  const [form, setForm] = useState({
    farm: "",
    phone: "",
    place: "",
    hectares: "",
    date: "",
    message: "",
  });

  const multiplier = priority === "express" ? 1.18 : priority === "night" ? 1.26 : 1;
  const estimate = useMemo(() => Math.round((area * mode.price + distance * 28) * multiplier), [area, distance, mode, multiplier]);
  const totalArea = requests.reduce((sum, item) => sum + Number(item.hectares), 0);

  const submit = (event) => {
    event.preventDefault();
    if (!form.farm || !form.phone || !form.place || !form.hectares) {
      setToast("Uzupełnij gospodarstwo, telefon, lokalizację i areał.");
      return;
    }

    setRequests((items) => [
      {
        id: Date.now(),
        farm: form.farm,
        place: form.place,
        hectares: Number(form.hectares),
        date: form.date || "Do ustalenia",
        mode: mode.name,
        status: "Nowe",
      },
      ...items,
    ]);
    setForm({ farm: "", phone: "", place: "", hectares: "", date: "", message: "" });
    setToast("Zgłoszenie dodane lokalnie. Bez backendu, czysty stan Reacta.");
  };

  return (
    <main className="app-shell">
      <nav className="topbar">
        <a href="#top" className="wordmark">
          <span><Leaf size={16} /></span>
          CornCut Studio
        </a>
        <div className="toplinks">
          <a href="#config">Konfigurator</a>
          <a href="#booking">Rezerwacja</a>
          <a href="#requests">Panel</a>
        </div>
        <a href="#booking" className="contact-chip"><Phone size={15} /> Kontakt</a>
      </nav>

      <section id="top" className="hero-apple">
        <Pill><Sparkles size={15} /> Precision harvesting service</Pill>
        <h1>Koszenie kukurydzy. Zaprojektowane jak usługa premium.</h1>
        <p>
          Minimalny interfejs do wyceny, rezerwacji i zarządzania zapytaniami.
          Każda zmiana dzieje się natychmiast w React, bez przeładowania strony.
        </p>
        <div className="hero-buttons">
          <a className="primary-link" href="#config">Skonfiguruj usługę <ArrowRight size={18} /></a>
          <a className="secondary-link" href="#requests">Zobacz panel</a>
        </div>
        <div className="device-stage" aria-label="Podgląd usługi koszenia kukurydzy">
          <div className="glass-device">
            <div className="device-status">
              <span>FieldOS</span>
              <span>Online</span>
            </div>
            <div className="orbit">
              <div className="machine-token"><Tractor size={54} /></div>
            </div>
            <div className="metric-row">
              <div><small>Areał</small><strong>{area} ha</strong></div>
              <div><small>Tryb</small><strong>{mode.name}</strong></div>
              <div><small>Wycena</small><strong>{estimate.toLocaleString("pl-PL")} zł</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="numbers">
        <div><strong>{requests.length}</strong><span>aktywne zapytania</span></div>
        <div><strong>{totalArea}</strong><span>ha w planie</span></div>
        <div><strong>24h</strong><span>czas odpowiedzi</span></div>
      </section>

      <section id="config" className="section clean-grid">
        <div className="section-copy">
          <Pill><Settings2 size={15} /> Konfigurator</Pill>
          <h2>Jedna usługa. Trzy profile pracy.</h2>
          <p>Wybór profilu zmienia opis, cenę, kolor akcentu i wycenę w czasie rzeczywistym.</p>
        </div>
        <div className="mode-switcher">
          {serviceModes.map((item) => (
            <button className={cn("mode-card", mode.id === item.id && "active")} key={item.id} onClick={() => setMode(item)}>
              <span>{item.accent}</span>
              <strong>{item.name}</strong>
              <small>{item.subtitle}</small>
              <em>od {item.price} zł/ha</em>
            </button>
          ))}
        </div>
      </section>

      <section className="config-board">
        <div className="controls-panel">
          <div className="panel-heading">
            <Gauge size={22} />
            <div>
              <strong>Live quote</strong>
              <span>Parametry lokalne</span>
            </div>
          </div>

          <label className="slider-row">
            <span>Areał <strong>{area} ha</strong></span>
            <input type="range" min="8" max="160" value={area} onChange={(event) => setArea(Number(event.target.value))} />
          </label>

          <label className="slider-row">
            <span>Dojazd <strong>{distance} km</strong></span>
            <input type="range" min="0" max="60" value={distance} onChange={(event) => setDistance(Number(event.target.value))} />
          </label>

          <div className="segmented">
            {[
              ["standard", "Standard"],
              ["express", "Express"],
              ["night", "Noc"],
            ].map(([value, label]) => (
              <button key={value} className={priority === value ? "selected" : ""} onClick={() => setPriority(value)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="quote-panel">
          <CircleDollarSign size={28} />
          <span>Szacowana wartość</span>
          <strong>{estimate.toLocaleString("pl-PL")} zł</strong>
          <p>{mode.subtitle}</p>
          <button onClick={() => setForm((current) => ({ ...current, hectares: String(area) }))}>
            Przenieś areał do formularza <ArrowRight size={17} />
          </button>
        </div>
      </section>

      <section className="section process-section">
        <div className="section-copy centered">
          <Pill><Radar size={15} /> Workflow</Pill>
          <h2>Bez ciężkiego formularza ofertowego. Prosty przepływ.</h2>
        </div>
        <div className="process-grid">
          {process.map(([number, title, text]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="booking" className="booking-shell">
        <form className="booking-form" onSubmit={submit}>
          <div className="form-title">
            <Pill><Send size={15} /> Rezerwacja</Pill>
            <h2>Zapisz termin koszenia</h2>
            <p>Dane zostają tylko w pamięci aplikacji. Dodanie zgłoszenia aktualizuje panel i statystyki.</p>
          </div>
          <div className="fields">
            <label>Gospodarstwo<input value={form.farm} onChange={(event) => setForm({ ...form, farm: event.target.value })} placeholder="np. Agro Nova" /></label>
            <label>Telefon<input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="+48 600 000 000" /></label>
            <label>Lokalizacja<input value={form.place} onChange={(event) => setForm({ ...form, place: event.target.value })} placeholder="powiat / gmina" /></label>
            <label>Areał<input inputMode="numeric" value={form.hectares} onChange={(event) => setForm({ ...form, hectares: event.target.value.replace(/\D/g, "") })} placeholder="42" /></label>
            <label>Termin<input value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} placeholder="np. 21.09.2026" /></label>
            <label>Profil<input value={mode.name} readOnly /></label>
          </div>
          <label>Notatka<textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Dojazd, przyczepy, wilgotność, okno czasowe..." /></label>
          <button className="submit-button">Dodaj zgłoszenie <Plus size={18} /></button>
          {toast && <div className="toast">{toast}</div>}
        </form>
        <aside className="booking-aside">
          <div><ShieldCheck size={22} /><span>Koordynacja terminu</span></div>
          <div><Route size={22} /><span>Logistyka dojazdu</span></div>
          <div><Clock size={22} /><span>Praca w oknie pogodowym</span></div>
          <div><Zap size={22} /><span>Wycena live</span></div>
        </aside>
      </section>

      <section id="requests" className="section requests-section">
        <div className="section-copy">
          <Pill><MessageSquare size={15} /> Panel demo</Pill>
          <h2>Zgłoszenia w stanie aplikacji</h2>
        </div>
        <div className="request-list">
          {requests.map((item) => (
            <article className="request-row" key={item.id}>
              <div className="request-main">
                <strong>{item.farm}</strong>
                <span>{item.place} · {item.hectares} ha · {item.mode}</span>
              </div>
              <div className="request-date"><Calendar size={16} /> {item.date}</div>
              <button onClick={() => setRequests((rows) => rows.map((row) => row.id === item.id ? { ...row, status: row.status === "Nowe" ? "Wycena" : "Nowe" } : row))}>
                {item.status === "Nowe" ? <Plus size={15} /> : <Check size={15} />}
                {item.status}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="faq">
        {[
          ["Czy to używa backendu?", "Nie. Formularz, panel, statusy i wycena działają lokalnie w stanie Reacta."],
          ["Co jest dynamiczne?", "Profile usług, kalkulator, transfer areału, formularz, panel zgłoszeń, statusy i FAQ."],
          ["Czy styl jest inny?", "Tak. To minimalistyczny, jasny system inspirowany Apple, bez poprzedniej kompozycji i kolorystyki."],
        ].map(([question, answer], index) => (
          <button key={question} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
            <span>{question}{openFaq === index ? <Minus size={17} /> : <ChevronDown size={17} />}</span>
            {openFaq === index && <p>{answer}</p>}
          </button>
        ))}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
