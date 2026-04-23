// Scenes 4–7: Privacy, Deeper study, Remembers, What's inside.

// ── Scene 4: "Nothing leaves your home" ────────────────────────────────────
function Scene4({ start, end }) {
  const lines = [
    'No cloud. No internet required.',
    'The microphone only listens while you hold the button.',
    'No account, no tracking, no subscription.',
  ];
  return (
    <Sprite start={start} end={end}>
      {({ localTime }) => {
        const t = localTime;
        const dur = end - start;
        const outO = interpolate([dur - 0.5, dur], [1, 0], Easing.easeInOutCubic)(t);

        // device sitting center-left, with a subtle "dome" of privacy around it
        const domeP = interpolate([0.8, 2.2], [0, 1], Easing.easeInOutCubic)(t);

        return (
          <div style={{ opacity: outO }}>
            <ChapterLabel num={4} title="Nothing leaves your home." x={96} y={72}/>

            {/* device + privacy dome on the left */}
            <div style={{ position: 'absolute', left: 220, top: 280 }}>
              {/* dashed arc dome */}
              <svg width={560} height={560} viewBox="0 0 560 560"
                   style={{ position: 'absolute', left: -80, top: -60 }}>
                <path d={`M 40 420 Q 280 ${420 - 360 * domeP} 520 420`}
                      fill="none" stroke={TOKENS.ink} strokeWidth={1}
                      strokeDasharray="3 8" opacity={domeP * 0.6}/>
                <path d={`M 100 420 Q 280 ${420 - 280 * domeP} 460 420`}
                      fill="none" stroke={TOKENS.ink} strokeWidth={1}
                      strokeDasharray="3 8" opacity={domeP * 0.4}/>
                {/* ground line */}
                <line x1={20} y1={420} x2={540} y2={420}
                      stroke={TOKENS.rule} strokeWidth={0.75}/>
                {/* tiny floorplan marker */}
                <text x={280} y={450} textAnchor="middle"
                      fontFamily={FONT_MONO} fontSize={11}
                      fill={TOKENS.mute} letterSpacing="0.16em">
                  YOUR HOME
                </text>
              </svg>
              <div style={{ position: 'absolute', left: 170, top: 80 }}>
                <MannaDevice x={0} y={0} w={220}/>
              </div>
            </div>

            {/* 3 lines stacked on the right */}
            <div style={{
              position: 'absolute', left: 960, top: 280, right: 120,
              fontFamily: FONT_SANS, color: TOKENS.ink,
            }}>
              {lines.map((line, i) => {
                const appear = 1.0 + i * 0.75;
                const o = interpolate([appear, appear + 0.5], [0, 1], Easing.easeOutCubic)(t);
                const ty = interpolate([appear, appear + 0.5], [10, 0], Easing.easeOutCubic)(t);
                return (
                  <div key={i} style={{
                    marginBottom: 48, opacity: o,
                    transform: `translateY(${ty}px)`,
                  }}>
                    <div style={{
                      fontFamily: FONT_MONO, fontSize: 13,
                      letterSpacing: '0.18em', color: TOKENS.mute,
                      marginBottom: 14,
                    }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div style={{
                      fontSize: 44, fontWeight: 400,
                      letterSpacing: '-0.02em', lineHeight: 1.2,
                    }}>
                      {line}
                    </div>
                    <div style={{
                      width: 80, height: 1, background: TOKENS.rule,
                      marginTop: 20,
                    }}/>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ── Scene 5: "Deeper study, in seconds" ────────────────────────────────────
function Scene5({ start, end }) {
  const bullets = [
    "Every Strong's word. Hebrew and Greek, on demand.",
    'Every cross-reference, spoken aloud.',
    'A full dictionary of biblical terms.',
  ];
  return (
    <Sprite start={start} end={end}>
      {({ localTime }) => {
        const t = localTime;
        const dur = end - start;
        const outO = interpolate([dur - 0.5, dur], [1, 0], Easing.easeInOutCubic)(t);

        // three browser tabs collapse INTO the manna device
        // 0.0-1.0 tabs appear spread out
        // 1.0-3.6 tabs fly/shrink toward device center, fade out
        // 3.6+   device slides up to fill the former tab area, bullets appear
        const collapseP = interpolate([1.2, 3.4], [0, 1], Easing.easeInOutCubic)(t);
        const tabsO = interpolate([0.4, 1.0], [0, 1], Easing.easeOutCubic)(t);

        // device starts at bottom-right of the panel, moves to center after absorb
        const deviceStartX = 560;
        const deviceStartY = 360;
        const deviceEndX   = 360;  // center of the 720-wide panel
        const deviceEndY   = 220;  // middle vertical where tabs used to be
        // slide happens 3.4 → 4.2 (after absorb)
        const slideP = interpolate([3.5, 4.4], [0, 1], Easing.easeInOutCubic)(t);
        const deviceCenterX = deviceStartX + (deviceEndX - deviceStartX) * slideP;
        const deviceCenterY = deviceStartY + (deviceEndY - deviceStartY) * slideP;
        const deviceW = 180;
        // absorb ring progress (independent of device transform to avoid jitter)
        const ringP = interpolate([3.1, 4.0], [0, 1], Easing.easeOutCubic)(t);
        const ringVisible = ringP > 0.02 && ringP < 0.99;

        return (
          <div style={{ opacity: outO }}>
            <ChapterLabel num={5} title="Deeper study, in seconds." x={96} y={72}/>

            {/* LEFT — tabs collapsing into device */}
            <div style={{
              position: 'absolute', left: 180, top: 280, width: 720, height: 540,
            }}>
              <div style={{
                fontFamily: FONT_MONO, fontSize: 13, letterSpacing: '0.18em',
                color: TOKENS.mute, marginBottom: 28,
                opacity: interpolate([0.2, 0.8, dur - 0.6, dur], [0, 1, 1, 0], Easing.easeInOutCubic)(t),
              }}>
                BEFORE — THREE BROWSER TABS
              </div>

              {/* Absorb ring — rendered OUTSIDE the device transform to avoid jitter */}
              {ringVisible && (
                <svg width={420} height={420}
                     style={{
                       position: 'absolute',
                       left: deviceCenterX - 210,
                       top:  deviceCenterY - 210,
                       pointerEvents: 'none',
                     }}
                     viewBox="-210 -210 420 420">
                  <circle cx={0} cy={0} r={50 + ringP * 140}
                          fill="none" stroke={TOKENS.ink}
                          strokeWidth={1} opacity={1 - ringP}/>
                  <circle cx={0} cy={0} r={30 + ringP * 100}
                          fill="none" stroke={TOKENS.ink}
                          strokeWidth={1} opacity={(1 - ringP) * 0.5}/>
                </svg>
              )}

              {/* Manna device — translates into place; no scale transform, no jitter */}
              <div style={{
                position: 'absolute',
                left: deviceCenterX,
                top:  deviceCenterY,
                transform: 'translate(-50%, -50%)',
              }}>
                <MannaDevice x={0} y={0} w={deviceW}/>
              </div>

              {/* Three tabs — each animates from spread position toward device */}
              {[0, 1, 2].map(i => {
                const label = ["Strong's · H3056", 'Bible Hub · John 3:16', 'BlueLetter · Cross-refs'][i];
                // starting spread positions (left, top within the 720 panel)
                const startPos = [
                  { x: 20,  y: 70,  rot: -4 },
                  { x: 110, y: 170, rot:  0 },
                  { x: 200, y: 270, rot:  3 },
                ][i];
                // end position (device center, minus half tab for centering later)
                const endX = deviceCenterX;
                const endY = deviceCenterY;

                // each tab collapses on a slightly staggered schedule
                const tabCollapse = interpolate(
                  [1.2 + i * 0.15, 3.0 + i * 0.15], [0, 1],
                  Easing.easeInOutCubic)(t);

                const curX = startPos.x + (endX - startPos.x) * tabCollapse;
                const curY = startPos.y + (endY - startPos.y) * tabCollapse;
                const tabW = 360 * (1 - tabCollapse * 0.92);
                const tabH = 180 * (1 - tabCollapse * 0.92);
                const tabO = tabsO * (1 - Math.pow(tabCollapse, 2));
                const rot = startPos.rot * (1 - tabCollapse);

                return (
                  <div key={i} style={{
                    position: 'absolute',
                    left: curX, top: curY,
                    width: tabW, height: tabH,
                    transform: `translate(-50%, -50%) rotate(${rot}deg)`,
                    border: `1.25px solid ${TOKENS.ink}`,
                    borderRadius: 10,
                    background: TOKENS.paper,
                    padding: tabCollapse > 0.6 ? 0 : '12px 16px',
                    boxSizing: 'border-box',
                    opacity: tabO,
                    overflow: 'hidden',
                    boxShadow: `0 ${2 + (1-tabCollapse)*4}px ${6 + (1-tabCollapse)*12}px rgba(14,14,12,0.06)`,
                  }}>
                    {tabCollapse < 0.7 && (
                      <>
                        <div style={{
                          display: 'flex', gap: 6, alignItems: 'center',
                          fontFamily: FONT_MONO, fontSize: 10,
                          color: TOKENS.mute, letterSpacing: '0.08em',
                          whiteSpace: 'nowrap', overflow: 'hidden',
                        }}>
                          <span style={{ width: 5, height: 5, borderRadius: 3,
                                         background: TOKENS.rule, display: 'inline-block' }}/>
                          <span style={{ width: 5, height: 5, borderRadius: 3,
                                         background: TOKENS.rule, display: 'inline-block' }}/>
                          <span style={{ width: 5, height: 5, borderRadius: 3,
                                         background: TOKENS.rule, display: 'inline-block' }}/>
                          <span style={{ marginLeft: 8 }}>{label}</span>
                        </div>
                        {Array.from({ length: 5 }).map((_, j) => (
                          <div key={j} style={{
                            height: 1, background: TOKENS.rule,
                            marginTop: 12, width: `${80 - j * 10}%`,
                          }}/>
                        ))}
                      </>
                    )}
                  </div>
                );
              })}

              {/* caption "→ one button" appears after collapse */}
              <div style={{
                position: 'absolute', left: 0, right: 0, bottom: 20,
                textAlign: 'center',
                opacity: clamp((collapseP - 0.6) * 2.5, 0, 1),
                fontFamily: FONT_SANS, color: TOKENS.ink,
                fontSize: 26, fontWeight: 300,
                letterSpacing: '-0.01em',
              }}>
                → one button.
              </div>
            </div>

            {/* RIGHT — bullets */}
            <div style={{
              position: 'absolute', left: 1020, top: 280, right: 120,
              fontFamily: FONT_SANS, color: TOKENS.ink,
            }}>
              <div style={{
                fontFamily: FONT_MONO, fontSize: 13, letterSpacing: '0.18em',
                color: TOKENS.mute, marginBottom: 28,
              }}>
                WITH MANNA
              </div>
              {bullets.map((b, i) => {
                const appear = 3.4 + i * 0.5;
                const o = interpolate([appear, appear + 0.45], [0, 1], Easing.easeOutCubic)(t);
                const ty = interpolate([appear, appear + 0.45], [10, 0], Easing.easeOutCubic)(t);
                return (
                  <div key={i} style={{
                    marginBottom: 34,
                    opacity: o, transform: `translateY(${ty}px)`,
                    display: 'flex', gap: 20, alignItems: 'baseline',
                  }}>
                    <span style={{
                      fontFamily: FONT_MONO, fontSize: 14, color: TOKENS.mute,
                      letterSpacing: '0.12em',
                    }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span style={{
                      fontSize: 32, fontWeight: 400, letterSpacing: '-0.015em',
                      lineHeight: 1.25,
                    }}>
                      {b}
                    </span>
                  </div>
                );
              })}

              {(() => {
                const appear = 5.4;
                const o = interpolate([appear, appear + 0.5, dur - 0.6, dur - 0.2],
                  [0, 1, 1, 0], Easing.easeInOutCubic)(t);
                return (
                  <div style={{
                    marginTop: 40, paddingTop: 28,
                    borderTop: `1px solid ${TOKENS.rule}`,
                    opacity: o,
                    fontFamily: FONT_SANS, color: TOKENS.ink2,
                    fontSize: 26, fontWeight: 300, letterSpacing: '-0.01em',
                    fontStyle: 'italic',
                    lineHeight: 1.4,
                  }}>
                    "What used to take three browser tabs now takes one button."
                  </div>
                );
              })()}
            </div>
          </div>
        );
      }}
    </Sprite>
  );
}

// ── Scene 6: "Remembers where you left off" ────────────────────────────────
function Scene6({ start, end }) {
  return (
    <Sprite start={start} end={end}>
      {({ localTime }) => {
        const t = localTime;
        const dur = end - start;

        // cable unplugs at 0.8, gap grows to 2.0, plugs back 3.2–4.0
        const gap = interpolate([0.6, 2.0, 3.6, 4.6], [0, 110, 110, 0],
          Easing.easeInOutCubic)(t);
        const tickP = interpolate([4.4, 5.4], [0, 1], Easing.easeOutCubic)(t);
        // resume text appears with the tick
        const resumeO = interpolate([5.0, 5.8, dur - 0.5, dur], [0, 1, 1, 0],
          Easing.easeInOutCubic)(t);

        // caption below
        const capO = interpolate([1.0, 1.8, dur - 0.5, dur], [0, 1, 1, 0],
          Easing.easeInOutCubic)(t);

        // "a week later" marker during gap
        const weekO = interpolate([2.2, 2.8, 3.2, 3.6], [0, 1, 1, 0],
          Easing.easeInOutCubic)(t);

        return (
          <>
            <ChapterLabel num={6} title="Remembers where you left off." x={96} y={72}/>

            {/* cable illustration centered */}
            <div style={{
              position: 'absolute', left: 0, right: 0, top: 320,
              display: 'flex', justifyContent: 'center',
            }}>
              <svg width={900} height={160} viewBox="0 0 900 160">
                {/* left plug (pulled) */}
                <g transform={`translate(${-gap}, 0)`}>
                  {/* wire */}
                  <path d="M 0 80 Q 120 80 200 80" stroke={TOKENS.ink}
                        strokeWidth={2} fill="none" strokeLinecap="round"/>
                  {/* connector */}
                  <rect x={200} y={68} width={40} height={24} rx={3}
                        fill={TOKENS.ink}/>
                  <rect x={240} y={74} width={14} height={12}
                        fill={TOKENS.ink}/>
                </g>
                {/* right socket */}
                <g transform={`translate(${gap}, 0)`}>
                  <rect x={650} y={56} width={60} height={48} rx={6}
                        fill={TOKENS.paper} stroke={TOKENS.ink}
                        strokeWidth={1.25}/>
                  <rect x={660} y={72} width={18} height={4} fill={TOKENS.ink}/>
                  <rect x={660} y={84} width={18} height={4} fill={TOKENS.ink}/>
                  <path d="M 710 80 Q 820 80 900 80" stroke={TOKENS.ink}
                        strokeWidth={2} fill="none" strokeLinecap="round"/>
                </g>

                {/* week marker during gap */}
                {weekO > 0.02 && (
                  <g opacity={weekO}>
                    <text x={450} y={46} textAnchor="middle"
                          fontFamily={FONT_MONO} fontSize={13}
                          fill={TOKENS.mute} letterSpacing="0.2em">
                      ONE WEEK LATER
                    </text>
                    <line x1={380} y1={54} x2={520} y2={54}
                          stroke={TOKENS.rule} strokeWidth={0.75}/>
                  </g>
                )}

                {/* green/ink tick when resumes */}
                {tickP > 0.02 && (
                  <g transform="translate(450, 130)">
                    <circle cx={0} cy={0} r={16 * tickP}
                            fill="none" stroke={TOKENS.ink} strokeWidth={1.25}/>
                    <path d={`M ${-7 * tickP} 0 L ${-2 * tickP} ${5 * tickP} L ${7 * tickP} ${-5 * tickP}`}
                          fill="none" stroke={TOKENS.ink} strokeWidth={1.5}
                          strokeLinecap="round" strokeLinejoin="round"
                          opacity={tickP}/>
                  </g>
                )}
              </svg>
            </div>

            {/* resume marker — verse */}
            <div style={{
              position: 'absolute', left: 0, right: 0, top: 540,
              textAlign: 'center',
              opacity: resumeO,
              fontFamily: FONT_MONO, fontSize: 18,
              color: TOKENS.ink, letterSpacing: '0.08em',
            }}>
              RESUMING · PSALM 23 · VERSE 4 · 00:42.3
            </div>

            {/* caption */}
            <div style={{
              position: 'absolute', left: 0, right: 0, bottom: 180,
              textAlign: 'center',
              opacity: capO,
              fontFamily: FONT_SANS, color: TOKENS.ink,
              fontSize: 38, fontWeight: 300,
              letterSpacing: '-0.015em',
              padding: '0 240px',
              lineHeight: 1.35,
            }}>
              Unplug it for a week. Tap once when you're back.
              <br/>
              It resumes the exact verse, to the second.
            </div>
          </>
        );
      }}
    </Sprite>
  );
}

// ── Scene 7: "What's inside" — big numerals ────────────────────────────────
function Scene7({ start, end }) {
  const items = [
    { n: '1,429',   label: 'Bible chapters',       sub: 'BSB · KJV · ESV' },
    { n: '3,961',   label: 'Dictionary entries',   sub: null },
    { n: '341,000', label: 'Cross-references',     sub: null },
    { n: '754,000', label: "Strong's word entries",sub: null },
    { n: '4',       label: 'Guided reading plans', sub: null },
  ];
  return (
    <Sprite start={start} end={end}>
      {({ localTime }) => {
        const t = localTime;
        const dur = end - start;

        // Numerals count-up animation, staggered
        return (
          <>
            <ChapterLabel num={7} title="What's inside." x={96} y={72}/>

            {/* Row of big numerals */}
            <div style={{
              position: 'absolute', left: 96, right: 96, top: 220,
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              columnGap: 40,
              alignItems: 'start',
            }}>
              {items.map((it, i) => {
                const appear = 0.6 + i * 0.5;
                const o = interpolate([appear, appear + 0.5], [0, 1], Easing.easeOutCubic)(t);
                const ty = interpolate([appear, appear + 0.6], [16, 0], Easing.easeOutCubic)(t);
                const ruleP = interpolate([appear + 0.3, appear + 1.0], [0, 1],
                  Easing.easeInOutCubic)(t);

                return (
                  <div key={i} style={{
                    opacity: o, transform: `translateY(${ty}px)`,
                    fontFamily: FONT_SANS, color: TOKENS.ink,
                    display: 'flex', flexDirection: 'column',
                    minHeight: 420,
                  }}>
                    <div style={{
                      fontFamily: FONT_MONO, fontSize: 13,
                      letterSpacing: '0.18em', color: TOKENS.mute,
                      marginBottom: 20,
                    }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div style={{
                      fontSize: it.n.length > 5 ? 86 : 120,
                      fontWeight: 300,
                      letterSpacing: '-0.04em',
                      lineHeight: 1,
                      color: TOKENS.ink,
                      fontVariantNumeric: 'tabular-nums',
                    }}>
                      {it.n}
                    </div>
                    <div style={{
                      width: `${ruleP * 100}%`, height: 1,
                      background: TOKENS.ink, marginTop: 24, marginBottom: 24,
                      maxWidth: 240,
                    }}/>
                    <div style={{
                      fontSize: 22, fontWeight: 400,
                      letterSpacing: '-0.005em',
                      color: TOKENS.ink, lineHeight: 1.3,
                    }}>
                      {it.label}
                    </div>
                    {it.sub && (
                      <div style={{
                        marginTop: 10,
                        fontFamily: FONT_MONO, fontSize: 12,
                        letterSpacing: '0.16em', color: TOKENS.mute,
                      }}>
                        {it.sub}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Final tagline */}
            {(() => {
              const appear = 3.8;
              const o = interpolate([appear, appear + 0.7, dur - 0.3, dur],
                [0, 1, 1, 0], Easing.easeInOutCubic)(t);
              return (
                <div style={{
                  position: 'absolute', left: 0, right: 0, bottom: 140,
                  textAlign: 'center',
                  opacity: o,
                  fontFamily: FONT_SANS, color: TOKENS.ink,
                }}>
                  <div style={{
                    fontSize: 56, fontWeight: 300, letterSpacing: '-0.025em',
                  }}>
                    One button. Any question.
                  </div>
                  <div style={{
                    marginTop: 14,
                    fontFamily: FONT_MONO, fontSize: 13,
                    letterSpacing: '0.28em', color: TOKENS.mute,
                  }}>
                    M · A · N · N · A
                  </div>
                </div>
              );
            })()}
          </>
        );
      }}
    </Sprite>
  );
}

Object.assign(window, { Scene4, Scene5, Scene6, Scene7 });
