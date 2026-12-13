import React from "react";
import { AbsoluteFill } from "remotion";
import { Send } from "lucide-react";
import { C, FONT, GRAD, INK, alpha } from "../kit/tokens";
import { fr } from "../kit/text";
import { SocialBackground } from "../kit/Background";
import { Footer } from "../kit/elements";
import { E, mix, prog, reveal } from "../../lib/anim";
import { KLine, ZONE } from "./common";
import DATA from "../../data/passages-v5.json";

/**
 * Reel « Même virage, 9 passages » (15/12).
 * Données : virage 5, les 9 tours (moteur de l'app avec balises), voir studio/productions/2026-12-15/build_data.py.
 */
export type P9View = "hook" | "gap" | "first" | "trap" | "rate" | "good" | "end";

const Z = ZONE.reel;
const W = Z.x1 - Z.x0;
const box = (top: number): React.CSSProperties => ({ position: "absolute", left: Z.x0, width: W, top });
const RED = C.primary;

type Lap = (typeof DATA.laps)[number];
const path = (p: number[][]) => "M" + p.map((q) => `${q[0]},${q[1]}`).join("L");
const at = (l: Lap, s: number) => {
  const { ts, pts } = l;
  if (s <= 0) return pts[0];
  for (let i = 1; i < ts.length; i++) {
    if (s <= ts[i]) {
      const k = (s - ts[i - 1]) / (ts[i] - ts[i - 1]);
      return [mix(pts[i - 1][0], pts[i][0], k), mix(pts[i - 1][1], pts[i][1], k)];
    }
  }
  return pts[pts.length - 1];
};

