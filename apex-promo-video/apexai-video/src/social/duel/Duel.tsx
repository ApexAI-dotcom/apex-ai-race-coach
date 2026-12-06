import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, FONT, GRAD, INK, alpha } from "../kit/tokens";
import { Body, Label, Title } from "../kit/text";
import { Chip, CtaButton, Footer, HeroNumber, Lockup } from "../kit/elements";
import { Blob, SocialBackground } from "../kit/Background";
import data from "../../data/duel-1.json";

/**
 * Carrousel « Duel de tours #1 » : tour 8 contre le 2e meilleur tour, 3 groupes de virages.
 * Toutes les valeurs viennent de duel-1.json (sortie du moteur avec balises). Zone sûre : tout ce qui compte
 * reste au-dessus de y = 930 et à gauche de x = 950 (420 px en bas, 130 px à droite).
 */
const W = 1080;
const H = 1350;
const M = 72;
const N = 9;
const RX = 950; // bord droit utile
const fmt = (v: number, d = 3) => v.toFixed(d).replace(".", ",");
const COL_A = C.primary; // tour 8
const COL_B = C.orange; // 2e meilleur tour
const colOf = (lap: number) => (lap === data.best.lap ? COL_A : COL_B);

type Seg = { from: number; to: number; color: string };
/** Tracé du tour 8 (Adria), segments mis en avant, virages numérotés. */
const TrackMap: React.FC<{ height: number; segs?: Seg[]; marks?: number[]; right?: number; top: number; all?: boolean }> = ({ height, segs = [], marks = [], right = RX, top, all = false }) => {
  const pad = 36;
  const sc = (height - 2 * pad) / data.h;
  const w = data.w * sc + 2 * pad;
  const P = data.pts.map(([x, y]) => [x * sc + pad, y * sc + pad]);
  const path = (a: number, b: number) => P.slice(a, b + 1).map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join("");
  return (
    <svg width={w} height={height} viewBox={`0 0 ${w} ${height}`} style={{ position: "absolute", left: right - w, top, overflow: "visible" }}>
      <path d={path(0, P.length - 1) + "Z"} fill="none" stroke={alpha(C.text, 0.22)} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
      {all
        ? data.cut.slice(0, 3).map((a, k) => (
            <path key={k} d={path(a, data.cut[k + 1])} fill="none" stroke={[C.primary, C.orange, C.gold][k]} strokeWidth={9} strokeLinecap="round" opacity={0.95} />
          ))
        : null}
      {segs.map((s, k) => (
        <path key={k} d={path(s.from, s.to)} fill="none" stroke={s.color} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 14px ${alpha(s.color, 0.85)})` }} />
      ))}
      {data.corners.filter((c) => marks.includes(c.n)).map((c) => {
        const [x, y] = P[Math.min(c.i, P.length - 1)];
        return (
          <g key={c.n}>
            <circle cx={x} cy={y} r={20} fill={C.bg} stroke={C.text} strokeWidth={3} />
            <text x={x} y={y + 8} textAnchor="middle" fontFamily={FONT.display} fontWeight={700} fontSize={22} fill={C.text}>{c.n}</text>
          </g>
        );
      })}
      <g>
        <rect x={P[0][0] - 4} y={P[0][1] - 20} width={8} height={40} rx={3} fill={C.text} />
      </g>
    </svg>
  );
};

const Dots: React.FC<{ upTo: number; style?: React.CSSProperties }> = ({ upTo, style }) => (
  <div style={{ display: "flex", gap: 14, ...style }}>
    {data.groups.map((g) => {
      const done = g.g <= upTo;
      const col = colOf(g.winner);
      return (
        <div key={g.g} style={{ width: 64, height: 64, borderRadius: 32, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.display, fontWeight: 700, fontSize: 30, color: done ? C.bg : alpha(C.text, 0.5), background: done ? col : "transparent", border: `3px solid ${done ? col : alpha(C.text, 0.25)}` }}>
          {g.g}
        </div>
      );
    })}
  </div>
);

const LapRow: React.FC<{ lap: number; text: string; top: number; size?: number }> = ({ lap, text, top, size = 44 }) => (
  <div style={{ position: "absolute", left: M, top, display: "flex", alignItems: "center", gap: 22, fontFamily: FONT.display, fontWeight: 600, fontSize: size, color: C.text }}>
    <span style={{ width: 26, height: 26, borderRadius: 13, background: colOf(lap), boxShadow: `0 0 18px ${alpha(colOf(lap), 0.7)}` }} />
    <span>{text}</span>
  </div>
);

const Cover: React.FC = () => (
  <>
    <Title text={"Ton meilleur\ntour a perdu\n*du temps*\nquelque part."} size={96} style={{ position: "absolute", left: M, top: 150, width: W - 2 * M }} />
    <Body text={"9 tours complets, un seul meilleur. On le met en duel, groupe de virages par groupe de virages."} size={38} tone="white" style={{ position: "absolute", left: M, top: 600, width: 470 }} />
    <div style={{ position: "absolute", left: M, top: 820 }}>
      <CtaButton text="Swipe : on cherche où" height={92} width={470} fontSize={34} />
    </div>
    <TrackMap height={380} top={550} all />
  </>
);

const Ref: React.FC = () => (
  <>
    <Title text={"Ton tour 8"} size={96} style={{ position: "absolute", left: M, top: 140 }} />
    <HeroNumber value={fmt(data.best.time)} unit="s" size={230} tone="gradient" style={{ position: "absolute", left: M, top: 290 }} />
    <Body text={"Le plus rapide de tes 9 tours complets. C'est notre *référence*."} size={42} tone="white" style={{ position: "absolute", left: M, top: 560, width: 440 }} />
    <TrackMap height={420} top={510} segs={[{ from: 0, to: data.pts.length - 1, color: COL_A }]} />
  </>
);

const Rules: React.FC = () => (
  <>
    <Title text={"Face à lui,\nton *2e meilleur*\ntour"} size={96} style={{ position: "absolute", left: M, top: 140 }} />
    <LapRow lap={data.best.lap} text={`Tour ${data.best.lap}  ·  ${fmt(data.best.time)} s`} top={520} />
    <LapRow lap={data.second.lap} text={`Tour ${data.second.lap}  ·  ${fmt(data.second.time)} s`} top={598} />
    <Body text={"À chaque groupe de virages, le plus rapide marque un point."} size={40} tone="white" style={{ position: "absolute", left: M, top: 710, width: 440 }} />
    <TrackMap height={400} top={520} all />
  </>
);

const Group: React.FC<{ i: number }> = ({ i }) => {
  const g = data.groups[i];
  const col = colOf(g.winner);
  const seg = { from: data.cut[i], to: data.cut[i + 1], color: col };
  const marks = Array.from({ length: g.to - g.from + 1 }, (_, k) => g.from + k);
  return (
    <>
      <Title text={`Virages ${g.from} à ${g.to}`} size={100} style={{ position: "absolute", left: M, top: 140 }} />
      <Dots upTo={g.g} style={{ position: "absolute", left: M, top: 285 }} />
      <Label text={`Groupe ${g.g} sur 3`} size={24} color={C.text} style={{ position: "absolute", left: M, top: 385 }} />
      <div style={{ position: "absolute", left: M, top: 450, fontFamily: FONT.display, fontWeight: 700, fontSize: 62, lineHeight: 1.05, color: col, width: 440 }}>Point pour le tour {g.winner}</div>
      <HeroNumber value={fmt(g.gap)} unit="s" size={118} tone="neutral" style={{ position: "absolute", left: M, top: 585 }} />
      <Body text="d'avance sur ce groupe" size={34} tone="soft" style={{ position: "absolute", left: M, top: 700, width: 440 }} />
      <Body text={`Temps perdu ici : tour ${data.best.lap}, ${fmt(g.loss_best)} s ; tour ${data.second.lap}, ${fmt(g.loss_second)} s.`} size={30} tone="soft" style={{ position: "absolute", left: M, top: 770, width: 440 }} />
      {i === 1 ? <Body text="Virages 7 et 8 : pas de mesure" size={26} tone="soft" style={{ position: "absolute", left: M, top: 860, width: 440 }} /> : null}
      <TrackMap height={500} top={415} segs={[seg]} marks={marks} />
    </>
  );
};

const Result: React.FC = () => {
  const g3 = data.groups[2];
  return (
    <>
      <Title text={"Ton tour 8 perd\n*2 groupes sur 3.*"} size={100} style={{ position: "absolute", left: M, top: 140 }} />
      <HeroNumber value={`${data.score.best} à ${data.score.second}`} size={190} tone="gradient" style={{ position: "absolute", left: M, top: 400 }} />
      <Body text={`Le tour ${data.second.lap} reprend le groupe 3, virages ${g3.from} à ${g3.to}, de ${fmt(g3.gap)} s. Le groupe 2 se joue à ${fmt(data.groups[1].gap)} s.`} size={38} tone="white" style={{ position: "absolute", left: M, top: 610, width: 540 }} />
      <Body text={`Il reste le plus rapide au total, de ${fmt(data.gapLap)} s.`} size={32} tone="soft" style={{ position: "absolute", left: M, top: 888, width: 760 }} />
      <TrackMap height={250} top={600} right={RX} segs={[{ from: data.cut[2], to: data.cut[3], color: COL_B }]} />
      <div style={{ position: "absolute", left: M, top: 815 }}>
        <Dots upTo={3} />
      </div>
    </>
  );
};

const Rule: React.FC = () => (
  <>
    <Label text="La règle à garder" size={26} color={C.text} style={{ position: "absolute", left: M, top: 150 }} />
    <Title text={"Ton prochain dixième se cache *là où ton 2e meilleur tour te bat.*"} size={84} style={{ position: "absolute", left: M, top: 230, width: W - 2 * M - 80 }} />
    <Body text={"Compare tes deux meilleurs tours après chaque séance."} size={44} tone="white" style={{ position: "absolute", left: M, top: 700, width: 800 }} />
  </>
);

const Send: React.FC = () => (
  <>
    <Title text={"Envoie ça à celui qui *jure que son meilleur tour est parfait.*"} size={92} style={{ position: "absolute", left: M, top: 150, width: W - 2 * M - 80 }} />
    <div style={{ position: "absolute", left: M, top: 640 }}>
      <CtaButton text="Envoyer à un pote" icon="send" height={98} width={560} fontSize={40} />
    </div>
    <div style={{ position: "absolute", left: M, top: 800 }}>
      <Lockup height={58} variant="h-dark" />
    </div>
  </>
);

const SLIDES = [<Cover />, <Ref />, <Rules />, <Group i={0} />, <Group i={1} />, <Group i={2} />, <Result />, <Rule />, <Send />];

const blobs: Blob[] = Array.from({ length: N }, (_, i) => [
  { x: (i + (i % 2 ? 0.9 : 0.1)) / N, y: 0.92, r: 760, color: "red" as const, op: 0.3 },
  { x: (i + (i % 2 ? 0.12 : 0.92)) / N, y: 0.04, r: 560, color: "orange" as const, op: 0.13 },
]).flat();

export const Duel: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -f * W, top: 0, width: N * W, height: H }}>
        <SocialBackground width={N * W} height={H} blobs={blobs} vignette={0} />
      </div>
      <Label text="Duel de tours #1" color={INK.muted} style={{ position: "absolute", left: M, top: M }} />
      {SLIDES[f]}
      <Footer index={f + 1} total={N} />
    </AbsoluteFill>
  );
};
