import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Plane, PiggyBank, Wallet, Coffee, ShoppingBag, Utensils, AlertTriangle } from "lucide-react";
import "./style.css";

const euro = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

function App() {
  const [salary, setSalary] = useState(900);
  const [target, setTarget] = useState(350);
  const [fixed, setFixed] = useState(250);
  const [food, setFood] = useState(160);
  const [transport, setTransport] = useState(60);
  const [fun, setFun] = useState(70);
  const [shopping, setShopping] = useState(40);
  const [other, setOther] = useState(30);

  const totalExpenses = fixed + food + transport + fun + shopping + other;
  const remaining = salary - totalExpenses;
  const gap = remaining - target;
  const dailyBudget = Math.max(0, remaining / 30);
  const weeklyBudget = Math.max(0, remaining / 4);
  const progress = Math.max(0, Math.min(100, (remaining / target) * 100));

  const verdict = useMemo(() => {
    if (gap >= 50) {
      return {
        title: "Large, tu peux respirer",
        text: "Ton objectif est atteint avec une marge. Garde cette marge pour les imprévus avant le départ.",
      };
    }
    if (gap >= 0) {
      return {
        title: "Objectif atteint",
        text: "Tu es dans les clous. Évite surtout les petites dépenses répétées.",
      };
    }
    return {
      title: "Il faut ajuster",
      text: `Il te manque environ ${euro.format(Math.abs(gap))}. Réduis sorties, shopping ou dépenses variables.`,
    };
  }, [gap]);

  const presets = {
    strict: { target: 400, food: 140, transport: 50, fun: 40, shopping: 20, other: 20 },
    normal: { target: 350, food: 160, transport: 60, fun: 70, shopping: 40, other: 30 },
    chill: { target: 250, food: 190, transport: 70, fun: 110, shopping: 70, other: 40 },
  };

  function applyPreset(type) {
    const p = presets[type];
    setTarget(p.target);
    setFood(p.food);
    setTransport(p.transport);
    setFun(p.fun);
    setShopping(p.shopping);
    setOther(p.other);
  }

  return (
    <main className="page">
      <section className="hero card">
        <div>
          <div className="badge"><Plane size={16} /> Portugal dans 1 mois</div>
          <h1>Plan anti-galère budget</h1>
          <p>Ajuste tes dépenses, choisis ton objectif d’épargne, et vois direct ce qu’il te reste par jour jusqu’au départ.</p>
        </div>
        <div className="summary-grid">
          <Stat label="Épargne prévue" value={euro.format(remaining)} />
          <Stat label="Budget / jour" value={euro.format(dailyBudget)} />
        </div>
      </section>

      <section className="layout">
        <div className="card controls">
          <div className="buttons">
            <button onClick={() => applyPreset("strict")}>Mode strict</button>
            <button className="secondary" onClick={() => applyPreset("normal")}>Mode normal</button>
            <button className="outline" onClick={() => applyPreset("chill")}>Mode chill</button>
          </div>

          <Slider label="Salaire reçu" value={salary} setValue={setSalary} min={500} max={1500} icon={<Wallet size={18} />} />
          <Slider label="Objectif à mettre de côté" value={target} setValue={setTarget} min={100} max={700} icon={<PiggyBank size={18} />} />
          <Slider label="Charges fixes" value={fixed} setValue={setFixed} min={0} max={700} icon={<AlertTriangle size={18} />} />
          <Slider label="Courses / nourriture" value={food} setValue={setFood} min={50} max={350} icon={<Utensils size={18} />} />
          <Slider label="Transport" value={transport} setValue={setTransport} min={0} max={200} icon={<Plane size={18} />} />
          <Slider label="Sorties / cafés / fast-food" value={fun} setValue={setFun} min={0} max={250} icon={<Coffee size={18} />} />
          <Slider label="Shopping" value={shopping} setValue={setShopping} min={0} max={250} icon={<ShoppingBag size={18} />} />
          <Slider label="Autres" value={other} setValue={setOther} min={0} max={200} icon={<Wallet size={18} />} />
        </div>

        <aside className="side">
          <div className="card result">
            <h2>Résultat</h2>
            <div className="bar"><div style={{ width: `${progress}%` }} /></div>
            <p className="muted">Progression vers ton objectif : {Math.round(progress)}%</p>
            <div className="verdict">
              <strong>{verdict.title}</strong>
              <p>{verdict.text}</p>
            </div>
            <div className="mini-grid">
              <Stat label="Reste / semaine" value={euro.format(weeklyBudget)} />
              <Stat label="Écart objectif" value={euro.format(gap)} />
            </div>
          </div>

          <div className="card rules">
            <h2>Règles du mois</h2>
            <ul>
              <li>Vire ton objectif épargne dès maintenant sur un compte à part.</li>
              <li>Garde un budget séparé pour sorties.</li>
              <li>Fais 2 grosses courses max par semaine.</li>
              <li>Attends 48 h avant tout achat non urgent.</li>
              <li>Si tu dépasses le budget journalier, journée sans dépense le lendemain.</li>
            </ul>
          </div>
        </aside>
      </section>
    </main>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Slider({ label, value, setValue, min, max, icon }) {
  return (
    <div className="slider-box">
      <div className="slider-head">
        <span>{icon}{label}</span>
        <strong>{euro.format(value)}</strong>
      </div>
      <input type="range" min={min} max={max} step="10" value={value} onChange={(e) => setValue(Number(e.target.value))} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