/** Les 9 passages superposés. lit : tour -> couleur. run : secondes écoulées depuis l'entrée (points en temps réel). */
const Lines: React.FC<{ lit?: Record<number, string>; run?: number; draw?: number }> = ({ lit, run, draw = 1 }) => {
  const order = [...DATA.laps].sort((a, b) => Number(!!lit?.[a.n]) - Number(!!lit?.[b.n]));
  return (
    <svg width={W} height={640} viewBox="0 0 860 640" style={{ display: "block", overflow: "visible" }}>
      <path d={path(DATA.laps[7].pts)} fill="none" stroke={alpha("#FFFFFF", 0.06)} strokeWidth={130} strokeLinecap="round" strokeLinejoin="round" />
      {order.map((l) => {
        const c = lit?.[l.n];
        return (
          <path key={l.n} d={path(l.pts)} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${draw} 1`}
            stroke={c ?? alpha("#FFFFFF", lit ? 0.16 : 0.55)} strokeWidth={c ? 11 : 5} style={c ? { filter: `drop-shadow(0 0 10px ${alpha(c, 0.8)})` } : undefined} />
        );
      })}
      {run !== undefined
        ? order.map((l) => {
            const [x, y] = at(l, run);
            const c = lit?.[l.n];
            return <circle key={l.n} cx={x} cy={y} r={c ? 18 : 12} fill={c ?? "#FFFFFF"} opacity={c || !lit ? 1 : 0.3} stroke="#0A0A0A" strokeWidth={4} />;
          })
        : null}
    </svg>
  );
};

const Chip: React.FC<{ T: number; at: number; label: string; value: string; color: string; size?: number }> = ({ T, at: t, label, value, color, size = 76 }) => (
  <div style={{ flex: 1, boxSizing: "border-box", padding: "18px 14px", borderRadius: 28, textAlign: "center", background: alpha(C.text, 0.06), border: `3px solid ${alpha(color, 0.85)}`, ...reveal(T, t, { dur: 0.3, blur: 8, y: 16 }) }}>
    <div style={{ fontFamily: FONT.body, fontWeight: 600, fontSize: 30, color: INK.soft }}>{fr(label)}</div>
    <div style={{ fontFamily: FONT.display, fontWeight: 700, fontSize: size, lineHeight: 1.1, color, whiteSpace: "nowrap" }}>{fr(value)}</div>
  </div>
);
const Row: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ ...box(1160), display: "flex", gap: 24 }}>{children}</div>;
const Title: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ ...box(Z.y0 + 20), height: 240, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>{children}</div>;
const Map: React.FC<React.ComponentProps<typeof Lines> & { top?: number }> = ({ top = 520, ...p }) => (
  <div style={box(top)}>
    <Lines {...p} />
  </div>
);

export const Passages9: React.FC<{ T: number; t0: number; view: P9View }> = ({ T, t0, view }) => {
  const L = DATA.laps;
  if (view === "hook") {
    return (
      <>
        <div style={{ ...box(Z.y0 + 20), display: "flex", flexDirection: "column", gap: 24 }}>
          <KLine T={T} text="Même virage, *9 passages.*" start={t0} size={96} noIn />
          <KLine T={T} text="Lequel tu gardes ?" start={t0} size={84} noIn />
        </div>
        <Map top={700} run={1.6 + (T - t0) * 1.0} />
      </>
    );
  }
  if (view === "gap") {
    const run = (T - t0) * 1.25;
    const lit = T >= t0 + 1.1 ? { 1: "#FFFFFF", 8: C.orange } : undefined;
    return (
      <>
        <Title>
          <KLine T={T} text="Virage 5" start={t0} size={100} />
          <KLine T={T} text="Le plus rapide contre *le plus lent*" start={t0 + 0.2} size={52} />
        </Title>
        <Map lit={lit} run={run} />
        <div style={{ ...box(1150), textAlign: "center", fontFamily: FONT.display, fontWeight: 700, fontSize: 150, lineHeight: 1, color: C.orange, ...reveal(T, t0 + 2.6, { dur: 0.35, blur: 14, y: 26 }) }}>{fr("0,76 s")}</div>
        <div style={{ ...box(1310), textAlign: "center", fontFamily: FONT.body, fontWeight: 600, fontSize: 32, color: INK.soft, ...reveal(T, t0 + 1.2, { dur: 0.3 }) }}>
          <span style={{ color: C.orange }}>{fr("● tour 8")}</span>{"    "}<span style={{ color: C.text, marginLeft: 36 }}>{fr("● tour 1")}</span>
        </div>
      </>
    );
  }
  if (view === "first") {
    const then = T >= 12.66;
    const lit: Record<number, string> = then ? Object.fromEntries(L.slice(2).map((l) => [l.n, C.orange])) : { 1: RED, 2: "#FFFFFF" };
    return (
      <>
        <Title>
          {then ? <KLine T={T} key="b" text="Ensuite : *toujours plus de 100*" start={12.66} size={84} /> : <KLine T={T} key="a" text="Les 2 plus lents : *tours 1 et 2*" start={t0} size={84} />}
        </Title>
        <Map lit={lit} />
        <Row>
          {then ? (
            <Chip T={T} at={12.74} label="Vitesse d'arrivée, tours 3 à 9" value="102 à 106 km/h" color={C.orange} />
          ) : (
            <>
              <Chip T={T} at={8.62} label="Tour 1, arrivée" value="86 km/h" color={RED} />
              <Chip T={T} at={10.73} label="Tour 2, arrivée" value="81 km/h" color="#FFFFFF" />
            </>
          )}
        </Row>
      </>
    );
  }
  if (view === "trap") {
    return (
      <>
        <Title>
          <KLine T={T} text="Tu gardes le plus rapide au *point de corde ?*" start={t0} size={76} stagger={0.05} />
        </Title>
        <Map lit={{ 9: C.orange }} />
        <Row>
          <Chip T={T} at={t0 + 1.2} label="Tour 9, au point de corde" value="64 km/h" color={C.orange} />
        </Row>
      </>
    );
  }
  if (view === "rate") {
    return (
      <>
        <Title>
          <KLine T={T} text="*Raté.*" start={t0 + 0.2} size={170} />
        </Title>
        <Map lit={{ 9: RED }} />
        <Row>
          <Chip T={T} at={18.17} label="Tour 9, en sortie" value="85 km/h" color={RED} />
          <Chip T={T} at={20.46} label="Temps dans le virage" value="+0,04 s" color={RED} />
        </Row>
      </>
    );
  }
  if (view === "good") {
    return (
      <>
        <Title>
          <KLine T={T} text="Le bon : *le tour 8*" start={t0} size={96} />
        </Title>
        <Map lit={{ 8: C.success }} />
        <Row>
          <Chip T={T} at={t0 + 0.4} label="Point de corde" value="60 km/h" color={C.success} />
          <Chip T={T} at={t0 + 1.4} label="Sortie" value="90 km/h" color={C.success} />
        </Row>
      </>
    );
  }
  const k = prog(T, t0 + 0.1, t0 + 0.6, E.outExpo);
  const fly = Math.sin((T - t0) * 3.2);
  return (
    <>
      <div style={{ ...box(Z.y0 + 120), display: "flex", justifyContent: "center" }}>
        <div style={{ width: 300, height: 300, borderRadius: "50%", background: GRAD.primary, boxShadow: `0 0 90px -10px ${alpha(C.primary, 0.85)}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${mix(0.5, 1, k)}) translate(${fly * 8}px, ${-fly * 8}px)`, opacity: k }}>
          <Send size={150} color="#FFFFFF" strokeWidth={2.2} style={{ marginLeft: -14, marginTop: 14 }} />
        </div>
      </div>
      <div style={box(800)}>
        <KLine T={T} text="Envoie ça à celui qui regarde seulement sa *vitesse en virage.*" start={t0 + 0.1} size={88} stagger={0.05} />
      </div>
    </>
  );
};

/** Miniature : l'accroche et les 9 lignes, visibles dans le recadrage 4:5 de la grille (y de 285 à 1635). */
export const Passages9Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg }}>
    <SocialBackground width={1080} height={1920} preset="top" />
    <div style={{ ...box(360), display: "flex", flexDirection: "column", gap: 14 }}>
      <KLine T={5} text="Même virage, *9 passages.*" start={0} size={96} noIn />
      <KLine T={5} text="Lequel tu gardes ?" start={0} size={90} noIn />
    </div>
    <div style={box(790)}>
      <Lines lit={{ 8: C.success, 9: C.orange, 1: RED }} run={2.6} />
    </div>
    <Footer x0={80} x1={940} y={1470} />
  </AbsoluteFill>
);
