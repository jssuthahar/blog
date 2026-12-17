// MSDEVBUILD, tech layoffs article: a developer leaves the comfort zone, freezes in the fear zone,
// takes one small step (one hour a day), learns at a laptop and raises a "shipped" flag in the growth zone.
// Load after stick.js. Use as <stick-scene scene="comfort-zone-to-growth-zone" play="view"></stick-scene>.
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, legs, walkSeg, fig, inkFill, rr, ln, text, seg, breathe, pulse, lp, sparks, tickBadge, bubble } = R;

  const ADD = '#dafbe1', ADD_INK = '#1a7f37', DEL = '#ffebe9', DEL_INK = '#cf222e', AZ = '#0f6cbd';
  // Zones on the floor, left to right.
  const ZONES = [
    { x0: -225, x1: -115, name: 'comfort', fill: '#f1f1f1', ink: C.muted },
    { x0: -115, x1: -5, name: 'fear', fill: DEL, ink: DEL_INK },
    { x0: -5, x1: 105, name: 'learning', fill: '#fff4cc', ink: '#9a6b00' },
    { x0: 105, x1: 225, name: 'growth', fill: ADD, ink: ADD_INK },
  ];
  const HOME = -172, FEAR = -64, DESK_AT = 26, FLAG_AT = 168;
  const KEYS = [54, 82];
  const NOTE = [-46, -162];
  const POLE = 198;

  function floor(g) {
    for (const z of ZONES) {
      rr(g, z.x0 + 3, -4, z.x1 - z.x0 - 6, 8, 3);
      g.fillStyle = z.fill;
      g.fill();
      text(g, z.name, (z.x0 + z.x1) / 2, 18, 9.5, z.ink);
    }
  }
  function chair(g) {
    // a soft armchair behind the comfort zone
    rr(g, -222, -62, 16, 58, 5);
    inkFill(g, '#e9e9e9', 1.5);
    rr(g, -222, -30, 44, 16, 5);
    inkFill(g, '#e9e9e9', 1.5);
    ln(g, -218, -14, -218, -2, 2);
    ln(g, -182, -14, -182, -2, 2);
  }
  function desk(g, typing, t) {
    ln(g, 46, -46, 42, -2, 2.2);
    ln(g, 96, -46, 100, -2, 2.2);
    rr(g, 40, -50, 62, 6, 2);
    inkFill(g, C.wood, 1.5);
    rr(g, KEYS[0], -55, KEYS[1] - KEYS[0], 5, 1.5);
    inkFill(g, '#e9e9e9', 1.3);
    g.save();
    g.translate(KEYS[1], -55);
    g.rotate(-1.86);
    rr(g, 0, -4, 30, 4, 1.5);
    inkFill(g, '#2b2b2b', 1.3);
    g.restore();
    if (typing > 0) {
      for (let i = 0; i < 3; i++) {
        const k = (t * 2.2 + i / 3) % 1;
        g.save();
        g.globalAlpha *= typing * (1 - k);
        text(g, ['AI', 'py', '{ }'][i], 62 + i * 12, -70 - k * 24, 8.5, AZ);
        g.restore();
      }
    }
  }
  function note(g, k) {
    if (k <= 0) return;
    const z = E.back(k);
    g.save();
    g.translate(NOTE[0], NOTE[1]);
    g.rotate(0.1);
    g.scale(z, z);
    rr(g, -30, -12, 60, 24, 2);
    inkFill(g, C.butter, 1.3);
    text(g, 'one hour', 0, 4, 9, '#7a5a10');
    g.restore();
  }
  function flag(g, k) {
    ln(g, POLE, 0, POLE, -168, 2.4);
    ln(g, POLE - 2, -2, POLE + 2, -2, 2);
    const w = 58 * E.back(k);
    if (w > 1) {
      rr(g, POLE - w, -166, w, 26, 3);
      inkFill(g, ADD, 1.5, ADD_INK);
      if (k > 0.6) text(g, 'shipped', POLE - w / 2, -149, 9.5, ADD_INK);
    } else {
      // a furled flag hanging on the pole
      ln(g, POLE - 3, -166, POLE - 4, -146, 3, '#bdbdbd');
    }
  }

  SC['comfort-zone-to-growth-zone'] = {
    dur: 9.8,
    width: 460,
    label: 'A developer walks out of the comfort zone, freezes in the fear zone worrying that AI will replace them, takes one hour to learn at a laptop, and raises a shipped flag in the growth zone.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      let x = HOME, gait = { ph: 0, amp: 0 }, sx = 1;
      let pose = breathe(P({ hF: [12, -60], hB: [-4, -52] }), t);
      let noteK = 0, typing = 0, flagK = 0, fearK = 0, saidK = 0;
      const chin = P({ hF: [10, -96], head: [7, -116], hB: [-4, -54] });
      if (T < 0) {
        pose = mix(pose, chin, pulse(t, 6, 2.2, 2.2));
      } else {
        const fade = 1 - seg(T, this.dur - 0.45, this.dur);
        const segs = [
          walkSeg(T, 0, 0.9, HOME, FEAR),
          walkSeg(T, 2.6, 3.3, FEAR, DESK_AT),
          walkSeg(T, 4.7, 5.6, DESK_AT, FLAG_AT),
          walkSeg(T, 7.0, 9.1, FLAG_AT, HOME),
        ];
        const ws = T < 2.6 ? segs[0] : T < 4.7 ? segs[1] : T < 7.0 ? segs[2] : segs[3];
        x = ws.x;
        gait = ws;
        if (T >= 7.0 && T < 9.2) sx = -1;
        const startle = E.soft(seg(T, 0.85, 1.3)) * (1 - E.soft(seg(T, 1.9, 2.2)));
        const point = E.soft(seg(T, 2.05, 2.3)) * (1 - E.soft(seg(T, 2.45, 2.65)));
        const typeK = E.soft(seg(T, 3.3, 3.55)) * (1 - E.soft(seg(T, 4.45, 4.7)));
        const pull = E.soft(seg(T, 5.55, 5.85)) * (1 - E.soft(seg(T, 6.05, 6.3)));
        const cheer = E.soft(seg(T, 6.2, 6.7)) * (1 - E.soft(seg(T, 6.75, 7.0)));
        pose = mix(pose, P({ hF: [16, -104], hB: [10, -98], head: [2, -116], chest: [0, -90] }), startle);
        pose = mix(pose, P({ hF: [36, -110], hB: [-4, -54], head: [10, -118] }), point);
        const bob = Math.sin(t * 22) * 2.2;
        pose = mix(
          pose,
          P({ hF: lp([KEYS[0] + 10, -56 + bob], x, 0, 1), hB: lp([KEYS[0] + 3, -56 - bob], x, 0, 1), head: [10, -113], chest: [4, -89] }),
          typeK,
        );
        const pullY = -96 + 24 * E.soft(seg(T, 5.8, 6.05));
        pose = mix(pose, P({ hF: lp([POLE - 3, pullY], x, 0, 1), hB: [-4, -54], head: [9, -116], chest: [3, -90] }), pull);
        pose = mix(pose, P({ hF: [14, -132], hB: [-10, -130], head: [3, -118] }), cheer);
        fearK = seg(T, 0.9, 1.1) * (1 - seg(T, 2.0, 2.3));
        saidK = seg(T, 1.0, 1.2) * (1 - seg(T, 1.9, 2.05));
        noteK = seg(T, 2.0, 2.25) * fade;
        typing = typeK;
        flagK = seg(T, 5.9, 6.3) * fade;
      }
      pose = legs(pose, gait.ph, gait.amp, { arms: false, stride: gait.stride });

      floor(g);
      chair(g);
      desk(g, typing, t);
      flag(g, flagK);
      if (fearK > 0) {
        g.save();
        g.globalAlpha *= fearK;
        for (let i = 0; i < 3; i++) ln(g, FEAR - 20 - i * 6, -128 + i * 6, FEAR - 28 - i * 6, -134 + i * 6, 1.6, DEL_INK);
        g.restore();
      }
      fig(g, pose, x, 0, { sx, wave: S.wave, wt: S.wt });
      note(g, noteK);
      bubble(g, FEAR + 34, -136, 'AI will replace me?', saidK, { tail: -26, size: 8.5 });
      tickBadge(g, POLE - 64, -168, flagK, 7, ADD, ADD_INK);
      sparks(g, POLE - 28, -170, seg(T, 6.2, 6.8), 18, 7, ADD_INK);
    },
  };
})();
