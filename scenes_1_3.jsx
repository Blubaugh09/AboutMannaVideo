// Scenes 1–3: One button, What you can ask, Just you and God.

// ── Scene 1: "One button. Any question." ───────────────────────────────────
// Rewrite: establish product → press → question → answer → caption.
// Beats (total 11s):
//  0.0–2.0  Device + open Bible establishing shot. Tagline fades in.
//  2.0–3.2  Finger enters, presses ASK; waveform starts.
//  3.2–5.0  Waveform pulses while user speaks.
//  5.0–6.8  Question bubble "Define faith." (paper, outlined)
//  6.8–9.0  Answer bubble (ink-filled, paper text) with the definition.
//  9.0–11.0 Caption: "About a second from your voice to the answer."
function Scene1({ start, end }) {
  const dur = end - start;
  return (
    <Sprite start={start} end={end}>
      {({ localTime }) => {
        const t = localTime;

        // establishing fade — book + device + tagline in together
        const establishO = interpolate([0.0, 1.0], [0, 1], Easing.easeOutCubic)(t);
        const taglineO   = interpolate([0.4, 1.6], [0, 1], Easing.easeOutCubic)(t);

        // finger
        const fingerY = interpolate(
          [1.8, 2.6, 2.9, 4.8, 5.4],
          [-80, 120, 130, 130, -80],
          Easing.easeInOutCubic)(t);
        const pressed    = interpolate([2.5, 2.8, 4.6, 4.9], [0, 1, 1, 0], Easing.easeInOutQuad)(t);
        const pressFlash = (t > 2.7 && t < 3.6) ? ((t - 2.7) / 0.9) : 0;

        // waveform while pressed
        const waveAmp = interpolate([2.6, 3.0, 4.8, 5.2], [0, 1, 1, 0], Easing.easeInOutCubic)(t);
        const phase = t * 6;

        // question bubble
        const qO = interpolate([5.2, 5.8, 6.8, 7.2], [0, 1, 1, 0.15], Easing.easeInOutCubic)(t);
        const qY = interpolate([5.2, 5.8], [10, 0], Easing.easeOutCubic)(t);
        // keep question visible but dimmed during answer so the exchange reads
        const qFinalO = Math.max(qO,
          interpolate([7.0, 7.4, dur - 1.0, dur - 0.4], [0, 0.35, 0.35, 0], Easing.easeInOutCubic)(t));

        // answer bubble
        const aO = interpolate([6.9, 7.5, dur - 1.0, dur - 0.4], [0, 1, 1, 0], Easing.easeInOutCubic)(t);
        const aY = interpolate([6.9, 7.5], [14, 0], Easing.easeOutCubic)(t);

        // sound waves emanating from speaker during answer
        const arcs = [0, 0.35, 0.7].map(delay => {
          const start0 = 7.2 + delay;
          const p = clamp((t - start0) / 1.3, 0, 1);
          return { p, visible: t > start0 && t < start0 + 1.6 };
        });

        // caption
        const capO = interpolate([9.0, 9.6, dur - 0.3, dur], [0, 1, 1, 0], Easing.easeInOutCubic)(t);

        // device coords
        const devX = 700, devY = 320, devW = 260;
        const buttonCx = devX + devW / 2;
        const buttonCy = devY + devW * 1.55 * 0.62;
        const speakerCx = devX + devW / 2;
        const speakerCy = devY + devW * 1.55 * 0.14;

        return (
          <>
            {/* Establishing: open Bible on the left, device on the right */}
            <div style={{ opacity: establishO }}>
              {/* open Bible — simplified for this scene */}
              <svg width={560} height={400} viewBox="0 0 560 400"
                   style={{ position: 'absolute', left: 160, top: 380 }}>
                <path d="M 20 40 Q 140 20 280 40 L 280 360 Q 140 340 20 360 Z"
                      fill={TOKENS.paper} stroke={TOKENS.ink} strokeWidth={1.25}/>
                <path d="M 280 40 Q 420 20 540 40 L 540 360 Q 420 340 280 360 Z"
                      fill={TOKENS.paper} stroke={TOKENS.ink} strokeWidth={1.25}/>
                <line x1={280} y1={32} x2={280} y2={362} stroke={TOKENS.ink} strokeWidth={0.75}/>
                <text x={150} y={58} textAnchor="middle" fontFamily={FONT_SANS}
                      fontSize={10} fontWeight={500} fill={TOKENS.mute} letterSpacing="0.24em">
                  HEBREWS · 11
                </text>
                <text x={410} y={58} textAnchor="middle" fontFamily={FONT_SANS}
                      fontSize={10} fontWeight={500} fill={TOKENS.mute} letterSpacing="0.24em">
                  HEBREWS
                </text>
                <line x1={50} y1={68} x2={260} y2={68} stroke={TOKENS.rule} strokeWidth={0.5}/>
                <line x1={300} y1={68} x2={520} y2={68} stroke={TOKENS.rule} strokeWidth={0.5}/>
                {/* body text lines */}
                {Array.from({ length: 14 }).map((_, i) => (
                  <React.Fragment key={i}>
                    <line x1={50} y1={90 + i * 18} x2={260 - (i % 3) * 14}
                          y2={90 + i * 18} stroke={TOKENS.rule} strokeWidth={0.75}/>
                    <line x1={300} y1={90 + i * 18} x2={520 - (i % 4) * 12}
                          y2={90 + i * 18} stroke={TOKENS.rule} strokeWidth={0.75}/>
                  </React.Fragment>
                ))}
                {/* highlighted verse line — subtle ink marker */}
                <rect x={48} y={204} width={216} height={14}
                      fill={TOKENS.ink} opacity={0.06}/>
              </svg>

              {/* device */}
              <MannaDevice x={devX} y={devY} w={devW}
                           pressed={pressed} pressFlash={pressFlash}/>

              {/* caption under device */}
              <div style={{
                position: 'absolute', left: devX, top: devY + devW * 1.55 + 28,
                width: devW, textAlign: 'center',
                fontFamily: FONT_MONO, fontSize: 12,
                color: TOKENS.mute, letterSpacing: '0.22em',
              }}>
                THE DEVICE
              </div>
              <div style={{
                position: 'absolute', left: 160, top: 380 + 400 + 28,
                width: 560, textAlign: 'center',
                fontFamily: FONT_MONO, fontSize: 12,
                color: TOKENS.mute, letterSpacing: '0.22em',
              }}>
                YOUR BIBLE
              </div>
            </div>

            {/* Big centered tagline — top of frame, under chapter label */}
            <div style={{
              position: 'absolute', left: 0, right: 0, top: 180,
              textAlign: 'center',
              opacity: taglineO,
              transform: `translateY(${(1 - taglineO) * 8}px)`,
              fontFamily: FONT_SANS, color: TOKENS.ink,
              fontSize: 64, fontWeight: 300, letterSpacing: '-0.03em',
              lineHeight: 1,
            }}>
              One button. Any question.
            </div>
            <div style={{
              position: 'absolute', left: 0, right: 0, top: 260,
              textAlign: 'center',
              opacity: taglineO * 0.8,
              fontFamily: FONT_SANS, color: TOKENS.mute,
              fontSize: 22, fontWeight: 300, letterSpacing: '-0.005em',
            }}>
              A standalone companion for reading Scripture.
            </div>

            {/* finger */}
            <div style={{
              position: 'absolute',
              left: buttonCx, top: buttonCy + fingerY,
              transform: 'translate(-50%, -100%)',
              opacity: clamp(1 - Math.abs(fingerY + 80) / 120, 0, 1),
            }}>
              <FingerTip x={0} y={0} angle={-18} size={1.55}/>
            </div>

            {/* Waveform above device while pressed */}
            {waveAmp > 0.01 && (
              <div style={{ position: 'absolute', left: devX - 100, top: 220, opacity: waveAmp }}>
                <Waveform x={0} y={0} width={460} height={70} amp={waveAmp} phase={phase}/>
              </div>
            )}

            {/* Speaker sound wave arcs during answer */}
            {arcs.map((a, i) => a.visible && (
              <div key={i} style={{
                position: 'absolute',
                left: speakerCx - 200, top: speakerCy - 100,
                opacity: 1 - a.p,
                pointerEvents: 'none',
              }}>
                <svg width={400} height={200} viewBox="-200 -100 400 200">
                  <path d={`M ${-80 - a.p*80} ${-a.p*30} Q 0 ${-80 - a.p*60} ${80 + a.p*80} ${-a.p*30}`}
                        fill="none" stroke={TOKENS.ink} strokeWidth={1.25}/>
                </svg>
              </div>
            ))}

            {/* Question bubble — right of device, paper with outline */}
            <div style={{
              position: 'absolute', left: 1080, top: 360 + qY,
              opacity: qFinalO,
            }}>
              <div style={{
                padding: '22px 32px',
                border: `1.25px solid ${TOKENS.ink}`,
                borderRadius: 28,
                background: TOKENS.paper,
                fontFamily: FONT_SANS, fontSize: 32, fontWeight: 400,
                color: TOKENS.ink, letterSpacing: '-0.01em',
                position: 'relative', maxWidth: 520,
              }}>
                <span style={{
                  fontFamily: FONT_MONO, fontSize: 11,
                  color: TOKENS.mute, letterSpacing: '0.18em',
                  display: 'block', marginBottom: 6,
                }}>YOU ASK</span>
                "Define faith."
                <div style={{
                  position: 'absolute', left: -12, bottom: 24,
                  width: 24, height: 24,
                  background: TOKENS.paper,
                  borderLeft: `1.25px solid ${TOKENS.ink}`,
                  borderBottom: `1.25px solid ${TOKENS.ink}`,
                  transform: 'rotate(45deg)',
                }}/>
              </div>
            </div>

            {/* Answer bubble — below question, ink-filled, paper text */}
            {aO > 0.01 && (
              <div style={{
                position: 'absolute', left: 1080, top: 520 + aY,
                opacity: aO, maxWidth: 680,
              }}>
                <div style={{
                  padding: '26px 34px',
                  borderRadius: 28,
                  background: TOKENS.ink,
                  fontFamily: FONT_SANS, fontSize: 28, fontWeight: 300,
                  color: TOKENS.paper, letterSpacing: '-0.005em',
                  lineHeight: 1.35,
                  position: 'relative',
                }}>
                  <span style={{
                    fontFamily: FONT_MONO, fontSize: 11,
                    color: TOKENS.paperDk, letterSpacing: '0.18em',
                    display: 'block', marginBottom: 8, opacity: 0.7,
                  }}>MANNA SPEAKS</span>
                  "Faith — complete trust or confidence in someone or something.
                  Hebrews 11:1: now faith is the assurance of things hoped for,
                  the conviction of things not seen."
                  <div style={{
                    position: 'absolute', left: -12, top: 24,
                    width: 24, height: 24,
                    background: TOKENS.ink,
                    transform: 'rotate(45deg)',
                  }}/>
                </div>
              </div>
            )}

            {/* Caption */}
            <div style={{
              position: 'absolute', left: 0, right: 0, bottom: 120,
              textAlign: 'center',
              opacity: capO,
              transform: `translateY(${(1 - capO) * 8}px)`,
              fontFamily: FONT_SANS,
              color: TOKENS.ink2,
              fontSize: 30, letterSpacing: '-0.01em',
              fontWeight: 300,
            }}>
              About a second from your voice to the answer.
            </div>
          </>
        );
      }}
    </Sprite>
  );
}

