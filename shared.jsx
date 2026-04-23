// Shared tokens and primitives for the Manna animation.

const TOKENS = {
  paper:   '#f1ede4',   // warm off-white
  paperDk: '#e6e1d5',
  ink:     '#0e0e0c',
  ink2:    '#2a2722',
  mute:    '#8a857a',
  rule:    '#c9c4b7',
  accent:  '#0e0e0c',   // monochrome — accent is ink
};

const FONT_SANS = 'Helvetica Neue, Helvetica, Arial, sans-serif';
const FONT_MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';

// A section chapter label: tiny mono number + title.
// Made a no-op: we now render a single persistent label at the Video level that
// only swaps text between scenes, avoiding the re-fade-in effect.
function ChapterLabel({ num, title, x, y, color = TOKENS.ink }) {
  return null;
}

// Draw the "Manna" device as clean hairline vector. One button visible.
// Props: x, y, w, h, pressed (0..1), pressFlash (0..1)
function MannaDevice({ x = 0, y = 0, w = 280, pressed = 0, pressFlash = 0, rotation = 0 }) {
  const h = w * 1.55;
  const r = w * 0.18;
  const buttonR = w * 0.22;
  const buttonCx = w / 2;
  const buttonCy = h * 0.62;
  const pressOffset = pressed * 3;
  const flashOpacity = pressFlash * 0.9;

  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w, height: h,
      transform: `rotate(${rotation}deg)`,
    }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
        {/* body */}
        <rect x={1} y={1} width={w - 2} height={h - 2} rx={r} ry={r}
              fill={TOKENS.paper} stroke={TOKENS.ink} strokeWidth={1.25}/>
        {/* speaker grille — small dots top */}
        {Array.from({ length: 7 }).map((_, i) => (
          <circle key={i} cx={w/2 - 36 + i * 12} cy={h * 0.14}
                  r={1.6} fill={TOKENS.ink}/>
        ))}
        {/* brand mark — tiny wordmark */}
        <text x={w/2} y={h * 0.28} textAnchor="middle"
              fontFamily={FONT_SANS} fontSize={11}
              fill={TOKENS.mute} letterSpacing="0.3em">
          MANNA
        </text>
        {/* hairline divider */}
        <line x1={w * 0.18} y1={h * 0.36} x2={w * 0.82} y2={h * 0.36}
              stroke={TOKENS.rule} strokeWidth={0.75}/>
        {/* the button */}
        <g transform={`translate(0, ${pressOffset})`}>
          <circle cx={buttonCx} cy={buttonCy} r={buttonR}
                  fill="none" stroke={TOKENS.ink} strokeWidth={1.25}/>
          <circle cx={buttonCx} cy={buttonCy} r={buttonR - 8}
                  fill={TOKENS.ink}/>
          <text x={buttonCx} y={buttonCy + 4} textAnchor="middle"
                fontFamily={FONT_SANS} fontSize={12} fontWeight={500}
                fill={TOKENS.paper} letterSpacing="0.28em">
            ASK
          </text>
          {/* press flash ring */}
          {flashOpacity > 0 && (
            <circle cx={buttonCx} cy={buttonCy}
                    r={buttonR + pressFlash * 22}
                    fill="none" stroke={TOKENS.ink}
                    strokeWidth={1.25}
                    opacity={1 - pressFlash}/>
          )}
        </g>
        {/* tiny status dot */}
        <circle cx={w * 0.5} cy={h * 0.86} r={2}
                fill={pressed > 0.4 ? TOKENS.ink : TOKENS.rule}/>
      </svg>
    </div>
  );
}

// A tiny cursor/finger depicted as a minimal pointing shape.
function FingerTip({ x, y, angle = -25, size = 1 }) {
  const w = 70 * size, h = 90 * size;
  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      transform: `translate(-50%, -10%) rotate(${angle}deg)`,
      pointerEvents: 'none',
    }}>
      <svg width={w} height={h} viewBox="0 0 70 90">
        {/* stylised fingertip — rounded rect body */}
        <rect x={20} y={22} width={30} height={64} rx={15} ry={15}
              fill={TOKENS.paper} stroke={TOKENS.ink} strokeWidth={1.25}/>
        {/* nail / knuckle line */}
        <line x1={22} y1={34} x2={48} y2={34}
              stroke={TOKENS.ink} strokeWidth={0.75}/>
        <line x1={25} y1={50} x2={45} y2={50}
              stroke={TOKENS.rule} strokeWidth={0.5}/>
      </svg>
    </div>
  );
}

// Waveform SVG path that animates with time. Amplitude = a(t).
function Waveform({ x, y, width = 400, height = 80, amp = 1, phase = 0,
                    color = TOKENS.ink, lineWidth = 1.25, samples = 120 }) {
  const pts = [];
  for (let i = 0; i < samples; i++) {
    const tx = i / (samples - 1);
    // layered sines for a speech-like waveform
    const env = Math.sin(tx * Math.PI); // envelope
    const v =
      Math.sin(tx * 22 + phase) * 0.5 +
      Math.sin(tx * 9 + phase * 0.7) * 0.35 +
      Math.sin(tx * 44 + phase * 1.6) * 0.18;
    const y0 = height / 2 + v * (height / 2 - 4) * env * amp;
    pts.push(`${tx * width},${y0}`);
  }
  const d = 'M ' + pts.join(' L ');
  return (
    <div style={{ position: 'absolute', left: x, top: y }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* baseline */}
        <line x1={0} y1={height/2} x2={width} y2={height/2}
              stroke={TOKENS.rule} strokeWidth={0.5} strokeDasharray="2 4"/>
        <path d={d} fill="none" stroke={color} strokeWidth={lineWidth}
              strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

// Rule line with animated draw-in.
function Rule({ x, y, width = 200, progress = 1, color = TOKENS.rule, thickness = 1 }) {
  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      width: width * progress, height: thickness,
      background: color,
    }}/>
  );
}

Object.assign(window, {
  TOKENS, FONT_SANS, FONT_MONO,
  ChapterLabel, MannaDevice, FingerTip, Waveform, Rule,
});
