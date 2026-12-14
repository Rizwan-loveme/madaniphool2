import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT_BODY, FONT_DISPLAY} from './theme';
import {CharChild} from './CharChild';
import {Fruits, Garden, Glass, MadaniFlower, Plate, Roast} from './Props';

export const Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: C.night}}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="thumbShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#06231D" stopOpacity={0.92} />
            <stop offset="0.45" stopColor="#06231D" stopOpacity={0.35} />
            <stop offset="1" stopColor="#06231D" stopOpacity={0} />
          </linearGradient>
        </defs>
        <Garden />
        <rect width={1080} height={1920} fill="url(#thumbShade)" />

        {/* title banner */}
        <g transform="translate(540 235)">
          <rect x={-480} y={-130} width={960} height={260} rx={64} fill={C.deep} stroke={C.gold} strokeWidth={10} />
          <rect x={-456} y={-106} width={912} height={212} rx={48} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="6 12" />
          <MadaniFlower x={-415} y={0} s={0.62} />
          <MadaniFlower x={415} y={0} s={0.62} />
          <text x={0} y={46} textAnchor="middle" fontFamily={FONT_DISPLAY} fontSize={128} fill={C.ivory}>
            মাদানী ফুল ২ডি
          </text>
        </g>

        {/* topic */}
        <text x={540} y={560} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={104} fill={C.ivory} stroke={C.night} strokeWidth={14} paintOrder="stroke">
          জান্নাতের নেয়ামত
        </text>
        <text x={540} y={690} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={116} fill={C.gold} stroke={C.night} strokeWidth={14} paintOrder="stroke">
          মন যা চাইবে, তাই!
        </text>

        <Glass x={180} y={1100} s={1.1} color="#E8A21C" />
        <Glass x={900} y={1100} s={1.1} />
        <Plate x={290} y={1500} s={1.1}><Fruits /></Plate>
        <Plate x={800} y={1500} s={1.1}><Roast /></Plate>
        <CharChild x={540} y={1760} scale={1.2} mood="happy" armL={50} armR={-50} />

        <g transform="translate(540 1860)">
          <rect x={-360} y={-60} width={720} height={100} rx={50} fill={C.gold} stroke={C.goldDeep} strokeWidth={6} />
          <text x={0} y={20} textAnchor="middle" fontFamily={FONT_BODY} fontWeight={700} fontSize={64} fill={C.night}>
            আসুন ইলম শিখি
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
