import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, FONT, GRAD, INK, alpha } from "../kit/tokens";
import { Body, Label, Title } from "../kit/text";
import { CtaButton, Footer, Lockup } from "../kit/elements";
import { Blob, SocialBackground } from "../kit/Background";

/** Carrousel quiz « Où perds-tu le plus ? » : un virage schématique découpé en A (entrée), B (corde), C (sortie). */
const W = 1080;
const H = 1350;
const M = 72;
const N = 6;
type Z = "A" | "B" | "C";
const ZONES: Array<{ id: Z; name: string; from: number; to: number }> = [
  { id: "A", name: "L'entrée", from: 0, to: 37 },
  { id: "B", name: "Le point de corde", from: 37, to: 63 },
  { id: "C", name: "La sortie", from: 63, to: 100 },
];

const LINE = "M55,500 C60,300 270,250 468,250 C666,250 876,300 881,500";

const Corner: React.FC<{ active: Z[]; width?: number; tags?: Record<Z, string>; uid: string }> = ({ active, width = 936, tags, uid }) => (
  <svg width={width} height={(width * 540) / 936} viewBox="0 0 936 540" style={{ overflow: "visible" }}>
    <defs>
      <linearGradient id={uid} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="936" y2="0">
        <stop offset="0" stopColor={C.primary} />
        <stop offset="1" stopColor={C.orange} />
      </linearGradient>
    </defs>
    <path d="M28,500 A440,440 0 0 1 908,500 L698,500 A230,230 0 0 0 238,500 Z" fill={alpha(C.text, 0.06)} stroke={alpha(C.text, 0.28)} strokeWidth={3} />
    <path d={LINE} pathLength={100} fill="none" stroke={alpha(C.text, 0.35)} strokeWidth={5} strokeDasharray="1 1.4" />
    {ZONES.filter((z) => active.includes(z.id)).map((z) => (
      <path key={z.id} d={LINE} pathLength={100} fill="none" stroke={`url(#${uid})`} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${z.to - z.from - 3} 200`} strokeDashoffset={-(z.from + 1.5)} style={{ filter: `drop-shadow(0 0 18px ${alpha(C.primary, 0.8)})` }} />
    ))}
    {/* point de corde */}
    <circle cx={468} cy={270} r={11} fill={C.text} />
    {([["A", 100, 205], ["B", 468, 142], ["C", 836, 205]] as const).map(([id, x, y]) => {
      const on = active.includes(id);
      return (
        <g key={id}>
          <circle cx={x} cy={y} r={46} fill={on ? C.primary : C.bg} stroke={on ? C.primary : alpha(C.text, 0.3)} strokeWidth={3} />
          <text x={x} y={y + 19} textAnchor="middle" fontFamily={FONT.display} fontWeight={700} fontSize={54} fill={on ? C.text : alpha(C.text, 0.55)}>{id}</text>
          {tags ? <text x={x} y={y - 70} textAnchor="middle" fontFamily={FONT.body} fontWeight={600} fontSize={30} fill={C.text}>{tags[id]}</text> : null}
        </g>
      );
    })}
    {/* sens de passage */}
    <path d="M118,540 L133,512 L148,540 Z" fill={alpha(C.text, 0.7)} />
    <path d="M788,515 L803,543 L818,515 Z" fill={alpha(C.text, 0.7)} />
  </svg>
);

const Option: React.FC<{ id: Z; name: string; h?: number }> = ({ id, name, h = 118 }) => (
  <div style={{ height: h, display: "flex", alignItems: "center", gap: 32, padding: "0 20px", borderRadius: 28, background: alpha(C.card, 0.92), border: `2px solid ${alpha(C.text, 0.14)}` }}>
    <div style={{ width: h - 38, height: h - 38, borderRadius: 20, background: GRAD.primary, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.display, fontWeight: 700, fontSize: 52, color: C.text }}>{id}</div>
    <span style={{ fontFamily: FONT.display, fontWeight: 600, fontSize: 48, color: C.text }}>{name}</span>
  </div>
);

const Cover: React.FC = () => (
  <>
    <Title text={"Entrée, corde\nou sortie :\n*où perds-tu*\n*le plus ?*"} size={124} style={{ position: "absolute", left: M, top: 150, width: W - 2 * M }} />
    <div style={{ position: "absolute", left: M, right: M, top: 690, display: "flex", flexDirection: "column", gap: 18 }}>
      {ZONES.map((z) => <Option key={z.id} id={z.id} name={z.name} />)}
    </div>
    <div style={{ position: "absolute", left: M, top: 1125 }}>
      <CtaButton text="Choisis avant de swiper." height={98} width={W - 2 * M} fontSize={42} />
    </div>
  </>
);

const Sign: React.FC<{ z: Z; text: string }> = ({ z, text }) => (
  <>
    <div style={{ position: "absolute", left: M, top: 140, display: "flex", alignItems: "center", gap: 36 }}>
      <span style={{ fontFamily: FONT.display, fontWeight: 700, fontSize: 220, lineHeight: 1, backgroundImage: GRAD.keyword, WebkitBackgroundClip: "text", color: "transparent" }}>{z}</span>
      <Title text={z === "B" ? "Le point\nde corde" : ZONES.find((x) => x.id === z)!.name} size={z === "B" ? 86 : 100} />
    </div>
    <div style={{ position: "absolute", left: M, right: M, top: 410 }}>
      <Label text="Le signe" size={26} color={C.text} />
      <Body text={text} size={48} tone="white" style={{ marginTop: 26 }} />
    </div>
    <div style={{ position: "absolute", left: M, top: 695 }}>
      <Corner active={[z]} uid={`g${z}`} />
    </div>
  </>
);

const Check: React.FC = () => (
  <>
    <Title text={"Alors, ta réponse\n*tient ?*"} size={100} style={{ position: "absolute", left: M, top: 150 }} />
    <Body text={"Elle peut changer d'un virage à l'autre. Pour vérifier, compare ton meilleur tour à tes autres passages, portion par portion. Là où tu as déjà fait mieux, regarde si c'est avant la corde, dessus ou après."} size={40} tone="white" style={{ position: "absolute", left: M, right: M, top: 390 }} />
    <div style={{ position: "absolute", left: M, top: 700 }}>
      <Corner active={["A", "B", "C"]} uid="gall" tags={{ A: "avant", B: "dessus", C: "après" }} />
    </div>
  </>
);

const End: React.FC = () => (
  <>
    <Title text={"Commente\n*A, B ou C.*"} size={132} style={{ position: "absolute", left: M, top: 170 }} />
    <Body text="Ajoute le virage où tu le sens le plus." size={42} tone="white" style={{ position: "absolute", left: M, right: M, top: 485 }} />
    <div style={{ position: "absolute", left: M, right: M, top: 610, display: "flex", flexDirection: "column", gap: 20 }}>
      {ZONES.map((z) => <Option key={z.id} id={z.id} name={z.name} />)}
    </div>
    <div style={{ position: "absolute", left: M, top: 1110 }}>
      <Lockup height={58} variant="h-dark" />
    </div>
  </>
);

const SLIDES = [
  <Cover />,
  <Sign z="A" text="Tu as lâché le frein et tu es encore loin du point de corde. Tu attends, sans frein ni gaz." />,
  <Sign z="B" text="Tu rajoutes du volant au milieu du virage. L'avant glisse et tu patientes avant de réaccélérer." />,
  <Sign z="C" text="Tu remets les gaz tard. Ou tu dois les relâcher parce que le bord extérieur arrive trop vite." />,
  <Check />,
  <End />,
];

const blobs: Blob[] = Array.from({ length: N }, (_, i) => [
  { x: (i + (i % 2 ? 0.9 : 0.1)) / N, y: 0.92, r: 760, color: "red" as const, op: 0.3 },
  { x: (i + (i % 2 ? 0.12 : 0.92)) / N, y: 0.04, r: 560, color: "orange" as const, op: 0.13 },
]).flat();

export const Quiz: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -f * W, top: 0, width: N * W, height: H }}>
        <SocialBackground width={N * W} height={H} blobs={blobs} vignette={0} />
      </div>
      <Label text="Quiz pilote" color={INK.muted} style={{ position: "absolute", left: M, top: M }} />
      {SLIDES[f]}
      <Footer index={f + 1} total={N} />
    </AbsoluteFill>
  );
};