// ── Scene 2: "What you can ask" ────────────────────────────────────────────
function Scene2({ start, end }) {
  const items = [
    { k: 'READ',            q: '"Read Romans chapter 8."' },
    { k: 'DEFINE',          q: '"What does justification mean?"' },
    { k: 'CROSS-REFERENCE', q: '"Related verses for John 3:16."' },
    { k: "STRONG'S",        q: '"Strong\'s for \u2018grace\u2019 in Ephesians 2."' },
    { k: 'NOTE',            q: '"Save a note — verse 5 is important."' },
    { k: 'READING PLAN',    q: "\"Read today\u2019s reading.\"" },
  ];
  return (
    <Sprite start={start} end={end}>
      {({ localTime }) => {
        const t = localTime;
        // grid coords
        const cols = 3, rows = 2;
        const cellW = 480, cellH = 280;
        const gridW = cols * cellW;
        const gridH = rows * cellH;
        const ox = (1920 - gridW) / 2;
        const oy = 260;

        return (
          <>
            <ChapterLabel num={2} title="Things you can ask out loud" x={96} y={72}/>

            {items.map((it, i) => {
              const col = i % cols;
              const row = Math.floor(i / cols);
              const appear = 0.9 + i * 0.35;
              const vanish = (end - start) - 0.6;
              const o = interpolate(
                [appear - 0.3, appear + 0.3, vanish, vanish + 0.5],
                [0, 1, 1, 0], Easing.easeInOutCubic)(t);
              const ty = interpolate([appear - 0.3, appear + 0.3], [12, 0], Easing.easeOutCubic)(t);

              return (
                <div key={i} style={{
                  position: 'absolute',
                  left: ox + col * cellW,
                  top: oy + row * cellH,
                  width: cellW, height: cellH,
                  padding: '40px 44px',
                  boxSizing: 'border-box',
                  borderRight: col < cols - 1 ? `1px solid ${TOKENS.rule}` : 'none',
                  borderBottom: row < rows - 1 ? `1px solid ${TOKENS.rule}` : 'none',
                  opacity: o,
                  transform: `translateY(${ty}px)`,
                  fontFamily: FONT_SANS,
                  color: TOKENS.ink,
                  display: 'flex', flexDirection: 'column',
                  justifyContent: 'space-between',
                }}>
                  <div style={{
                    fontFamily: FONT_MONO,
                    fontSize: 14,
                    letterSpacing: '0.18em',
                    color: TOKENS.mute,
                  }}>
                    {String(i + 1).padStart(2, '0')} &nbsp; {it.k}
                  </div>
                  <div style={{
                    fontSize: 36, fontWeight: 400,
                    letterSpacing: '-0.015em',
                    lineHeight: 1.2,
                    color: TOKENS.ink,
                  }}>
                    {it.q}
                  </div>
                </div>
              );
            })}
          </>
        );
      }}
    </Sprite>
  );
}

