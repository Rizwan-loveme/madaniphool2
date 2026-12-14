import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, FONT_BODY, FONT_DISPLAY} from './theme';
import {T} from './data';
import {usePop, useRamp, useT} from './Overlay';
import {CharChild} from './CharChild';
import {CharFather} from './CharFather';
import {CharMother} from './CharMother';
import {Bird, Fruits, Garden, Glass, MadaniFlower, NightMosque, OpenBook, OrnateCard, Petals, Plate, Roast, Studio, Table, ThoughtBubble, Tick, TwoDoors, Crescent} from './Props';

/* ---------- small shared helpers ---------- */

const Pill: React.FC<{x: number; y: number; text: string; size?: number; bg?: string; fg?: string; border?: string; appear?: number}> = ({
  x,
  y,
  text,
  size = 54,
  bg = C.deep,
  fg = C.ivory,
  border = C.gold,
  appear = 1,
}) => {
  const w = Math.max(240, text.length * size * 0.56 + 90);
  const h = size * 1.7;
  return (
    <g transform={`translate(${x} ${y}) scale(${appear})`} opacity={Math.min(1, appear * 1.5)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={bg} stroke={border} strokeWidth={6} />
      <text x={0} y={size * 0.34} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={size} fill={fg}>
        {text}
      </text>
    </g>
  );
};

const Rays: React.FC<{x: number; y: number; r?: number; color?: string; op?: number}> = ({x, y, r = 700, color = C.gold, op = 0.14}) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${frame * 0.3})`} opacity={op}>
      {Array.from({length: 12}).map((_, i) => (
        <path key={i} d={`M0 0 L${r * Math.cos((i * Math.PI) / 6 - 0.1)} ${r * Math.sin((i * Math.PI) / 6 - 0.1)} L${r * Math.cos((i * Math.PI) / 6 + 0.1)} ${r * Math.sin((i * Math.PI) / 6 + 0.1)} Z`} fill={color} />
      ))}
    </g>
  );
};

/* ---------- 1. Another hadith about Jannah ---------- */
export const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const a = usePop(T(1));
  const b = usePop(T(4));
  return (
    <g>
      <NightMosque />
      <Rays x={540} y={700} />
      <MadaniFlower x={540} y={460} s={1.7 * a} spin={frame * 0.6} />
      <Pill x={540} y={800} text="জান্নাতের আরেকটি হাদীস" size={62} appear={b} />
      <OpenBook x={540} y={1150} s={1.2} />
    </g>
  );
};

/* ---------- 2. Every delicious food ---------- */
export const SceneFood: React.FC = () => {
  const a = usePop(T(12));
  const b = usePop(T(13));
  const c = usePop(T(11));
  return (
    <g>
      <Garden />
      <Table y={1240} />
      <Plate x={300} y={1220} s={0.9 * a}><Fruits /></Plate>
      <Plate x={790} y={1220} s={0.9 * b}><Roast /></Plate>
      <Pill x={540} y={620} text="প্রত্যেক সুস্বাদু খাবার" size={62} appear={c} />
    </g>
  );
};

/* ---------- 3. Whatever the heart wants ---------- */
export const SceneWish: React.FC = () => {
  const wish = usePop(T(17));
  const come = usePop(T(21));
  return (
    <g>
      <Garden />
      <CharChild x={280} y={1500} scale={1.0} mood={come > 0.5 ? 'happy' : 'think'} lookX={0.8} />
      <ThoughtBubble x={720} y={680} w={520} h={360} appear={wish}>
        <g transform="translate(0 90)"><Fruits /></g>
      </ThoughtBubble>
      <Table y={1300} />
      <Rays x={760} y={1220} r={320 * come} op={0.25} />
      <Plate x={760} y={1280} s={come}><Fruits /></Plate>
      <Pill x={540} y={340} text="মন যা চাইবে, সাথে সাথে সামনে" size={52} appear={come} />
    </g>
  );
};

/* ---------- 4. Sees a bird ---------- */
export const SceneBird: React.FC = () => {
  const t = useT();
  const bird = usePop(T(27));
  const wish = usePop(T(30));
  return (
    <g>
      <Garden />
      <path d="M1080 660 Q820 690 560 640" stroke="#6B4A2C" strokeWidth={30} fill="none" strokeLinecap="round" />
      <g transform={`translate(0 ${Math.sin(t * 3) * 6})`}>
        <Bird x={730} y={560} s={1.1 * bird} />
      </g>
      <CharChild x={300} y={1520} scale={1.0} mood="think" lookX={1} />
      <ThoughtBubble x={620} y={960} w={440} h={300} appear={wish}>
        <g transform="translate(-10 70)"><Roast /></g>
      </ThoughtBubble>
    </g>
  );
};

/* ---------- 5. Roasted meat appears, Allahu akbar ---------- */
export const SceneRoast: React.FC = () => {
  const meat = usePop(T(36));
  const akbar = usePop(T(43));
  return (
    <g>
      <Garden />
      <Table y={1260} />
      <Rays x={540} y={1140} r={620 * meat} op={0.22} />
      <Plate x={540} y={1240} s={1.7 * meat}><Roast /></Plate>
      <Pill x={540} y={440} text="ভুনা মাংস উপস্থিত" size={64} appear={meat} />
      <Pill x={540} y={640} text="আল্লাহু আকবার" size={84} appear={akbar} bg={C.gold} fg={C.night} border={C.goldDeep} />
    </g>
  );
};

/* ---------- 6. Water glass comes to hand ---------- */
export const SceneWater: React.FC = () => {
  const wish = usePop(T(45));
  const fly = useRamp(T(50), T(54) + 0.3);
  return (
    <g>
      <Garden />
      <CharChild x={330} y={1520} scale={1.05} mood={fly > 0.9 ? 'happy' : 'think'} armR={-80} lookX={0.8} />
      <ThoughtBubble x={700} y={620} w={420} h={320} appear={wish * (1 - fly)}>
        <Glass x={0} y={100} s={0.8} />
      </ThoughtBubble>
      <Glass x={1150 - 650 * fly} y={1200 - Math.sin(fly * Math.PI) * 280} s={0.75} />
      <Pill x={540} y={340} text="পানি ভর্তি গ্লাস হাতে" size={60} appear={fly} />
    </g>
  );
};

/* ---------- 7. Water, milk, honey, sharab ---------- */
export const SceneDrinks: React.FC = () => {
  const list = [
    {at: T(58), name: 'পানি', color: '#9FD3F0', x: 300, y: 820},
    {at: T(59), name: 'দুধ', color: '#FFFDF5', x: 780, y: 820},
    {at: T(60), name: 'মধু', color: '#E8A21C', x: 300, y: 1340},
    {at: T(61), name: 'শরাব', color: '#C94F7C', x: 780, y: 1340},
  ];
  const pops = [usePop(list[0].at), usePop(list[1].at), usePop(list[2].at), usePop(list[3].at)];
  return (
    <g>
      <NightMosque />
      <Rays x={540} y={900} r={900} op={0.12} />
      <Pill x={540} y={360} text="পরিমাণমতো" size={66} appear={usePop(T(57))} />
      {list.map((d, i) => (
        <g key={d.name}>
          <Glass x={d.x} y={d.y} s={1.15 * pops[i]} color={d.color} />
          <Pill x={d.x} y={d.y + 90} text={d.name} size={54} appear={pops[i]} />
        </g>
      ))}
    </g>
  );
};

/* ---------- 8. Not a drop more, not a drop less ---------- */
export const SceneExact: React.FC = () => {
  const fill = useRamp(T(64), T(68));
  const more = usePop(T(67));
  const less = usePop(T(74));
  return (
    <g>
      <Studio />
      <Glass x={540} y={1250} s={2.6} level={0.75 * fill} />
      <path d="M250 821 H830" stroke={C.gold} strokeWidth={9} strokeDasharray="24 18" />
      <Tick x={900} y={821} size={60} appear={usePop(T(68))} />
      <Pill x={540} y={440} text="এক ফোঁটা বেশিও না" size={62} appear={more} bg={C.coral} border={C.white} />
      <Pill x={540} y={1420} text="এক ফোঁটা কমও না" size={62} appear={less} bg={C.coral} border={C.white} />
    </g>
  );
};

/* ---------- 9. The glass returns to its place ---------- */
export const SceneReturn: React.FC = () => {
  const drink = useRamp(T(78), T(80));
  const back = useRamp(T(83), T(87) + 0.3);
  const done = usePop(T(82));
  return (
    <g>
      <Garden />
      <rect x={640} y={760} width={380} height={34} rx={14} fill="#8A5A30" stroke="#4E3018" strokeWidth={5} />
      <CharChild x={300} y={1520} scale={1.05} mood="happy" armR={-90} />
      <Glass x={480 + 350 * back} y={1190 - 430 * back - Math.sin(back * Math.PI) * 260} s={0.75} level={0.75 * (1 - drink)} />
      <Pill x={540} y={340} text="গ্লাস আপন জায়গায় ফিরে যাবে" size={52} appear={done} />
    </g>
  );
};

/* ---------- 10. A few samples of Jannah ---------- */
export const SceneSamples: React.FC = () => {
  const open = useRamp(T(90), T(92) + 0.8);
  return (
    <g>
      <NightMosque />
      <svg x={360} y={760} width={360} height={660} viewBox="120 750 360 660"><TwoDoors open={open} /></svg>
      <Pill x={540} y={330} text="জান্নাতের কিছু নমুনা" size={60} appear={usePop(T(90))} />
      <Pill x={540} y={480} text="কিছু নেয়ামতের কথা" size={60} appear={usePop(T(93))} bg={C.leaf} />
      <Pill x={540} y={630} text="কিছু আলোচনা" size={60} appear={usePop(T(99))} />
      <Petals count={18} color={C.gold} />
    </g>
  );
};

/* ---------- 11. Many hadiths and verses ---------- */
export const SceneSources: React.FC = () => (
  <g>
    <NightMosque />
    <Rays x={540} y={900} r={1000} op={0.12} />
    <OpenBook x={540} y={680} s={1.25} />
    <Pill x={540} y={950} text="অসংখ্য হাদীসে পাক" size={64} appear={usePop(T(101))} />
    <OpenBook x={540} y={1250} s={1.25} />
    <Pill x={540} y={1500} text="কুরআনে পাকের আয়াত" size={64} appear={usePop(T(110))} bg={C.leaf} />
  </g>
);

/* ---------- 12. Believers study it, interest grows ---------- */
export const SceneInterest: React.FC = () => {
  const grow = useRamp(T(129), T(132));
  return (
    <g>
      <Studio />
      <CharChild x={300} y={1480} scale={1.0} mood={grow > 0.3 ? 'happy' : 'calm'} armL={-34} armR={34} lookX={0.2} />
      <OpenBook x={300} y={1260} s={0.55} />
      <rect x={760} y={620} width={110} height={820} rx={55} fill="#0A2A22" stroke={C.gold} strokeWidth={8} />
      <rect x={778} y={1422 - 784 * (0.2 + 0.8 * grow)} width={74} height={784 * (0.2 + 0.8 * grow)} rx={37} fill={C.gold} />
      <Pill x={815} y={1520} text="আগ্রহ" size={56} appear={usePop(T(129))} />
      <Pill x={540} y={350} text="মুমিন জান্নাতের আলোচনা শুনলে" size={50} appear={usePop(T(116))} />
      <Pill x={540} y={490} text="বা অধ্যয়ন করলে" size={50} appear={usePop(T(121))} />
    </g>
  );
};

/* ---------- 13. Worship, to please Allah, to attain Jannah ---------- */
export const SceneGoals: React.FC = () => (
  <g>
    <NightMosque />
    <Rays x={540} y={700} r={900} op={0.1} />
    <Pill x={540} y={360} text="ইবাদত ও রিয়াজত" size={70} appear={usePop(T(132))} />
    <Pill x={540} y={540} text="আল্লাহ তা'আলাকে খুশি করা" size={56} appear={usePop(T(136))} bg={C.leaf} />
    <Pill x={540} y={710} text="জান্নাত অর্জন করা" size={60} appear={usePop(T(142))} bg={C.goldDeep} fg={C.night} />
    <rect x={220} y={1420} width={640} height={90} rx={30} fill="#7A2F45" stroke={C.gold} strokeWidth={7} />
    <CharFather x={540} y={1470} scale={0.95} mood="happy" tasbih />
  </g>
);

/* ---------- 14. Let us too engage in worship ---------- */
export const SceneUs: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      <Garden dusk />
      <Rays x={820} y={420} r={1000} op={0.1} />
      <CharMother x={240} y={1490} scale={0.9} mood="happy" />
      <CharFather x={840} y={1490} scale={0.86} mood="happy" tasbih />
      <CharChild x={540} y={1490} scale={0.95} mood="happy" armL={40 + Math.sin(frame / 8) * 5} armR={-40 - Math.sin(frame / 8) * 5} />
      <Pill x={540} y={320} text="আমরাও ইবাদতে লেগে যাই" size={60} appear={usePop(T(146))} />
      <Pill x={540} y={480} text="আল্লাহকে খুশি করি" size={56} appear={usePop(T(151))} bg={C.leaf} />
      <Pill x={540} y={640} text="জান্নাত অর্জন করি" size={56} appear={usePop(T(155))} bg={C.goldDeep} fg={C.night} />
    </g>
  );
};

/* ---------- 15. Durood ---------- */
export const SceneDurood: React.FC = () => {
  const card = usePop(T(158), 15);
  // one Arabic line per phrase: words 158-160, 161-164, 165-167
  const line2 = usePop(T(161), 15);
  const line3 = usePop(T(165), 15);
  return (
    <g>
      <NightMosque />
      <Rays x={540} y={820} r={1100} op={0.12} />
      <Crescent x={540} y={360} r={110} />
      <OrnateCard x={540} y={920} w={960} h={640} appear={card} lineOpacity={[1, line2, line3]} title="দুরূদ শরীফ" arabic lines={['صَلُّوْا عَلَى الْحَبِيْب!', 'صَلَّى اللهُ تَعَالٰى عَلٰى مُحَمَّد', 'صَلَّى اللهُ تَعَالٰى عَلَيْهِ وَسَلَّم']} />
      <Petals count={26} />
    </g>
  );
};

void interpolate;