// ── Scene 3: "Just you and God" — split comparison ────────────────────────
function Scene3({ start, end }) {
  return (
    <Sprite start={start} end={end}>
      {({ localTime }) => {
        const t = localTime;
        const dur = end - start;

        // divider draws in 0.3-1.3
        const divP = interpolate([0.4, 1.6], [0, 1], Easing.easeInOutCubic)(t);

        // left side (phone w/ notifications) fades in
        const leftO = interpolate([0.6, 1.6, dur - 0.6, dur], [0, 1, 1, 0], Easing.easeInOutCubic)(t);
        // right side (Bible + device) fades in later
        const rightO = interpolate([1.6, 2.6, dur - 0.6, dur], [0, 1, 1, 0], Easing.easeInOutCubic)(t);

        // notifications cascade
        const notifCount = 14;

        // caption builds late
        const capO = interpolate([3.4, 4.4, dur - 0.6, dur], [0, 1, 1, 0], Easing.easeInOutCubic)(t);

        return (
          <>
            <ChapterLabel num={3} title="Just you and God." x={96} y={72}/>

            {/* central vertical rule */}
            <div style={{
              position: 'absolute',
              left: 960, top: 200,
              width: 1, height: 560 * divP,
              background: TOKENS.rule,
              transform: 'translateX(-50%)',
            }}/>

            {/* LEFT — phone with notifications */}
            <div style={{
              position: 'absolute', left: 180, top: 220, width: 720,
              opacity: leftO,
              fontFamily: FONT_SANS, color: TOKENS.ink,
            }}>
              <div style={{
                fontFamily: FONT_MONO, fontSize: 13,
                letterSpacing: '0.18em', color: TOKENS.mute,
              }}>
                BEFORE
              </div>
              <div style={{
                display: 'flex', alignItems: 'flex-start', gap: 48, marginTop: 36,
              }}>
                {/* phone */}
                <div style={{
                  width: 220, height: 440,
                  border: `1.25px solid ${TOKENS.ink}`,
                  borderRadius: 28,
                  background: TOKENS.paper,
                  position: 'relative',
                  flexShrink: 0,
                }}>
                  {/* speaker slot */}
                  <div style={{
                    position: 'absolute', top: 18, left: '50%',
                    width: 60, height: 4,
                    background: TOKENS.rule, borderRadius: 2,
                    transform: 'translateX(-50%)',
                  }}/>
                  {/* screen with a tiny home indicator */}
                  <div style={{
                    position: 'absolute', inset: '40px 18px 40px 18px',
                    border: `1px solid ${TOKENS.rule}`,
                    borderRadius: 14,
                  }}/>
                  {/* red-dot badge count on the face */}
                  <div style={{
                    position: 'absolute', top: 76, left: '50%',
                    transform: 'translateX(-50%)',
                    fontFamily: FONT_SANS, fontSize: 68, fontWeight: 300,
                    color: TOKENS.ink,
                    letterSpacing: '-0.03em',
                  }}>
                    14
                  </div>
                  <div style={{
                    position: 'absolute', top: 160, left: 0, right: 0,
                    textAlign: 'center',
                    fontFamily: FONT_MONO, fontSize: 12,
                    letterSpacing: '0.16em', color: TOKENS.mute,
                  }}>
                    NOTIFICATIONS
                  </div>
                </div>
                {/* stack of badge rows cascading */}
                <div style={{
                  display: 'flex', flexDirection: 'column', gap: 10,
                  marginTop: 30, flex: 1,
                }}>
                  {Array.from({ length: notifCount }).map((_, i) => {
                    const appear = 1.4 + i * 0.08;
                    const a = clamp((t - appear) / 0.35, 0, 1);
                    const labels = [
                      'Slack · #general', 'Mail · 3 new', 'Calendar · 10 min',
                      'News · Breaking', 'Messages · Mom', 'Instagram', 'X', 'Maps',
                      'Weather · Rain', 'Uber · Promo', 'Amazon · Shipped',
                      'YouTube · Live', 'LinkedIn · 2', 'Spotify · New',
                    ];
                    return (
                      <div key={i} style={{
                        opacity: a,
                        transform: `translateX(${(1 - a) * 12}px)`,
                        fontFamily: FONT_MONO, fontSize: 12,
                        letterSpacing: '0.04em',
                        color: TOKENS.ink2,
                        display: 'flex', alignItems: 'center', gap: 10,
                      }}>
                        <span style={{
                          width: 6, height: 6, borderRadius: 3,
                          background: TOKENS.ink,
                          display: 'inline-block',
                        }}/>
                        {labels[i]}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT — open Bible + device */}
            <div style={{
              position: 'absolute', left: 1020, top: 220, width: 780,
              opacity: rightO,
              fontFamily: FONT_SANS, color: TOKENS.ink,
            }}>
              <div style={{
                fontFamily: FONT_MONO, fontSize: 13,
                letterSpacing: '0.18em', color: TOKENS.mute,
              }}>
                WITH MANNA
              </div>

              {/* open book as two hairline pages */}
              <div style={{
                marginTop: 36, position: 'relative',
                width: 680, height: 440,
              }}>
                <svg width={680} height={440} viewBox="0 0 680 440"
                     style={{ position: 'absolute', inset: 0 }}>
                  {/* left page */}
                  <path d="M 20 40 Q 180 20 340 40 L 340 400 Q 180 380 20 400 Z"
                        fill={TOKENS.paper} stroke={TOKENS.ink} strokeWidth={1.25}/>
                  {/* right page */}
                  <path d="M 340 40 Q 500 20 660 40 L 660 400 Q 500 380 340 400 Z"
                        fill={TOKENS.paper} stroke={TOKENS.ink} strokeWidth={1.25}/>
                  {/* spine */}
                  <line x1={340} y1={32} x2={340} y2={404}
                        stroke={TOKENS.ink} strokeWidth={0.75}/>
                  {/* Book headers — chapter name on left running header, page folio on right */}
                  <text x={180} y={58} textAnchor="middle"
                        fontFamily={FONT_SANS} fontSize={11}
                        fontWeight={500} fill={TOKENS.mute} letterSpacing="0.24em">
                    GENESIS · 1
                  </text>
                  <text x={500} y={58} textAnchor="middle"
                        fontFamily={FONT_SANS} fontSize={11}
                        fontWeight={500} fill={TOKENS.mute} letterSpacing="0.24em">
                    GENESIS
                  </text>
                  <line x1={50} y1={70} x2={310} y2={70} stroke={TOKENS.rule} strokeWidth={0.5}/>
                  <line x1={370} y1={70} x2={630} y2={70} stroke={TOKENS.rule} strokeWidth={0.5}/>

                  {/* Chapter heading — big "1" sits on the LEFT page, where the chapter begins */}
                  <text x={180} y={102} textAnchor="middle"
                        fontFamily={FONT_SANS} fontSize={22}
                        fontWeight={300} fill={TOKENS.ink} letterSpacing="0.1em">
                    1
                  </text>

                  {/* Genesis 1 verses — real text, set as <text> with small line-heights */}
                  {(() => {
                    const verses = [
                      { n: '1',  t: 'In the beginning God created the' },
                      { n: '',   t: 'heavens and the earth.' },
                      { n: '2',  t: 'Now the earth was formless and void,' },
                      { n: '',   t: 'and darkness was over the surface of' },
                      { n: '',   t: 'the deep. And the Spirit of God was' },
                      { n: '',   t: 'hovering over the surface of the waters.' },
                      { n: '3',  t: 'And God said, "Let there be light,"' },
                      { n: '',   t: 'and there was light.' },
                      { n: '4',  t: 'And God saw that the light was good,' },
                      { n: '',   t: 'and He separated the light from the' },
                      { n: '',   t: 'darkness.' },
                      { n: '5',  t: 'God called the light "day," and the' },
                      { n: '',   t: 'darkness He called "night."' },
                      { n: '',   t: 'And there was evening, and there was' },
                      { n: '',   t: 'morning — the first day.' },
                    ];
                    const rightVerses = [
                      { n: '6',  t: 'And God said, "Let there be an' },
                      { n: '',   t: 'expanse between the waters, to' },
                      { n: '',   t: 'separate the waters from the waters."' },
                      { n: '7',  t: 'So God made the expanse and' },
                      { n: '',   t: 'separated the waters beneath it from' },
                      { n: '',   t: 'the waters above. And it was so.' },
                      { n: '8',  t: 'God called the expanse "sky."' },
                      { n: '',   t: 'And there was evening, and there was' },
                      { n: '',   t: 'morning — the second day.' },
                      { n: '9',  t: 'And God said, "Let the waters under' },
                      { n: '',   t: 'the sky be gathered into one place,' },
                      { n: '',   t: 'so that the dry land may appear."' },
                      { n: '',   t: 'And it was so.' },
                      { n: '10', t: 'God called the dry land "earth," and' },
                      { n: '',   t: 'the gathered waters He called "seas."' },
                    ];
                    const renderCol = (rows, colX) => rows.map((v, i) => (
                      <text key={colX + '-' + i}
                            x={colX} y={130 + i * 17}
                            fontFamily={FONT_SANS} fontSize={11}
                            fill={TOKENS.ink} letterSpacing="0.005em">
                        {v.n && (
                          <tspan fontSize={8} fontWeight={600}
                                 dy={-2} fill={TOKENS.mute}>
                            {v.n + ' '}
                          </tspan>
                        )}
                        <tspan dy={v.n ? 2 : 0}>{v.t}</tspan>
                      </text>
                    ));
                    return (
                      <>
                        {renderCol(verses, 50)}
                        {renderCol(rightVerses, 370)}
                      </>
                    );
                  })()}
                </svg>

                {/* device sitting next to book — bottom right corner */}
                <div style={{
                  position: 'absolute', right: -20, bottom: -10,
                }}>
                  <MannaDevice x={0} y={0} w={150} rotation={8}/>
                </div>
              </div>
            </div>

            {/* Caption */}
            <div style={{
              position: 'absolute', left: 0, right: 0, bottom: 92,
              textAlign: 'center',
              opacity: capO,
              fontFamily: FONT_SANS, color: TOKENS.ink2,
              fontSize: 26, fontWeight: 300, letterSpacing: '-0.005em',
              lineHeight: 1.5,
              padding: '0 200px',
            }}>
              No screen to glance at. No app to unlock. No notifications waiting on the other
              side. Press, ask, listen — and the Book in your hands stays open.
            </div>
          </>
        );
      }}
    </Sprite>
  );
}

Object.assign(window, { Scene1, Scene2, Scene3 });
