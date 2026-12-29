(() => {
  var _a, _b, _c, _d, _e, _f, _g;
  const $ = (i) => document.getElementById(i), esc = (s) => String(s != null ? s : "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const T = { lower: ["Lower-body lifting", 1.5], upper: ["Upper-body lifting", 0.7], run: ["Running or cardio", 1], walk: ["Walking", 0.3], padel: ["Padel", 1.2], tennis: ["Tennis", 1.3], sit: ["Long sitting or travel", 0.6], mob: ["Back care or mobility", 0.2], other: ["Other", 1] };
  const TR = { load: "Heavy weight on the spine (squats, overhead press)", bend: "Bending forward (deadlifts, rows)", arch: "Arching backwards (serves, overhead shots)", twist: "Twisting (racket sports)" };
  const P = {
    squat: { t: "Lower body, squat day", a: "lower", x: [["Back squat", 4, "5", ["load"], ["Dumbbell split squat", 3, "8 each side"]], ["Hip thrust", 3, "8", ["arch"], ["Glute bridge", 3, "12"]], ["Leg curl", 3, "10"], ["Calf raise", 3, "12"], ["Side plank", 3, "30 s each side"]] },
    push: { t: "Upper body, push day", a: "upper", x: [["Bench press", 4, "6", ["arch"], ["Dumbbell bench, back flat", 3, "10"]], ["Overhead press", 3, "8", ["load", "arch"], ["Half-kneeling landmine press", 3, "10 each side"]], ["Seated cable row", 3, "10"], ["Lateral raise", 3, "12"], ["Dead bug", 3, "8 each side"]] },
    hinge: { t: "Lower body, hinge day", a: "lower", x: [["Deadlift", 3, "5", ["load", "bend"], ["Glute bridge", 3, "12"]], ["Reverse lunge", 3, "8 each side"], ["Leg extension", 3, "12"], ["Back extension", 3, "10", ["bend", "arch"], ["Bird dog", 3, "8 each side"]], ["Suitcase carry", 3, "30 m each side", ["load"], ["Side plank", 3, "30 s each side"]]] },
    pull: { t: "Upper body, pull day", a: "upper", x: [["Pull-up", 4, "6"], ["Barbell row", 3, "8", ["bend", "load"], ["Chest-supported row", 3, "10"]], ["Incline dumbbell press", 3, "10"], ["Face pull", 3, "15"], ["Pallof press", 3, "10 each side"]] },
    padel: { t: "Padel", a: "padel" },
    tennis: { t: "Tennis", a: "tennis" },
    rest: { t: "Rest day", a: "walk" }
  };
  const LN = ["Easier", "Starter", "Build", "Strong"], LV = [[[3, 2], 6], [[3, 2, 1], 10], [[5, 3, 1], 10], [[6, 4, 2], 10]], FX = [[1, 20], [1, 30], [2, 30], [2, 30]], TN = { bend: "bending", arch: "arching", twist: "twisting" };
  const VID = "https://fitbod.me/exercises/", hs = (l) => LV[l][1] + " seconds";
  const B = {
    cat: {
      n: "Cat-camel",
      g: "day",
      d: (l) => [6, 8, 8, 8][l] + " slow rounds",
      s: (l) => [6, 8, 8, 8][l] * 7,
      w: () => ["Get on your hands and knees, with your hands under your shoulders and your knees under your hips.", "Slowly round your back up towards the ceiling and let your head drop.", "Then slowly let your back sink while you lift your head and chest.", "Keep moving between the two, about 3 seconds each way. Up and down is one round."],
      e: "easy movement along your whole back, with no strong stretch.",
      a: "pushing to the very end in either direction. This is to loosen up, not to stretch.",
      u: () => ["Watch a person do it (Fitbod video, called cat cow)", VID + "cat-cow"],
      m: { bend: "only round it a little", arch: "don't let it sink far" }
    },
    curl: {
      n: "Curl-up",
      g: "day",
      h: 1,
      w: (l) => ["Lie on your back. Bend one knee with that foot flat on the floor, and keep the other leg straight.", "Slide both hands, palms down, under the curve of your lower back. Keep that curve the whole time.", "Tighten your stomach, as if someone is about to poke it.", "Lift your head and shoulders just off the floor, all in one piece. It's a small movement.", "Hold for " + hs(l) + " while you keep breathing, then lower slowly. Swap the bent knee after the first set."],
      e: "the front of your stomach working, not your neck.",
      a: "tucking your chin, tipping your head back, or curling up high like a sit-up.",
      u: () => ["Read more about this curl-up (ACE)", "https://www.acefitness.org/resources/pros/expert-articles/7077/low-back-exercises-stuart-mcgill-s-big-three/?topicScope=coaching"]
    },
    side: {
      n: "Side plank",
      g: "day",
      h: 2,
      f: (l) => l > 1 ? "sidef" : "side",
      w: (l) => ["Lie on your side with " + (l > 1 ? "your legs straight" : "your knees bent to 90 degrees") + " and your elbow right under your shoulder.", "Rest your free hand on your opposite shoulder.", "Lift your hips until you make a straight line from your head to your " + (l > 1 ? "feet" : "knees") + ".", "Hold for " + hs(l) + " while you keep breathing, then lower slowly.", "Do all the holds in a set on one side, then turn over."],
      e: "the side of your waist nearest the floor working hard.",
      a: "letting your hips sag or roll backwards.",
      u: (l) => ["Watch a person do it" + (l > 1 ? "" : ", with straight legs") + " (Fitbod video)", VID + "side-bridge"]
    },
    bird: {
      n: "Bird dog",
      g: "day",
      h: 2,
      w: (l) => ["Get on your hands and knees, with your hands under your shoulders and your knees under your hips. Keep your back flat.", "Tighten your stomach a little.", "Reach one arm forward and slide the opposite leg back, until both are level with your body.", "Hold for " + hs(l) + " while you keep breathing, then bring them back down slowly.", "Repeat with the other arm and leg."],
      e: "your lower back and glutes working to keep you still.",
      a: "tilting your hips to one side, or lifting your leg higher than your hip.",
      u: () => ["Watch a person do it (Fitbod video)", VID + "bird-dog"]
    },
    bridge: {
      n: "Glute bridge",
      g: "warm",
      d: (l) => ["8 slow reps", "2 sets of 10", "2 sets of 12", "2 sets of 8 each side, one leg at a time"][l],
      s: (l) => [35, 110, 130, 165][l],
      f: (l) => l > 2 ? "bridge1" : "bridge",
      w: (l) => ["Lie on your back with your knees bent, your feet flat and hip-width apart, and your arms by your sides." + (l > 2 ? " Straighten one leg and keep it straight." : ""), "Tighten your stomach and press your " + (l > 2 ? "other heel" : "heels") + " into the floor.", "Squeeze your glutes and lift your hips until you make a straight line from your shoulders to your knees.", "Pause for a second, then lower slowly."],
      e: "your glutes working. If your hamstrings cramp, move your feet closer to you.",
      a: "pushing your hips so high that your lower back arches.",
      u: (l) => l > 2 ? ["Watch a person do it (Fitbod video)", VID + "single-leg-glute-bridge"] : ["Watch a person do it, holding a dumbbell (Fitbod video)", VID + "dumbbell-glute-bridge"],
      m: { arch: "stop at a straight line and don't push higher" }
    },
    hinge: {
      n: "Hip hinge with a stick",
      g: "warm",
      d: (l) => [6, 10, 10, 10][l] + " slow reps",
      s: (l) => [6, 10, 10, 10][l] * 6,
      w: () => ["Stand with your feet hip-width apart and your knees slightly bent.", "Hold a broomstick along your back, one hand behind your neck and the other behind your lower back. It should touch your head, upper back and tailbone.", "Push your hips straight back, as if closing a car door with them, and let your chest tip forward.", "Stop just before the stick leaves any of those three points. Then squeeze your glutes to stand up."],
      e: "a stretch down the back of your thighs.",
      a: "turning it into a squat. If the stick leaves your tailbone, your back is rounding.",
      u: () => ["Watch a person do it, without the stick (Fitbod video)", VID + "hip-hinge"],
      m: { bend: "stop well before your back wants to round" }
    },
    book: {
      n: "Open book",
      g: "warm",
      d: (l) => [5, 6, 8, 8][l] + " each side",
      s: (l) => [5, 6, 8, 8][l] * 14,
      w: () => ["Lie on your side with a pillow under your head. Bend your hips and knees to 90 degrees, one knee on top of the other.", "Stretch both arms out in front of you, palms together.", "Lift your top arm and open it up and over, towards the floor behind you. Follow your hand with your eyes.", "Take one slow breath there, then bring your arm back. Do all your reps, then turn over."],
      e: "a stretch across your chest and upper back.",
      a: "letting your knees come apart. It's fine if your hand doesn't reach the floor.",
      u: () => ["Watch a person do it (Fitbod video)", VID + "open-book-stretch"],
      m: { twist: "only open as far as feels easy" }
    },
    flex: {
      n: "Hip flexor stretch",
      g: "warm",
      h: 2,
      d: (l) => (FX[l][0] > 1 ? "2 × " : "") + FX[l][1] + " seconds each side",
      w: (l) => ["Kneel on one knee with something soft under it. Put your other foot flat in front, with that knee above the ankle.", "Squeeze the glute on your kneeling side and tuck your tailbone under.", "Keep your chest tall and shift your whole body forward a little.", "Hold for " + FX[l][1] + " seconds while you keep breathing, then swap legs."],
      e: "a stretch at the front of your hip on the kneeling side.",
      a: "leaning back or letting your lower back arch.",
      u: () => ["Watch a person do it (Fitbod video)", VID + "kneeling-hip-flexor-stretch"],
      m: { arch: "keep your tailbone tucked the whole time" }
    }
  };
  const HT = {
    "Back squat": "Rest the bar across your upper back, feet about shoulder-width apart. Breathe in and tighten your stomach, sit down between your hips with your whole foot on the floor, then drive up. Go only as deep as your lower back stays still.",
    "Dumbbell split squat": "Stand in a long stride with a dumbbell in each hand. Lower straight down until your back knee nearly touches the floor, then push up through your front heel. Finish one side before you swap.",
    "Hip thrust": "Sit with your upper back against a bench and a padded bar over your hips. Push through your heels until your body is level from shoulders to knees. Keep your ribs down and finish with your glutes, not your lower back.",
    "Glute bridge": "Lie on your back with your knees bent. Press through your heels, squeeze your glutes and lift until you're straight from shoulders to knees. Pause, then lower slowly.",
    "Leg curl": "Set the pad just above your heels. Curl your heels towards you, pause, then lower over about 3 seconds. Keep your hips still.",
    "Calf raise": "Stand with the balls of your feet on a step and hold something for balance. Rise as high as you can, pause, then lower until you feel a stretch.",
    "Side plank": "Lie on your side with your elbow under your shoulder. Lift your hips until you're straight from head to feet, and hold. Drop to your knees if your hips start to sag.",
    "Bench press": "Lie with your eyes under the bar, feet flat and shoulder blades squeezed together. Lower the bar to your mid-chest with your elbows about 45 degrees from your sides, then press. Keep your hips on the bench.",
    "Dumbbell bench, back flat": "Lie on the bench with your feet up on its end, so your lower back stays flat. Lower the dumbbells beside your chest, then press them up over your shoulders.",
    "Overhead press": "Stand with the bar at your collarbones. Squeeze your glutes and tighten your stomach, then press straight up, moving your head back a little to let the bar pass. Don't lean back.",
    "Half-kneeling landmine press": "Fix one end of a bar in a landmine or a corner. Kneel on one knee and hold the other end at your shoulder, on the same side as that knee. Press it up and forward without leaning back.",
    "Seated cable row": "Sit tall with your knees slightly bent. Pull the handle to your stomach and squeeze your shoulder blades together, then let your arms straighten without rounding forward.",
    "Lateral raise": "Hold light dumbbells by your sides. With slightly bent elbows, lift them out to shoulder height, pause, then lower slowly. Don't swing.",
    "Dead bug": "Lie on your back with your arms straight up and your hips and knees bent to 90 degrees. Slowly lower one arm behind your head and the opposite leg towards the floor, bring them back, then switch. Go only as low as your lower back stays still.",
    "Deadlift": "Stand with the bar over the middle of your feet. Push your hips back, grip the bar and flatten your back. Push the floor away and keep the bar close to your legs. End the set if your back starts to round.",
    "Reverse lunge": "Step one foot back and lower until your back knee nearly touches the floor. Push through your front heel to stand up. Keep your chest tall.",
    "Leg extension": "Set the pad just above your ankles. Straighten your knees, pause for a second, then lower slowly. Keep your back against the seat.",
    "Back extension": "Set the pad just below your hip bones. Tip forward from your hips with a flat back, then lift until your body is straight. Don't arch past that.",
    "Bird dog": "On hands and knees, reach one arm forward and the opposite leg back until both are level. Pause, then switch. Keep your hips square.",
    "Suitcase carry": "Hold one heavy dumbbell at your side. Walk slowly and stay upright, as if you had the same weight in your other hand. Then swap hands.",
    "Pull-up": "Hang with your hands a little wider than your shoulders. Pull your elbows down towards your ribs until your chin clears the bar, then lower all the way. Use a band or the assisted machine if you can't reach 6.",
    "Barbell row": "Tip forward from your hips with a flat back and slightly bent knees. Pull the bar to your stomach, pause, then lower. Don't jerk it up with your back.",
    "Chest-supported row": "Lie face down on an incline bench with a dumbbell in each hand. Pull your elbows past your sides, squeeze, then lower. The bench takes the load off your lower back.",
    "Incline dumbbell press": "Set the bench to about 30 degrees. Press the dumbbells up over your upper chest, then lower them slowly until your elbows are just below the bench.",
    "Face pull": "Set a rope at face height. Pull it towards your forehead with your elbows high and wide, until your hands are beside your ears. Pause, then return slowly.",
    "Pallof press": "Stand side-on to a cable or band set at chest height. Hold the handle at your chest, press it straight out, pause for 2 seconds, then bring it back. Don't let it turn you."
  };
  const F = {
    cat: [["w", 8, "M60 52L60 88"], ["w", 8, "M112 52L112 88L136 88"], ["w", 12, ["M60 51Q86 50 112 51", "M60 53Q86 24 112 53", "M60 48Q86 72 112 46"]], ["h", [44, 46, 43], [48, 65, 37]]],
    curl: [["f", 8, "M96 82L152 88"], ["w", 8, "M96 82L116 54L130 88"], ["w", 12, ["M96 82L74 82L52 83", "M96 82L74 81L57 73"]], ["f", 6.5, ["M54 85L70 91L90 90", "M59 78L70 91L90 90"]], ["h", [35, 42], [82, 65]], ["y", 4, "M76 71L94 71", [0, 1]]],
    side: [["f", 8, ["M114 88L134 72", "M114 83L134 67"]], ["w", 8, ["M48 60L48 88L68 88", "M48 58L48 88L68 88"]], ["w", 10, ["M84 85L114 88", "M86 71L114 83"]], ["w", 12, ["M48 60L84 85", "M48 58L86 71"]], ["f", 6, ["M51 58L63 70L48 68", "M51 55L67 63L49 65"]], ["h", [33, 33], [50, 48]], ["y", 4, ["M55 77L70 88", "M57 72.5L79 80"], [0, 1]]],
    sidef: [["w", 8, ["M42 58L42 88L62 88", "M42 56L42 88L62 88"]], ["w", 10, ["M82 86L150 89", "M86 70L150 88"]], ["w", 12, ["M42 58L82 86", "M42 56L86 70"]], ["f", 6, ["M45 56L57 68L42 66", "M45 53L61 61L43 63"]], ["h", [27, 27], [48, 46]], ["y", 4, ["M50 76L66 88", "M51 70.5L78 79"], [0, 1]]],
    bird: [["f", 8, ["M65 54L65 88", "M65 54L65 88", "M65 52L21 47"]], ["f", 8, ["M111 54L111 88L137 88", "M111 53L132 51L153 50", "M111 54L111 88L137 88"]], ["w", 8, ["M61 54L61 88", "M61 53L19 50", "M61 54L61 88"]], ["w", 8, ["M107 54L107 88L133 88", "M107 54L107 88L133 88", "M107 53L129 51L151 50"]], ["w", 12, "M62 52L108 52"], ["h", 47, 40], ["y", 4, "M84 41.5L108 41.5", [0, 1, 1]]],
    bridge: [["w", 8, ["M110 56L118 89", "M114 46L118 89"]], ["w", 10, ["M84 85L110 56", "M86 61L114 46"]], ["w", 12, ["M46 84L84 85", "M46 83L86 61"]], ["f", 7, "M49 89L86 90"], ["h", 30, 83], ["y", 4, ["M92 90L104 77", "M81 75.5L99 66"], [0, 1]]],
    bridge1: [["f", 8, ["M84 85L130 42", "M86 61L144 30"]], ["w", 8, ["M110 56L118 89", "M114 46L118 89"]], ["w", 10, ["M84 85L110 56", "M86 61L114 46"]], ["w", 12, ["M46 84L84 85", "M46 83L86 61"]], ["f", 7, "M49 89L86 90"], ["h", 30, 83], ["y", 4, ["M92 90L104 77", "M81 75.5L99 66"], [0, 1]]],
    hinge: [["f", 6, ["M99 26L87 19L105 15", "M86 41L72 45L82 30"]], ["w", 8, "M100 89L88 89"], ["w", 8, ["M100 89L100 70L100 50", "M100 89L97 70L111 54"]], ["w", 11, ["M100 50L99 23", "M111 54L86 39"]], ["h", [98, 74], [9, 32], 7.5], ["s", 3.5, ["M108.5 1L108.5 57", "M70 19.5L120 49"]], ["f", 6, ["M99 26L91 40L107 47", "M87 42L95 57L114 47"]], ["y", 4, ["M108 62L108 72", "M115 65L106 75"], [0, 1]]],
    book: [["m", 10, 4, 140, 92, 8], ["m", 22, 32, 30, 33, 7], ["f", 7, "M56 52L54 85"], ["w", 9, "M92 50L98 82L128 82"], ["w", 12, "M54 48L92 48"], ["w", 8, ["M58 47L58 82", "M56 46L54 13"]], ["h", 37, 48], ["n", 37, [54.5, 41.5]], ["y", 4, "M62 58L78 58", [0, 1]], ["t", 92, 19]],
    flex: [["f", 8, ["M99 60L70 62L66 89L56 89", "M92 62L63 64L66 89L56 89"]], ["w", 9, ["M99 60L105 87L129 89", "M92 62L105 87L129 89"]], ["w", 12, ["M99 58L99 32", "M92 60L91 34"]], ["f", 6.5, ["M99 36L87 48L74 57", "M91 38L79 50L67 59"]], ["h", [99, 91], [16, 18]], ["y", 4, ["M91 66L95 80", "M85 70L92.5 83"], [0, 1]]]
  };
  F.curl2 = [["f", 8, "M96 82L116 54L130 88"], ["w", 8, "M96 82L152 88"], ...F.curl.slice(2)];
  const VB = { cat: "0 20 160 78", curl: "0 38 160 60", curl2: "0 38 160 60", side: "0 32 160 66", sidef: "0 32 160 66", bird: "0 28 160 70", bridge: "0 32 160 66", bridge1: "0 18 160 80", hinge: "30 -3 130 101", book: "6 0 148 100" };
  const SEQ = { cat: [0, 1, 0, 2, 0], bird: [0, 1, 0, 2, 0] }, SPD = { cat: [0.1, 0.4, 1.9] }, still = matchMedia("(prefers-reduced-motion:reduce)");
  const at = (v, p) => Array.isArray(v) ? v[p] : v;
  function fig(k, n, o = {}) {
    const p = o.f || 0;
    return '<svg class="fig"' + (o.f == null ? ' data-k="' + k + '"' : "") + ' viewBox="' + (VB[k] || "0 0 160 100") + '" role="img" aria-label="' + n + '"><g' + (o.flip ? ' transform="translate(160) scale(-1 1)"' : "") + '><path class="l" d="' + (k === "book" ? "" : "M6 94H154") + '"/>' + F[k].map(([c, w, y, z, e, g]) => c === "t" ? '<text x="' + w + '" y="' + y + '">From above</text>' : c === "m" ? '<rect class="m" x="' + w + '" y="' + y + '" width="' + z + '" height="' + e + '" rx="' + g + '"/>' : c === "n" ? '<circle class="n" r="2.8" cx="' + w + '" cy="' + at(y, p) + '"/>' : c === "h" ? '<circle class="h" r="' + (z || 8.5) + '" cx="' + at(w, p) + '" cy="' + at(y, p) + '"/>' : '<path class="' + c + '" stroke-width="' + w + '" d="' + at(y, p) + '" opacity="' + (z ? z[p] : 1) + '"/>').join("") + "</g></svg>";
  }
  function phase(k, t) {
    const q2 = SEQ[k] || [0, 1, 0], [a, b, m] = SPD[k] || [0.7, 1.9, 1.2], hold = (p) => p ? b : a;
    t %= q2.reduce((n, p) => n + hold(p), 0) + m * (q2.length - 1);
    for (let i = 0; i < q2.length; i++) {
      t -= hold(q2[i]);
      if (t < 0 || i === q2.length - 1) return [q2[i], q2[i], 0];
      if (t < m) {
        const x = t / m;
        return [q2[i], q2[i + 1], x * x * (3 - 2 * x)];
      }
      t -= m;
    }
  }
  const NUM = /-?\d*\.?\d+/g, mix = (a, b, x) => {
    const n = String(b).match(NUM);
    let i = 0;
    return String(a).replace(NUM, (v) => +(+v + (n[i++] - v) * x).toFixed(2));
  };
  function paint(v) {
    const k = v.dataset.k, [a, b, x] = phase(k, v.t), key = a + "|" + b + "|" + x;
    if (v.key === key) return;
    v.key = key;
    const el = v.firstElementChild.children;
    F[k].forEach(([c, w, y, z], j) => {
      const n = el[j + 1], put2 = (nm, u) => {
        if (Array.isArray(u)) n.setAttribute(nm, mix(u[a], u[b], x));
      };
      if (c === "h") {
        put2("cx", w);
        put2("cy", y);
      } else if (c === "n") put2("cy", y);
      else if (c !== "t" && c !== "m") {
        put2("d", y);
        put2("opacity", z);
      }
    });
  }
  const seenNow = /* @__PURE__ */ new Set();
  let raf = 0, tick0 = 0;
  const loop = (now) => {
    const dt = Math.min(0.25, Math.max(0, (now - tick0) / 1e3));
    tick0 = now;
    for (const v of seenNow) if (!v.isConnected) seenNow.delete(v);
    else if (v.closest("[aria-pressed=true]") === null) {
      v.t = (v.t || 0) + dt;
      paint(v);
    }
    raf = seenNow.size ? requestAnimationFrame(loop) : 0;
  };
  const eyes = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) seenNow.add(e.target);
    else seenNow.delete(e.target);
    if (seenNow.size && !raf) {
      tick0 = performance.now();
      raf = requestAnimationFrame(loop);
    }
  });
  const animate = (box) => box.querySelectorAll("svg[data-k]").forEach((v) => eyes.observe(v));
  const dose = (i, l) => B[i].d ? B[i].d(l) : LV[l][1] + "-second holds" + (B[i].h > 1 ? " each side" : "") + ": " + LV[l][0].join(", then ");
  function steps(i, l) {
    const o = [], [S, h] = LV[l], A = (k, t, s, v, x) => o.push({ k, t, s, v, f: k === "hold" ? 1 : 0, ...x });
    if (i === "flex") {
      const [n, s] = FX[l];
      A("rest", "Get into position, left knee down", 8, "Get into position, with your left knee down.");
      for (let r = 0; r < n; r++) {
        if (r) A("rest", "Switch knees", 6, "Switch knees.");
        A("hold", "Left knee down", s, "Shift forward and hold.");
        A("rest", "Switch knees", 6, "Switch knees.", { flip: 1 });
        A("hold", "Right knee down", s, "Shift forward and hold.", { flip: 1 });
      }
      return o;
    }
    A("rest", i === "curl" ? "Get into position, right knee bent" : i === "side" ? "Get into position on your left side" : "Get on your hands and knees", 8, i === "curl" ? "Get into position, with your right knee bent." : i === "side" ? "Get into position, on your left side." : "Get on your hands and knees.", { flip: i === "side" });
    S.forEach((n, x) => {
      const end = x === S.length - 1, of = (r) => ", hold " + r + " of " + n;
      if (i === "curl") {
        const d = x ? "curl2" : "curl";
        for (let r = 1; r <= n; r++) {
          A("hold", "Set " + (x + 1) + of(r), h, r > 1 ? "Lift." : "Lift and hold.", { d });
          if (r < n) A("rest", "Lower and breathe", 3, "Lower.", { d });
        }
        if (!end) A("rest", x ? "Rest" : "Rest, then bend your left knee instead", 12, x ? "Rest." : "Rest. Then bend your left knee instead.", { d: "curl2" });
      }
      if (i === "side") for (const d of ["Left", "Right"]) {
        const flip = d === "Left";
        for (let r = 1; r <= n; r++) {
          A("hold", d + " side" + of(r), h, r > 1 ? "Lift." : "Lift and hold.", { flip });
          if (r < n) A("rest", "Lower and breathe", 3, "Lower.", { flip });
        }
        if (flip) A("rest", "Switch to your right side", 8, "Switch to your right side.");
        else if (!end) A("rest", "Switch to your left side", 8, "Switch to your left side.", { flip: 1 });
      }
      if (i === "bird") {
        for (let r = 1; r <= n; r++) {
          A("hold", "Left arm, right leg" + of(r), h, "Left arm, right leg.");
          A("rest", "Switch sides", 3, "Switch.");
          A("hold", "Right arm, left leg" + of(r), h, "Right arm, left leg.", { f: 2 });
          if (r < n) A("rest", "Switch sides", 3, "Switch.");
        }
        if (!end) A("rest", "Rest", 10, "Rest.");
      }
    });
    return o;
  }
  const secs = (i, l) => B[i].s ? B[i].s(l) : steps(i, l).reduce((n, s) => n + s.s, 0), mins = (a, l) => Math.max(1, Math.round(a.reduce((n, i) => n + secs(i, l), 0) / 60)), DAY = Object.keys(B).filter((i) => B[i].g === "day");
  const BM = { er: "Get emergency care first. No exercises today.", leg: "Leave these until a doctor or physio has checked your leg.", gentle: "Your pain is at your limit, so today is one gentle move and, if it feels fine, a short easy walk. Stop if it gets worse.", easy: "Your back is sore today, so this is the easier version, with fewer and shorter holds.", none: "This is your normal version. Check in first and it adjusts to today's pain.", full: "Your back is calm enough for your normal version today." };
  const DN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const DEF = { week: ["rest", "squat", "push", "rest", "hinge", "pull", "rest"], trig: [], stop: 6, w: {}, lvl: 1, lvlAt: "" };
  const ds = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const back = (n) => {
    const d = /* @__PURE__ */ new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() - n);
  };
  const today = () => ds(back(0)), fmt = (s) => {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  };
  let db, root, set = { ...DEF }, cks = {}, acts = [], touched = false, edit = null, pick = "", shown = 8, day = today(), ready = false, q = Promise.resolve(), tt = 0;
  const wt = (t) => {
    var _a2, _b2, _c2, _d2;
    return (_d2 = (_c2 = (_a2 = set.w) == null ? void 0 : _a2[t]) != null ? _c2 : (_b2 = T[t]) == null ? void 0 : _b2[1]) != null ? _d2 : 1;
  }, load = (a) => a.min * a.eff * wt(a.type), dayLoad = (s) => acts.filter((a) => a.date === s).reduce((n, a) => n + load(a), 0);
  const net = (s) => {
    $("status").textContent = s;
  };
  const say = (s, act) => {
    const t = $("toast");
    clearTimeout(tt);
    t.textContent = s;
    if (act) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = "Undo";
      b.onclick = () => {
        say("");
        act();
      };
      t.append(b);
    }
    if (s) tt = setTimeout(() => {
      t.textContent = "";
    }, act || s.startsWith("Not") ? 9e3 : 4e3);
  };
  const newest = (a, b) => b.date.localeCompare(a.date) || (b.at || 0) - (a.at || 0);
  const nid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const VW = ["today", "back", "log", "trends", "plan"], wide = matchMedia("(min-width:820px)");
  function view(v) {
    if (!VW.includes(v)) v = "today";
    document.body.dataset.v = v;
    document.querySelectorAll("#tabs a").forEach((a) => {
      if (a.getAttribute("href") === "#" + v) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }
  function go(v) {
    view(v);
    if (location.hash !== "#" + v) location.hash = v;
    if (wide.matches) $(v).scrollIntoView();
    else scrollTo(0, 0);
  }
  const form = () => ({ pain: +$("pain").value, sleep: +$("sleep").value, energy: +$("energy").value, leg: $("leg").checked, er: $("er").checked });
  const cur = () => touched ? form() : cks[today()] || null;
  function judge(c) {
    var _a2;
    if (!c) return { l: "none", t: "Check in first", w: "Move the sliders and your session below adjusts to your answers." };
    if (c.er) return { l: "er", t: "Get emergency care now", w: "With back trouble, any of these can mean the nerves at the base of your spine are being squeezed. Go to an emergency department or call 112, and don't drive yourself. Don't wait to see if it passes." };
    if (c.leg) return { l: "red", t: "No training. See a doctor soon", w: "Pain, numbness or weakness down one leg can come from an irritated nerve. If it's getting worse, get seen today." };
    const y = dayLoad(ds(back(1))), p = (_a2 = cks[ds(back(1))]) == null ? void 0 : _a2.pain, tired = c.sleep < 6 || c.energy <= 2;
    const bad = Object.entries(cks).filter(([d, k]) => d >= ds(back(6)) && d < today() && k.pain >= 4).length + (c.pain >= 4 ? 1 : 0);
    const more = bad >= 3 ? " You've been at 4 or more on " + bad + " of the last 7 days, so book a physio." : "";
    if (c.pain >= set.stop) return { l: "red", t: "Skip training today", w: "Your pain is at or above your limit of " + set.stop + ". Easy walking is fine if it doesn't make it worse." + more };
    if (c.pain >= 4) return { l: "amber", tired, t: "Train, but protect your back", w: "Pain is " + c.pain + " out of 10, so the exercises that load your back are swapped." + more };
    if (p != null && c.pain - p >= 2) return { l: "amber", tired, t: "Train, but protect your back", w: "Pain is up " + (c.pain - p) + " since yesterday, so the exercises that load your back are swapped." + more };
    if (y >= 450 && c.pain >= 2) return { l: "amber", tired, t: "Train, but protect your back", w: "Yesterday was heavy on your back and it's still a bit sore, so the riskier lifts are swapped." + more };
    if (tired) return { l: "green", tired, t: "Train, but do less", w: "Your back looks fine, but you're low on sleep or energy. One set is taken off each exercise." + more };
    return { l: "green", t: "Good to go", w: "Low pain and enough rest. Do the session as planned." + more };
  }
  const slides = [...document.querySelectorAll("input[type=range]")], fillSlides = () => slides.forEach((e) => e.style.setProperty("--p", "calc(15px + " + (e.value - e.min) / (e.max - e.min) + " * (100% - 30px))"));
  document.addEventListener("input", (e) => {
    if (e.target.type === "range") fillSlides();
  });
  const focus = () => P[pick] ? pick : P[set.week[(/* @__PURE__ */ new Date()).getDay()]] ? set.week[(/* @__PURE__ */ new Date()).getDay()] : "rest";
  let exWas = "";
  const plain = (t) => '<li style="display:block"><b>' + t + "</b>" + (/back care/.test(t) ? ' <a href="#back">Show me how</a>' : "") + "</li>";
  function drawToday() {
    $("date").textContent = (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    for (const k of ["pain", "sleep", "energy"]) $("o-" + k).textContent = $(k).value;
    const j = judge(cur()), v = $("verdict");
    v.className = j.l === "er" || j.l === "red" ? "card stop" : "card";
    v.dataset.l = j.l;
    v.innerHTML = '<p class="big">' + esc(j.t) + '</p><p style="margin:0">' + esc(j.w) + "</p>";
    $("ci-save").classList.toggle("go", !cks[today()] || touched);
    const f = focus(), pl = P[f], stop = j.l === "er" || j.l === "red";
    let h = "", note = "";
    $("s-title").textContent = stop ? "No session today" : pl.t;
    if (!stop && pl.x) {
      h = sess(f).map((x) => {
        const p = prev(x.n), sk = done().includes({ "Side plank": "side", "Bird dog": "bird" }[x.n]);
        return "<li><div><b>" + esc(x.n) + '</b><br><span class="dim">' + (x.r ? x.k + " × " + esc(x.r) : plural(x.k, "set")) + (x.sw ? " · instead of " + esc(lc(x.o)) : "") + (sk ? " · done in back care today, so you can skip it" : "") + (p ? "<br>Last time: " + esc(said(p.l)) : "") + "</span></div>" + (has(HT, x.n) ? "<details><summary>How to do it</summary><p>" + HT[x.n] + "</p></details>" : "") + "</li>";
      }).join("");
      note = "Pick weights that leave 2 or 3 reps in reserve. Stop any exercise that makes your back pain climb.";
    } else if (!stop && (f === "padel" || f === "tennis")) {
      const rot = set.trig.includes("twist") || set.trig.includes("arch");
      const wu = "Warm up for 10 minutes, starting with the warm-up moves in back care";
      h = (j.l === "amber" ? [wu, "Play half your usual time", "Skip smashes and hard serves"] : [wu, j.tired ? "Play a shorter session" : "Play as planned", rot ? "Go easy on smashes and hard serves, since they match your triggers" : "Bend your knees for low balls instead of folding at the waist"]).map(plain).join("");
    } else if (!stop) {
      h = ["Do your back care exercises", "Walk 10 to 30 minutes"].map(plain).join("");
      note = "Optional and easy. Skip anything that hurts.";
    } else note = j.l === "er" ? "Get medical care first. Training can wait." : "Check in again tomorrow.";
    if (h !== exWas) {
      $("ex").innerHTML = exWas = h;
    }
    $("ex").hidden = !h;
    $("s-note").textContent = note;
    $("s-log").hidden = stop;
    if (!pl.x) $("s-log").textContent = "Log it";
    const m = bm(), n = day4(done());
    $("b-card").hidden = m === "er" || m === "leg";
    $("b-open").textContent = n ? "Open" : "Start";
    $("b-sum").textContent = m === "gentle" ? n ? "Back care done today" : "Back care: one gentle move today" : n >= 4 ? "Back care done today" : "Back care: " + n + " of 4 done today";
    drawBack();
    drawLog();
    fillSlides();
  }
  let bWas = "", bIds = [], goId = "", dn = [], pw = 0;
  const exOf = (d) => {
    var _a2;
    return d === today() && pw ? dn : ((_a2 = acts.find((a) => a.id === "back-" + d)) == null ? void 0 : _a2.ex) || [];
  }, done = () => exOf(today()), day4 = (e) => e.filter((i) => {
    var _a2;
    return ((_a2 = B[i]) == null ? void 0 : _a2.g) === "day";
  }).length;
  const bm = () => {
    const c = cur(), l = judge(c).l;
    return !c ? "none" : c.er ? "er" : c.leg ? "leg" : l === "red" ? "gentle" : l === "amber" ? "easy" : "full";
  }, lvl = () => /easy|gentle/.test(bm()) ? 0 : set.lvl;
  const full = (d) => {
    var _a2;
    return day4(exOf(d)) >= 3 || ((_a2 = cks[d]) == null ? void 0 : _a2.pain) >= set.stop && exOf(d).includes("cat");
  };
  const drw = (i, l) => {
    var _a2, _b2;
    return ((_b2 = (_a2 = B[i]).f) == null ? void 0 : _b2.call(_a2, l)) || i;
  }, mine = (i) => Object.entries(B[i].m || {}).filter(([k]) => set.trig.includes(k)).map(([k, t]) => "You ticked " + TN[k] + ", so " + t + ".").join(" ");
  const guide = (i, l) => '<ol class="how">' + B[i].w(l).map((t) => "<li>" + t + "</li>").join("") + '</ol><p class="tip"><b>You should feel:</b> ' + B[i].e + '</p><p class="tip"><b>Avoid:</b> ' + B[i].a + "</p>" + (mine(i) ? '<p class="mine">' + mine(i) + "</p>" : "");
  const demo = (k, n) => still.matches ? '<div class="poses">' + [...new Set(SEQ[k] || [0, 1])].map((f) => "<div>" + fig(k, n, { f }) + (f ? "Then" : "Start") + "</div>").join("") + "</div>" : '<button type="button" class="demo" aria-pressed="false" aria-label="Moving drawing of ' + n.toLowerCase() + '. Tap to pause or play.">' + fig(k, n) + "</button>";
  const card = (i, l) => {
    const b = B[i], [t, u] = b.u(l);
    return "<li>" + demo(drw(i, l), b.n) + '<div class="txt"><div><h4>' + b.n + "</h4><p>" + dose(i, l) + "</p></div>" + guide(i, l) + '<p class="vid"><a href="' + u + '" target="_blank" rel="noopener">' + t + '</a></p></div><div class="act">' + (b.h ? '<button type="button" data-t="' + i + '" aria-label="Start timer for ' + b.n.toLowerCase() + '">Start timer</button>' : "") + '<label class="tick"><input type="checkbox" id="x-' + i + '" data-x="' + i + '" aria-label="' + b.n + ' done">Done</label></div></li>';
  };
  function drawBack() {
    const m = bm(), l = lvl(), D = done(), off = m === "er" || m === "leg";
    bIds = off ? [] : m === "gentle" ? ["cat"] : Object.keys(B);
    const of = (g) => bIds.filter((i) => B[i].g === g), left = (g) => of(g).filter((i) => !D.includes(i)), d0 = left("day"), w0 = left("warm");
    goId = d0[0] || w0[0] || "";
    $("b-msg").textContent = !off && !goId ? "All done for today." : BM[m];
    $("b-bar").hidden = $("walk").hidden = $("b-brief").hidden = $("b-key").hidden = off;
    $("b-go").hidden = !goId;
    $("b-go").textContent = !goId ? "" : !d0.length ? "Start warm-up" : d0.length < of("day").length ? "Continue" : "Start";
    const ul = (g) => '<ul class="mvs">' + of(g).map((i) => card(i, l)).join("") + "</ul>";
    const h = off ? "" : "<h3>" + (m === "gentle" ? "Today" : "Every day") + '</h3><p class="dim">About ' + mins(of("day"), l) + " min" + (m === "gentle" ? "." : ', whenever it suits you. The last three use short holds, with fewer in each set, as back researcher Stuart McGill <a href="https://www.acefitness.org/resources/pros/expert-articles/7077/low-back-exercises-stuart-mcgill-s-big-three/?topicScope=coaching" target="_blank" rel="noopener">recommends</a>.') + "</p>" + ul("day") + (of("warm").length ? '<h3>Before lifting, padel or tennis</h3><p class="dim">About ' + mins(of("warm"), l) + ' min. The <a href="https://m.itftennis.com/media/2290/injury-lower-back-pain.pdf" target="_blank" rel="noopener">International Tennis Federation</a> advises warming up for at least 10, so add some easy movement after these.</p>' + ul("warm") + `<p class="dim" style="margin-top:14px">Your lifting sessions already include strength moves for your back, such as suitcase carries, dead bugs and Pallof presses, so they aren't repeated here.</p>` : "");
    if (h !== bWas) {
      $("b-list").innerHTML = bWas = h;
      animate($("b-list"));
    }
    document.querySelectorAll("#b-list input").forEach((e) => {
      const on = D.includes(e.dataset.x);
      e.checked = on;
      e.closest("li").classList.toggle("done", on);
    });
    const N = [...Array(14)].map((_, i) => ds(back(13 - i)));
    $("b-n").textContent = "Done on " + N.filter(full).length + " of the last 14 days";
    $("b-14").innerHTML = N.map((d) => '<i class="' + (full(d) ? "on" : exOf(d).length ? "half" : "") + '"></i>').join("");
    if ($("b-lvl") !== document.activeElement) $("b-lvl").value = set.lvl;
    const p7 = [...Array(7)].map((_, i) => {
      var _a2;
      return (_a2 = cks[ds(back(i))]) == null ? void 0 : _a2.pain;
    }).filter((p) => p != null), n = N.filter((d) => d >= (set.lvlAt || "0") && full(d)).length, up = m === "full" && set.lvl < 3 && n >= 10 && p7.length >= 4 && Math.max(...p7) <= 3;
    $("b-up").hidden = !up;
    if (up) {
      $("b-upt").textContent = "You've done this on " + n + " of the last 14 days, and your pain has stayed at 3 or below for a week.";
      $("b-upb").textContent = "Move up to " + LN[set.lvl + 1];
    }
    const w = acts.filter((a) => a.type === "walk" && a.date >= ds(back(6))), wm = w.reduce((s, a) => s + a.min, 0), wd = new Set(w.map((a) => a.date)).size;
    $("w-n").textContent = wm + " of 150 minutes in the last 7 days" + (wd ? ", on " + wd + (wd > 1 ? " days" : " day") : "");
    $("w-bar").style.width = Math.min(100, wm / 1.5) + "%";
  }
  function mark(i, on) {
    if (!can()) {
      drawBack();
      return;
    }
    const date = today(), old = acts.find((a) => a.id === "back-" + date), l = lvl(), ex = done().filter((x) => x !== i);
    if (on) ex.push(i);
    dn = ex;
    pw++;
    drawToday();
    const v = ex.length ? { type: "mob", date, min: mins(ex, l), eff: 2, note: (old == null ? void 0 : old.note) || "", lifts: [], ex, at: (old == null ? void 0 : old.at) || Date.now() } : null;
    q = q.then(() => put("/lists/activities/back-" + date, v, "")).then((ok) => {
      if (ok) acts = [...v ? [{ ...v, id: "back-" + date }] : [], ...acts.filter((a) => a.id !== "back-" + date)].sort(newest);
      pw--;
      drawToday();
    });
  }
  let run = null, iv = 0, ac = null, wl = null, reading = false;
  const sp = window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null, SND = sp ? ["voice", "beeps", "off"] : ["beeps", "off"], SL = { voice: "Voice on", beeps: "Beeps only", off: "Sound off" };
  let snd = SND[0];
  try {
    const v = localStorage.getItem("sound") || (localStorage.getItem("mute") === "1" ? "off" : "");
    if (SND.includes(v)) snd = v;
  } catch {
  }
  const hush = () => {
    try {
      if (sp && (sp.speaking || sp.pending)) sp.cancel();
    } catch {
    }
  }, utter = (t) => {
    try {
      const u = new SpeechSynthesisUtterance(t);
      u.lang = "en-US";
      sp.speak(u);
      return u;
    } catch {
    }
  }, talk = (t) => {
    if (sp && snd === "voice" && t) {
      hush();
      utter(t);
    }
  };
  const tx = (i, v) => {
    if ($(i).textContent !== v) $(i).textContent = v;
  };
  const beep = (f, d) => {
    if (snd === "off") return;
    try {
      ac != null ? ac : ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume().catch(() => {
      });
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = f;
      g.gain.value = 0.15;
      o.connect(g);
      g.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + d);
    } catch {
    }
  };
  const awake = async (on) => {
    var _a2;
    try {
      if (on) {
        if (!wl || wl.released) wl = await ((_a2 = navigator.wakeLock) == null ? void 0 : _a2.request("screen"));
      } else {
        await (wl == null ? void 0 : wl.release());
        wl = null;
      }
    } catch {
    }
  };
  function openRun(i, o = {}) {
    clearInterval(iv);
    hush();
    reading = false;
    const l = lvl();
    run = { i, l, st: B[i].h ? steps(i, l) : null, n: 0, mode: "learn", on: false, prev: o.prev };
    awake(true);
    if (o.time && run.st) begin();
    else {
      if (o.prev) talk(B[o.prev].n + " done. Next, " + B[i].n + ".");
      drawRun();
    }
    document.querySelector("#run .mid").scrollTop = 0;
    $("r-a").focus({ preventScroll: true });
  }
  function begin() {
    hush();
    reading = false;
    run.mode = "time";
    run.left = run.st[0].s * 1e3;
    beep(660, 0.08);
    talk(run.st[0].v);
    play();
    drawRun();
  }
  function play() {
    run.on = true;
    run.t = performance.now();
    clearInterval(iv);
    iv = setInterval(beat, 200);
  }
  function pause() {
    run.on = false;
    clearInterval(iv);
    hush();
    drawRun();
  }
  function beat() {
    var _a2;
    const t = performance.now(), d = t - run.t;
    run.t = t;
    if (d > 2500) return pause();
    if (run.on) run.left -= d;
    while (run.left <= 0) {
      const s = run.st[++run.n];
      if (!s) return finish();
      run.left += s.s * 1e3;
      beep(s.k === "hold" ? 880 : 440, s.k === "hold" ? 0.15 : 0.3);
      talk(s.v);
      try {
        (_a2 = navigator.vibrate) == null ? void 0 : _a2.call(navigator, s.k === "hold" ? 90 : [70, 70, 70]);
      } catch {
      }
    }
    drawRun();
  }
  const after = (i) => {
    const g = bIds.filter((x) => B[x].g === B[i].g), k = g.indexOf(i);
    return [...g.slice(k + 1), ...ready ? g.slice(0, k) : []].find((x) => !done().includes(x));
  };
  function finish() {
    clearInterval(iv);
    run.on = false;
    beep(660, 0.5);
    const i = run.i;
    if (!done().includes(i)) mark(i, true);
    const nx = after(i);
    if (nx) openRun(nx, { prev: i });
    else {
      run.mode = "end";
      talk(B[i].g === "day" ? "That's your daily back care finished." : "Warm-up finished.");
      drawRun();
    }
  }
  function closeRun() {
    const i = run == null ? void 0 : run.i;
    clearInterval(iv);
    hush();
    reading = false;
    run = null;
    awake(false);
    $("run").hidden = true;
    (document.querySelector('[data-t="' + i + '"]') || $("b-go")).focus({ preventScroll: true });
  }
  function drawRun() {
    var _a2;
    if (!run) return;
    const b = B[run.i], s = (_a2 = run.st) == null ? void 0 : _a2[run.n], learn = run.mode === "learn", time = run.mode === "time";
    $("run").hidden = false;
    $("run").className = time && s.k === "hold" ? "hold" : run.mode;
    tx("r-k", learn && run.prev ? B[run.prev].n + " done. Next:" : "");
    tx("r-n", learn || time ? b.n : "All done");
    tx("r-t", learn ? dose(run.i, run.l) : time ? (run.on ? "" : "Paused: ") + s.t : b.g === "day" ? "That's your daily back care finished." : "Warm-up finished.");
    const key = learn ? "learn" : time ? [s.d || "", s.f, s.flip ? 1 : 0].join() : "end";
    if (run.key !== key) {
      run.key = key;
      const k = time && s.d || drw(run.i, run.l);
      $("r-f").innerHTML = learn ? demo(k, b.n) : time ? fig(k, b.n, { f: s.f, flip: s.flip }) : "";
      $("r-h").innerHTML = learn ? guide(run.i, run.l) : "";
      animate($("r-f"));
    }
    $("r-c").hidden = $("r-m").hidden = !time;
    if (time) {
      tx("r-c", String(Math.max(1, Math.ceil(run.left / 1e3))));
      $("r-p").style.width = run.n / run.st.length * 100 + "%";
    }
    tx("r-a", learn ? run.st ? "Start timer" : "Done" : time ? run.on ? "Pause" : "Resume" : "Close");
    $("r-b").hidden = !learn && !time;
    $("r-s").hidden = learn ? !sp : !time;
    tx("r-s", learn ? reading ? "Stop reading" : "Read aloud" : SL[snd]);
  }
  function read() {
    const me = run, b = B[me.i];
    hush();
    reading = true;
    let u;
    for (const t of [b.n + ". " + dose(me.i, me.l).replace("×", "times") + ".", ...b.w(me.l), "You should feel " + b.e, "Avoid " + b.a, mine(me.i)]) if (t) u = utter(t);
    if (u) u.onend = u.onerror = () => {
      if (run === me && me.mode === "learn") {
        reading = false;
        drawRun();
      }
    };
  }
  const isLift = (a) => a.type === "lower" || a.type === "upper";
  function drawHist() {
    $("hist").innerHTML = acts.length ? acts.slice(0, shown).map((a) => {
      var _a2;
      if (isLift(a)) return '<li class="wide"><div><b>' + esc(a.name || (T[a.type] || T.other)[0]) + '</b><span class="sm dim">' + esc(fmt(a.date)) + " · " + esc(a.min) + " min · effort " + esc(a.eff) + " · back load " + Math.round(load(a)) + "</span>" + (a.lifts || []).map((l) => '<span class="ln">' + esc(l.n) + " <b>" + esc(said(l)) + "</b></span>").join("") + (a.note ? '<span class="sm dim">' + esc(a.note) + "</span>" : "") + '</div><div class="chips">' + ((a.lifts || []).length ? '<button type="button" data-r="' + esc(a.id) + '">Do it again</button>' : "") + '<button type="button" data-e="' + esc(a.id) + '">Edit</button><button type="button" data-d="' + esc(a.id) + '">Delete</button></div></li>';
      return a.ex ? '<li><div><b>Back care</b><span class="sm dim">' + esc(fmt(a.date)) + " · about " + esc(a.min) + " min<br>" + esc((day4(a.ex) === 4 ? ["All 4 daily exercises", ...a.ex.filter((i) => {
        var _a3;
        return ((_a3 = B[i]) == null ? void 0 : _a3.g) !== "day";
      }).map((i) => {
        var _a3;
        return (((_a3 = B[i]) == null ? void 0 : _a3.n) || i).toLowerCase();
      })] : a.ex.map((i) => {
        var _a3;
        return ((_a3 = B[i]) == null ? void 0 : _a3.n) || i;
      })).join(", ")) + '</span></div><span></span><button data-d="' + esc(a.id) + '">Delete</button></li>' : "<li><div><b>" + esc(((_a2 = T[a.type]) == null ? void 0 : _a2[0]) || a.type) + '</b><span class="sm dim">' + esc(fmt(a.date)) + " · " + esc(a.min) + " min · effort " + esc(a.eff) + " · back load " + Math.round(load(a)) + (a.note ? "<br>" + esc(a.note) : "") + '</span></div><button data-e="' + esc(a.id) + '">Edit</button><button data-d="' + esc(a.id) + '">Delete</button></li>';
    }).join("") : `<li style="display:block;border:0">Nothing logged yet. Add yesterday's activity too, because it counts towards today's advice.</li>`;
    $("more").hidden = acts.length <= shown;
  }
  function drawTrends() {
    var _a2, _b2;
    drawLifts();
    const s = (a, b) => {
      let n = 0;
      for (let i = a; i < b; i++) n += dayLoad(ds(back(i)));
      return n;
    }, w = s(0, 7), prev = s(7, 28) / 3, old = acts.length && acts[acts.length - 1].date <= ds(back(20));
    $("week").textContent = "Back load over the last 7 days: " + Math.round(w) + ". " + (old && prev ? w > prev * 1.3 ? "That's well above your usual " + Math.round(prev) + ", so go easier for a few days." : "Your usual week is about " + Math.round(prev) + "." : "After 3 weeks of logging, this compares with your usual week.");
    const N = +$("range").value, sv = $("chart"), W = sv.clientWidth || 340, L = 34, cw = (W - L - 6) / N, D = [...Array(N)].map((_, i) => {
      var _a3;
      const d = ds(back(N - 1 - i));
      return { d, p: (_a3 = cks[d]) == null ? void 0 : _a3.pain, l: dayLoad(d) };
    }), mx = Math.max(400, ...D.map((d) => d.l));
    const y = (p) => 112 - p * 8.6, X = (i) => L + cw * (i + 0.5);
    let o = '<text x="0" y="13">Pain</text><text x="0" y="149">Back load</text>';
    for (const p of [0, 5, 10]) o += '<path d="M' + L + " " + y(p) + "H" + W + '" stroke="var(--line)"/><text x="' + (L - 8) + '" y="' + (y(p) + (p === 10 ? 14 : 4)) + '" text-anchor="end">' + (p === 10 ? "" : p) + "</text>";
    let pts = "", go2 = 0;
    D.forEach((d, i) => {
      if (d.p == null) {
        go2 = 0;
        return;
      }
      pts += (go2 ? "L" : "M") + X(i) + " " + y(d.p);
      go2 = 1;
    });
    o += '<path d="' + pts + '" fill="none" stroke="var(--ink)" stroke-width="2.5"/>';
    D.forEach((d, i) => {
      if (d.p != null) o += '<circle cx="' + X(i) + '" cy="' + y(d.p) + '" r="4.5" fill="var(--ink)"><title>' + esc(fmt(d.d)) + ": pain " + esc(d.p) + "</title></circle>";
      const h = d.l / mx * 100;
      if (h) o += '<rect x="' + (X(i) - cw * 0.36) + '" y="' + (262 - h) + '" width="' + cw * 0.72 + '" height="' + h + '" rx="2" fill="var(--edge)"><title>' + esc(fmt(d.d)) + ": back load " + Math.round(d.l) + "</title></rect>";
      if ((N - 1 - i) % (N / 2 | 0) === 0) o += '<text x="' + X(i) + '" y="282" text-anchor="' + (i === N - 1 ? "end" : i < 2 ? "start" : "middle") + '">' + (i === N - 1 ? "Today" : esc(fmt(d.d).replace(/^\w+,? /, ""))) + "</text>";
    });
    sv.innerHTML = o + '<path d="M' + L + " 262H" + W + '" stroke="var(--line)"/>';
    const next = (d) => {
      const [a, b, c] = d.split("-").map(Number);
      return ds(new Date(a, b - 1, c + 1));
    }, first = acts.length ? acts[acts.length - 1].date : "9", by = {};
    for (const a of acts) ((_b2 = by[_a2 = a.type]) != null ? _b2 : by[_a2] = /* @__PURE__ */ new Set()).add(next(a.date));
    const all = Object.keys(cks).filter((d) => d > first), avg = (a) => a.reduce((n, d) => n + cks[d].pain, 0) / a.length;
    $("pats").innerHTML = Object.entries(by).map(([t, S]) => {
      var _a3;
      const A = all.filter((d) => S.has(d)), B2 = all.filter((d) => !S.has(d));
      return '<div class="pat"><b>' + esc(((_a3 = T[t]) == null ? void 0 : _a3[0]) || t) + "</b><span>" + (A.length >= 4 && B2.length >= 4 ? avg(A).toFixed(1) + " vs " + avg(B2).toFixed(1) + ' <span class="dim">(' + A.length + " and " + B2.length + " days)</span>" : '<span class="dim">Needs more days (' + Math.min(A.length, 4) + " of 4 after, " + Math.min(B2.length, 4) + " of 4 other)</span>") + "</span></div>";
    }).join("") || "<p>Log activities and check in the next morning. Patterns show after about two weeks.</p>";
  }
  function drawPlan() {
    for (let i = 0; i < 7; i++) $("d" + i).value = P[set.week[i]] ? set.week[i] : "rest";
    for (const k in TR) $("t-" + k).checked = set.trig.includes(k);
    $("stop").value = set.stop;
    for (const k in T) if ($("w-" + k) !== document.activeElement) $("w-" + k).value = wt(k);
  }
  // ---- Workouts: every set with its weight and reps ----
  const LIB = {
    Chest: ["Bench press", "Incline bench press", "Dumbbell bench press", "Dumbbell bench, back flat", "Incline dumbbell press", "Machine chest press", "Chest fly", "Cable fly", "Push-up", "Dip"],
    Back: ["Pull-up", "Chin-up", "Lat pulldown", "Seated cable row", "Barbell row", "Dumbbell row", "Chest-supported row", "T-bar row", "Machine row", "Back extension", "Shrug"],
    Shoulders: ["Overhead press", "Dumbbell shoulder press", "Machine shoulder press", "Half-kneeling landmine press", "Lateral raise", "Front raise", "Rear delt fly", "Face pull"],
    Arms: ["Barbell curl", "Dumbbell curl", "Hammer curl", "Cable curl", "Preacher curl", "Triceps pushdown", "Overhead triceps extension", "Skull crusher", "Close-grip bench press"],
    Legs: ["Back squat", "Front squat", "Goblet squat", "Hack squat", "Leg press", "Deadlift", "Romanian deadlift", "Trap bar deadlift", "Sumo deadlift", "Hip thrust", "Glute bridge", "Dumbbell split squat", "Bulgarian split squat", "Reverse lunge", "Walking lunge", "Step-up", "Leg curl", "Leg extension", "Calf raise", "Hip abduction", "Hip adduction", "Kettlebell swing"],
    Core: ["Plank", "Side plank", "Dead bug", "Bird dog", "Pallof press", "Suitcase carry", "Farmer's carry", "Hanging leg raise", "Cable crunch", "Ab wheel", "Russian twist", "Cable woodchop"]
  };
  const has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k), key = (n) => String(n).trim().toLowerCase().replace(/\s+/g, " ").replace(/’/g, "'");
  const UNIT = { "plank": "s", "side plank": "s", "suitcase carry": "m", "farmer's carry": "m" }, UL = { "": ["reps", "reps"], s: ["sec", "seconds"], m: ["m", "metres"] }, unit = (n) => has(UNIT, key(n)) ? UNIT[key(n)] : "";
  const NOKG = new Set(["push-up", "dip", "pull-up", "chin-up", "back extension", "glute bridge", "plank", "side plank", "dead bug", "bird dog", "hanging leg raise", "ab wheel", "russian twist"]);
  const LEGS = new Set(LIB.Legs.map(key)), TOP = new Set([].concat(LIB.Chest, LIB.Back, LIB.Shoulders, LIB.Arms).map(key));
  // what each lift asks of your back, and what replaces it on a sore day
  const TAG = { "Front squat": ["load"], "Romanian deadlift": ["load", "bend"], "Sumo deadlift": ["load", "bend"], "Trap bar deadlift": ["load", "bend"], "T-bar row": ["load", "bend"], "Kettlebell swing": ["load", "bend"], "Dumbbell shoulder press": ["load"], "Farmer's carry": ["load"], "Incline bench press": ["arch"], "Close-grip bench press": ["arch"], "Russian twist": ["twist"], "Cable woodchop": ["twist"] }, ALT = {}, TW = { load: "puts weight on your spine", bend: "bends you forward", arch: "arches your back", twist: "twists your back" };
  for (const k in P) for (const [n, , , tg, alt] of P[k].x || []) {
    if (tg) TAG[n] = tg;
    if (alt) ALT[n] = alt;
  }
  const lc = (n) => /^(T-|Pallof|Romanian|Russian|Bulgarian)/.test(n) ? n : n.charAt(0).toLowerCase() + n.slice(1);
  const SN = { squat: "Squat day", push: "Push day", hinge: "Hinge day", pull: "Pull day" };
  // a day starts with what you had in it last time, or the app's list the first time
  const dayOf = (f) => has(set.days, f) ? set.days[f] : P[f].x;
  function sess(f) {
    const j = judge(cur()), D = dayOf(f), out = [];
    for (const [n, s, r] of D) {
      const alt = has(ALT, n) && (j.l === "amber" || TAG[n].some((t) => set.trig.includes(t))) ? ALT[n] : null;
      if (alt && (D.some((x) => x[0] === alt[0]) || out.some((x) => x.n === alt[0]))) continue;
      const [n2, s2, r2] = alt || [n, s, r];
      out.push({ n: n2, r: r2 || "", k: j.tired ? Math.min(s2, Math.max(2, s2 - 1)) : s2, o: n, sw: alt ? 1 : 0 });
    }
    return out;
  }
  const num = (v) => {
    const n = parseFloat(String(v).replace(",", "."));
    return n > 0 ? n : 0;
  }, nf = (v) => String(+(+v).toFixed(2)), plural = (n, w) => n + " " + w + (n === 1 ? "" : "s"), cap = (l) => Math.max(0, ...(l.sets || [[l.kg]]).map((s) => +s[0] || 0));
  // "60 kg × 8, 8, 7; 62.5 kg × 5"
  function said(l) {
    if (!l.sets) return l.kg ? nf(l.kg) + " kg" : "";
    const u = l.u ? " " + l.u : "", G = [];
    for (const [kg, r] of l.sets) {
      const g = G[G.length - 1];
      if (g && g.kg === kg) g.r.push(r);
      else G.push({ kg, r: [r] });
    }
    return G.map((g) => {
      const R = g.r.filter((r) => r).map((r) => r + u).join(", ");
      return g.kg ? nf(g.kg) + " kg" + (R ? " × " + R : g.r.length > 1 ? ", " + g.r.length + " sets" : "") : R + (u ? "" : R === "1" ? " rep" : " reps");
    }).join("; ");
  }
  // the workout you're filling in. It's stored on every change, so closing the app loses nothing.
  let lift = null, wkWas = "", afOn = false, saving = false;
  const DK = "training-log-draft";
  try {
    const d = JSON.parse(localStorage.getItem(DK));
    if (d && Array.isArray(d.x) && d.date) lift = d;
  } catch {
  }
  const keep = () => {
    try {
      if (lift) localStorage.setItem(DK, JSON.stringify(lift));
      else localStorage.removeItem(DK);
      return true;
    } catch {
      say("Not saved. Your phone may be out of storage.");
      return false;
    }
  };
  const cnt = (s) => !!s.ok || !s.off && num(s.kg) > 0, nSets = () => lift.x.reduce((n, e) => n + e.s.filter(cnt).length, 0);
  const wkEx = (n, k, x) => Object.assign({ n, r: "", k, s: [...Array(k)].map(() => ({ kg: "", r: "" })) }, x);
  // the last time you did this exercise, before the workout you're filling in
  function prev(n) {
    const k = key(n);
    for (const a of acts) {
      if (lift && (a.id === lift.id || a.date > lift.date || a.date === lift.date && lift.id && (a.at || 0) > lift.at)) continue;
      const l = (a.lifts || []).find((l2) => key(l2.n) === k);
      if (l) return { d: a.date, l, sets: l.sets || [[l.kg, null]] };
    }
    return null;
  }
  // the grey numbers: last time's set, unless you've already changed the weight today
  function ghost(e, j, p = prev(e.n)) {
    const S = p ? p.sets : [], at0 = (i) => S.length ? S[Math.min(i, S.length - 1)] : [null, null];
    let [kg, r] = at0(j);
    for (let i = j - 1; i >= 0; i--) if (cnt(e.s[i])) {
      const k = num(e.s[i].kg) || null;
      if (k !== (at0(i)[0] || null)) kg = k;
      if (!r && !parseInt(e.r, 10)) r = num(e.s[i].r);
      break;
    }
    return { kg: kg || null, r: r || parseInt(e.r, 10) || null };
  }
  function care(n) {
    if (lift.id || lift.date !== today() || !has(TAG, n)) return "";
    const mine2 = TAG[n].filter((t) => set.trig.includes(t)), l = judge(cur()).l;
    if (mine2.length) return "This " + mine2.map((t) => TW[t]).join(" and ") + ", which you ticked in Plan. Go light, or pick another.";
    return l === "amber" || l === "red" ? "Your back is sore today, and this " + TAG[n].map((t) => TW[t]).join(" and ") + ". Go light, or pick another." : "";
  }
  const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12.5l4.3 4.3 8.7-9.6"/></svg>';
  const wkRow = (e, j) => {
    const [u, w] = UL[unit(e.n)], t = "Set " + (j + 1) + " of " + esc(e.n) + ", ";
    return '<li><span aria-hidden="true">' + (j + 1) + '</span><label class="fld"><input type="text" inputmode="decimal" autocomplete="off" maxlength="6" data-k="kg" data-j="' + j + '" aria-label="' + t + 'weight in kg"><i>kg</i></label><span aria-hidden="true">×</span><label class="fld"><input type="text" inputmode="numeric" autocomplete="off" maxlength="3" data-k="r" data-j="' + j + '" aria-label="' + t + w + '"><i>' + u + '</i></label><button type="button" class="chk" data-ok="' + j + '" aria-pressed="false" aria-label="' + t + 'done">' + TICK + "</button></li>";
  };
  function wkCard(e, i) {
    const p = prev(e.n), c = care(e.n), T1 = [];
    if (e.sw) T1.push("In place of " + lc(e.o) + " today");
    if (e.r) T1.push("Aim for " + plural(e.k, "set") + " of " + e.r);
    if (p) T1.push("Last time, " + fmt(p.d) + ": " + said(p.l));
    return '<li class="ex" data-i="' + i + '"><div class="ex-h"><h3>' + esc(e.n) + '</h3><button type="button" class="lk" data-rm aria-label="Remove ' + esc(e.n) + '">Remove</button></div>' + (T1.length ? T1 : ["First time logging this one"]).map((t) => '<p class="sm dim">' + esc(t) + "</p>").join("") + (c && !e.sw ? '<p class="sm mine">' + c + "</p>" : "") + '<ol class="sets">' + e.s.map((s, j) => wkRow(e, j)).join("") + '</ol><div class="ex-f"><button type="button" data-more>Add set</button>' + (e.s.length > 1 ? '<button type="button" class="lk" data-less>Remove set</button>' : "") + (has(HT, e.n) ? '<button type="button" class="lk" data-how aria-expanded="false">How to do it</button></div><p hidden>' + HT[e.n] + "</p>" : "</div>") + "</li>";
  }
  function wkFill(i) {
    const e = lift.x[i], li = $("wk-x").children[i];
    if (!e || !li) return;
    const last = prev(e.n);
    li.querySelectorAll(".sets li").forEach((row, j) => {
      const s = e.s[j], g = ghost(e, j, last), [a, b] = row.querySelectorAll("input");
      for (const [el, v, p] of [[a, s.kg, g.kg ? nf(g.kg) : "–"], [b, s.r, g.r ? String(g.r) : "–"]]) {
        if (el.value !== v) el.value = v;
        if (el.placeholder !== p) el.placeholder = p;
      }
      row.querySelector(".chk").setAttribute("aria-pressed", s.ok ? "true" : "false");
      row.classList.toggle("off", !!s.off);
      row.classList.toggle("on", !!s.ok);
    });
  }
  const wkMin = () => {
    if (lift.min) return lift.min;
    const t = Math.round((Date.now() - lift.at) / 6e4), p = acts.find((a) => a.type === "upper" || a.type === "lower");
    return lift.date === today() && t >= 20 && t <= 240 ? t : p ? p.min : 60;
  }, wkType = () => {
    if (lift.type) return lift.type;
    let lo = 0, up = 0;
    for (const e of lift.x) {
      const n = e.s.filter(cnt).length || 0.01;
      if (LEGS.has(key(e.n))) lo += n;
      else if (TOP.has(key(e.n))) up += n;
    }
    return lo || up ? lo >= up ? "lower" : "upper" : lift.tpl ? P[lift.tpl].a : "upper";
  };
  function wkSum() {
    const n = lift ? nSets() : 0;
    tx("lw-t", lift ? lift.id ? "Finish your edit" : "Continue your workout" : "Log a workout");
    tx("lw-s", lift ? lift.date === today() || lift.id ? n ? plural(n, "set") + " so far" : "No sets yet" : "Unfinished, from " + fmt(lift.date) : (() => {
      const a = acts.find((x) => isLift(x) && x.date === today());
      return a ? (a.name || "Workout") + " logged today" : "Sets, reps and weight";
    })());
    if (P[focus()].x) tx("s-log", lift && !lift.id ? "Continue your workout" : "Start this workout");
    document.body.classList.toggle("lifting", !!lift);
    if (!lift) return;
    if (!lift.sure) tx("wk-n", n ? plural(n, "set") + " in " + plural(lift.x.filter((e) => e.s.some(cnt)).length, "exercise") : "");
    if ($("wk-type") !== document.activeElement) $("wk-type").value = wkType();
    if ($("wk-min") !== document.activeElement) $("wk-min").value = wkMin();
  }
  function drawLog() {
    $("wk-off").hidden = !!lift;
    $("wk-on").hidden = !lift;
    $("af").hidden = !afOn;
    wkSum();
    if (!lift) {
      $("wk-x").innerHTML = wkWas = "";
      const f = acts.some((a) => isLift(a) && a.date === today()) ? "" : focus(), l = judge(cur()).l;
      $("wk-say").textContent = l === "red" || l === "er" ? "Today's advice is to skip training. You can still log a workout you've already done." : "Pick your day, or start empty and add your own exercises.";
      const list = (k) => dayOf(k).map((x) => x[0]), few = (a) => a.slice(0, 2).map((n, i) => i ? lc(n) : n).join(", ") + (a.length > 2 ? " and " + (a.length - 2) + " more" : "");
      $("wk-pick").innerHTML = Object.keys(SN).sort((a, b) => (b === f) - (a === f)).map((k) => '<button type="button" data-tpl="' + k + '"' + (k === f ? ' class="go"' : "") + "><b>" + SN[k] + "</b><span>" + esc(few(list(k))) + "</span></button>").join("") + '<button type="button" data-tpl=""><b>Empty workout</b><span>Add your own exercises</span></button><button type="button" id="af-open"><b>Something else</b><span>Cardio, sport or a walk</span></button>';
      return;
    }
    tx("wk-h", lift.id ? "Edit workout" : lift.name || "Your workout");
    tx("wk-sub", lift.id ? "Your changes count once you save them." : acts.filter((a) => (a.lifts || []).some((l) => l.sets)).length < 3 ? "Type your numbers, or tap a tick box to log the grey ones. It saves as you go, so you can close the app and come back." : "Saves as you go.");
    const h = lift.x.map(wkCard).join("");
    if (h !== wkWas) $("wk-x").innerHTML = wkWas = h;
    lift.x.forEach((e, i) => wkFill(i));
    for (const [i, v] of [["wk-date", lift.date], ["wk-eff", lift.eff], ["wk-note", lift.note]]) if ($(i) !== document.activeElement && $(i).value !== String(v)) $(i).value = v;
    $("wk-date").max = today();
    tx("o-wk-eff", String(lift.eff));
    tx("wk-save", lift.id ? "Save changes" : "Save workout");
    for (const i of ["wk-drop", "wk-no"]) tx(i, lift.id ? "Cancel edit" : "Discard");
    fillSlides();
  }
  const wkCh = (all) => {
    if (lift) lift.sure = 0;
    const ok = keep();
    if (all) drawLog();
    else wkSum();
    return ok;
  };
  function wkBusy() {
    if (!lift) return false;
    go("log");
    say(lift.id ? "Save or cancel this edit first." : "Save or discard this workout first.");
    return true;
  }
  function wkStart(tpl, x, name) {
    if (!can()) return;
    if (!lift) {
      lift = { tpl, name: name || (tpl ? SN[tpl] : ""), at: Date.now(), date: today(), eff: 6, note: "", x: x || (tpl ? sess(tpl).map((e) => wkEx(e.n, e.k, { r: e.r, o: e.o, sw: e.sw })) : []) };
      afOn = false;
      stopEdit();
      wkCh(true);
    }
    go("log");
    if (!lift.x.length) pkOpen();
  }
  function wkEdit(a) {
    if (wkBusy()) return;
    lift = { id: a.id, tpl: a.tpl || "", name: a.name || "", at: a.at || 0, date: a.date, min: a.min, eff: a.eff, note: a.note || "", type: a.type, x: (a.lifts || []).map((l) => {
      const S = l.sets || [[l.kg, null]];
      return wkEx(l.n, S.length, { s: S.map(([kg, r]) => ({ kg: kg ? nf(kg) : "", r: r ? String(r) : "", ok: 1, bw: kg ? 0 : 1 })) });
    }) };
    afOn = false;
    stopEdit();
    wkCh(true);
    go("log");
  }
  // the same exercises again, with your latest numbers in grey
  function wkAgain(a) {
    if (wkBusy()) return;
    const D = a.tpl && has(SN, a.tpl) ? dayOf(a.tpl) : [];
    wkStart(D.length ? a.tpl : "", a.lifts.map((l) => {
      const d = D.find((x) => x[0] === l.n);
      return wkEx(l.n, (l.sets || [0]).length, d ? { r: d[2] || "", o: l.n } : {});
    }), a.name);
  }
  function wkTick(i, j) {
    const e = lift.x[i], s = e.s[j];
    if (s.ok) {
      s.ok = 0;
      s.off = 1;
    } else {
      const g = ghost(e, j);
      if (!s.kg && !s.bw && g.kg) s.kg = nf(g.kg);
      if (!num(s.r) && g.r) s.r = String(g.r);
      const el = (k) => $("wk-x").children[i].querySelector('[data-k="' + k + '"][data-j="' + j + '"]');
      if (num(s.r) || num(s.kg)) {
        s.ok = 1;
        s.off = 0;
        if (!num(s.kg) && !s.bw && !NOKG.has(key(e.n))) el("kg").focus();
      } else el(NOKG.has(key(e.n)) ? "r" : "kg").focus();
    }
    wkFill(i);
    wkCh();
  }
  // what this day should start with next time. Sore-day swaps and lighter days don't change it.
  function wkDay(L) {
    const out = [];
    for (const [n, s, r] of dayOf(L.tpl)) {
      const e = L.x.find((x) => x.o === n);
      if (e) out.push([n, e.sw || e.s.length === e.k ? s : e.s.length, r || ""]);
      else if (!(L.gone || []).includes(n)) out.push([n, s, r || ""]);
    }
    for (const e of L.x) if (!e.o && e.s.some(cnt) && !out.some((x) => x[0] === e.n)) out.push([e.n, e.s.length, String(Math.round(num(e.s.find(cnt).r)) || "")]);
    return out;
  }
  async function wkSave() {
    if (!lift || saving || !can()) return;
    const L = lift;
    if (!L.date || L.date > today()) {
      say("Not saved. Pick today or an earlier date.");
      $("wk-date").focus();
      return;
    }
    const lifts = [];
    for (const e of L.x) {
      const S = e.s.filter(cnt).map((s) => [num(s.kg) || null, Math.round(num(s.r)) || null]).filter((s) => s[0] || s[1]);
      if (S.length) lifts.push({ n: e.n, kg: Math.max(0, ...S.map((s) => s[0] || 0)), sets: S, ...unit(e.n) ? { u: unit(e.n) } : {} });
    }
    if (!lifts.length && !L.sure) {
      L.sure = 1;
      tx("wk-n", "No sets logged yet. Type your numbers, or tap the tick boxes to log the grey ones. To save only the time and effort, tap Save again.");
      return;
    }
    const best = lifts.filter((l) => {
      const was = Math.max(0, ...acts.filter((a) => a.id !== L.id).map((a) => Math.max(0, ...(a.lifts || []).filter((x) => key(x.n) === key(l.n)).map(cap))));
      return was && l.kg > was;
    });
    const id = L.id || nid(), v = { type: wkType(), date: L.date, min: Math.min(900, Math.round(num($("wk-min").value))) || 60, eff: L.eff, note: L.note.trim(), lifts, at: L.at || Date.now() };
    if (L.name) v.name = L.name;
    if (L.tpl) v.tpl = L.tpl;
    saving = true;
    if (!L.id && L.tpl && lifts.length) {
      const d = wkDay(L), days = { ...set.days };
      if (d.length) days[L.tpl] = d;
      else delete days[L.tpl];
      set = { ...set, days };
      const s = set;
      q = q.then(() => put("/settings", s, ""));
    }
    const ok = await (q = q.then(() => put("/lists/activities/" + id, v, L.id ? "Changes saved." : best.length ? "Workout saved. New best: " + best[0].n + ", " + nf(best[0].kg) + " kg" + (best.length > 1 ? ", and " + (best.length - 1) + " more." : ".") : "Workout saved.")));
    saving = false;
    if (!ok) return;
    if (lift === L) lift = null;
    keep();
    draw();
    go("log");
  }
  // ---- Picking exercises ----
  let pkFrom = 0;
  const known = () => {
    const M = /* @__PURE__ */ new Map();
    for (const a of acts) for (const l of a.lifts || []) if (!M.has(key(l.n))) M.set(key(l.n), l);
    return M;
  };
  function pkDraw() {
    const t = $("pk-q").value.trim().replace(/\s+/g, " "), W = key(t).split(" "), hit = (n) => W.every((w) => key(n).includes(w)), M = known(), on = new Set(lift.x.map((e) => key(e.n)));
    const row = (n) => '<li><button type="button" data-n="' + esc(n) + '" aria-pressed="' + on.has(key(n)) + '"><span>' + esc(n) + '</span><span class="sm dim">' + (M.has(key(n)) && cap(M.get(key(n))) ? nf(cap(M.get(key(n)))) + " kg" : "") + '</span><i class="chk">' + TICK + "</i></button></li>";
    const mine2 = [...M.values()].map((l) => l.n).filter(hit).slice(0, t ? 40 : 8), own = new Set(mine2.map(key));
    const G = [["Yours", mine2]].concat(Object.entries(LIB).map(([g, a]) => [g, a.filter((n) => hit(n) && !(t && own.has(key(n))))])).filter((g) => g[1].length);
    const exact = M.has(key(t)) || Object.values(LIB).some((a) => a.some((n) => key(n) === key(t))), extra = lift.x.filter((e) => !M.has(key(e.n)) && !Object.values(LIB).some((a) => a.includes(e.n)) && hit(e.n)).map((e) => e.n);
    if (extra.length) G.unshift(["Added now", extra]);
    const own2 = t && !exact && !on.has(key(t)) ? '<button type="button"' + (G.length ? "" : ' class="go"') + ' id="pk-own">Add “' + esc(t) + "” as your own</button>" : "";
    $("pk-l").innerHTML = G.map(([g, a]) => "<h3>" + g + "</h3><ul>" + a.map(row).join("") + "</ul>").join("") + own2;
    const n = lift.x.length - pkFrom;
    tx("pk-x", n > 0 ? "Done, " + n + " added" : "Done");
  }
  function pkOpen() {
    if (!lift) return;
    pkFrom = lift.x.length;
    $("pk-q").value = "";
    pkDraw();
    $("pk").hidden = false;
    $("pk").scrollTop = 0;
    if (matchMedia("(hover:hover)").matches) $("pk-q").focus();
    else $("pk-x").focus({ preventScroll: true });
  }
  function pkClose() {
    $("pk").hidden = true;
    drawLog();
    const c = $("wk-x").children[Math.min(pkFrom, lift.x.length - 1)];
    if (c && lift.x.length > pkFrom) c.scrollIntoView();
    $("wk-add").focus({ preventScroll: true });
  }
  function pkAdd(n) {
    const i = lift.x.findIndex((e) => key(e.n) === key(n));
    if (i < 0) {
      const p = known().get(key(n)), b = lift.tpl ? dayOf(lift.tpl).find((x) => x[0] === n) : null;
      lift.x.push(wkEx(n, b ? b[1] : p && p.sets ? Math.min(6, p.sets.length) : 3, b ? { r: b[2] || "", o: n } : {}));
      if (lift.gone) lift.gone = lift.gone.filter((x) => x !== n);
    } else if (lift.x[i].s.some(cnt)) {
      say(lift.x[i].n + " has sets in it, so it stays. You can remove it from the workout itself.");
      return;
    } else {
      wkOut(i);
      pkFrom = Math.min(pkFrom, lift.x.length);
    }
    keep();
  }
  const wkOut = (i) => {
    const e = lift.x.splice(i, 1)[0];
    if (e.o && !e.sw) lift.gone = [...lift.gone || [], e.o];
    return e;
  };
  // ---- Progress for each exercise ----
  let lfN = "", lfI = -1;
  function drawLifts() {
    const M = /* @__PURE__ */ new Map();
    for (const a of acts) for (const l of a.lifts || []) {
      const k = key(l.n);
      if (!M.has(k)) M.set(k, { n: l.n, p: [] });
      M.get(k).p.unshift({ d: a.date, l });
    }
    $("lf-none").hidden = M.size > 0;
    $("lf").hidden = !M.size;
    if (!M.size) return;
    if (!M.has(lfN)) {
      lfN = ([...M].find((m) => m[1].p.length > 1) || [...M][0])[0];
      lfI = -1;
    }
    if ($("lf-n") !== document.activeElement) {
      $("lf-n").innerHTML = [...M].map(([k, v]) => '<option value="' + esc(k) + '">' + esc(v.n) + "</option>").join("");
      $("lf-n").value = lfN;
    }
    const p = M.get(lfN).p, kg = p.some((x) => cap(x.l)), u = p[p.length - 1].l.u || "", val = (x) => kg ? cap(x.l) : Math.max(0, ...(x.l.sets || []).map((s) => +s[1] || 0)), V = p.map(val), un = kg ? " kg" : u ? " " + u : " reps";
    // -1 means the newest session
    const sel = lfI < 0 || lfI >= p.length ? p.length - 1 : lfI;
    const b = V.indexOf(Math.max(...V));
    $("lf-b").innerHTML = "<b>" + (kg ? "Heaviest" : u ? "Longest" : "Most reps") + ": " + nf(V[b]) + un + "</b> on " + esc(fmt(p[b].d));
    $("lf-all").innerHTML = p.map((x) => "<li><span>" + esc(fmt(x.d)) + "</span><b>" + esc(said(x.l)) + "</b></li>").reverse().join("");
    const sv = $("lf-c"), many = p.length > 1;
    sv.style.display = many ? "" : "none";
    $("lf-r").innerHTML = many ? "<b>" + esc(said(p[sel].l)) + "</b> on " + esc(fmt(p[sel].d)) : "Log it once more and your progress shows here as a line.";
    if (!many) return;
    const W2 = sv.clientWidth || 340, t = p.map((x) => {
      const [y, m, d] = x.d.split("-").map(Number);
      return Date.UTC(y, m - 1, d);
    }), span = t[t.length - 1] - t[0], lo0 = Math.min(...V), hi0 = Math.max(...V), step = [1, 2, ...kg ? [2.5] : [], 5, 10, 20, 25, 50, 100, 200].find((s) => (hi0 - lo0 || s) / s <= 3) || 500;
    let lo = Math.max(0, Math.floor(lo0 / step) * step), hi = Math.ceil(hi0 / step) * step;
    if (lo === hi) {
      hi += step;
      lo = Math.max(0, lo - step);
    }
    const L = 12 + 8 * Math.max(nf(lo).length, nf(hi).length, nf(lo + step).length), X = (i) => L + 8 + (span ? (t[i] - t[0]) / span : i / (p.length - 1)) * (W2 - L - 16), Y = (v) => 178 - (v - lo) / (hi - lo) * 150;
    let o = "";
    for (let v = lo; v <= hi + 1e-9; v += step) o += '<path d="M' + L + " " + Y(v) + "H" + W2 + '" stroke="var(--line)"/><text x="' + (L - 8) + '" y="' + (Y(v) + 4.5) + '" text-anchor="end">' + nf(v) + "</text>";
    o += '<path d="M' + X(sel) + " 22V178" + '" stroke="var(--dim)"/><path d="' + V.map((v, i) => (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1)).join("") + '" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
    V.forEach((v, i) => o += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="' + (i === sel ? 6.5 : 4.5) + '" fill="var(--ink)" stroke="var(--card)" stroke-width="2"/>');
    const sh = (d) => esc(fmt(d).replace(/^\w+,? /, ""));
    o += '<text x="' + L + '" y="202">' + (span ? sh(p[0].d) : "") + '</text><text x="' + W2 + '" y="202" text-anchor="end">' + sh(p[p.length - 1].d) + '</text><text x="0" y="12">' + (kg ? "Heaviest set, kg" : u ? "Longest set, " + u : "Most reps in a set") + "</text>";
    sv.innerHTML = o;
    sv.near = (x) => p.reduce((n, _, i) => Math.abs(X(i) - x) < Math.abs(X(n) - x) ? i : n, 0);
    sv.len = p.length;
    sv.sel = sel;
  }
  function draw() {
    syncOwn();
    if (day !== today()) {
      day = today();
      touched = false;
      pick = "";
      $("s-pick").value = "";
      if (!edit) $("a-date").value = day;
      for (const [k, v] of [["pain", 0], ["sleep", 7], ["energy", 3]]) $(k).value = v;
      $("leg").checked = $("er").checked = false;
    }
    const c = cks[today()];
    if (c && !touched) {
      for (const k of ["pain", "sleep", "energy"]) $(k).value = c[k];
      $("leg").checked = !!c.leg;
      $("er").checked = !!c.er;
    }
    $("ci-save").textContent = c ? "Update check-in" : "Save check-in";
    drawToday();
    drawHist();
    drawTrends();
    drawPlan();
  }
  const opts = (o) => Object.entries(o).map(([k, v]) => '<option value="' + esc(k) + '">' + esc(v[0]) + "</option>").join(""), popts = Object.entries(P).map(([k, v]) => '<option value="' + k + '">' + v.t + "</option>").join("");
  $("s-pick").innerHTML = '<option value="">Follow my plan</option>' + popts;
  const sopts = Object.entries(P).map(([k, v]) => '<option value="' + k + '">' + (SN[k] || v.t) + "</option>").join("");
  $("days").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((i) => '<div><label for="d' + i + '">' + DN[i] + '</label><select id="d' + i + '">' + sopts + "</select></div>").join("");
  $("trigs").innerHTML = Object.entries(TR).map(([k, v]) => '<label class="tick"><input type="checkbox" id="t-' + k + '">' + v + "</label>").join("");
  $("stop").innerHTML = [5, 6, 7].map((n) => '<option value="' + n + '">' + n + " out of 10</option>").join("");
  const MINE = /* @__PURE__ */ new Set();
  function drawTypes() {
    const v = $("a-type").value;
    $("a-type").innerHTML = opts(Object.fromEntries(Object.entries(T).filter(([k]) => k !== "lower" && k !== "upper"))) + '<option value="+">Add your own…</option>';
    if (T[v]) $("a-type").value = v;
    $("facts").innerHTML = Object.entries(T).map(([k, v2]) => '<div><label for="w-' + esc(k) + '">' + esc(v2[0]) + '</label><input type="number" id="w-' + esc(k) + '" min="0" max="3" step="0.1"></div>').join("");
  }
  function syncOwn() {
    let changed = false;
    const own = set.own || [];
    for (const [k, n] of own) if (!T[k] || T[k][0] !== n) {
      T[k] = [n, 1];
      MINE.add(k);
      changed = true;
    }
    for (const k of [...MINE]) if (!own.some((o) => o[0] === k)) {
      delete T[k];
      MINE.delete(k);
      changed = true;
    }
    if (changed) drawTypes();
  }
  drawTypes();
  $("a-type").addEventListener("change", () => {
    const add = $("a-type").value === "+";
    $("own").hidden = !add;
    if (add) $("own-n").focus();
  });
  $("own-b").onclick = () => {
    const n = $("own-n").value.trim();
    if (!n) {
      $("own-n").focus();
      return;
    }
    const same = Object.entries(T).find(([, v]) => v[0].toLowerCase() === n.toLowerCase());
    if (same) $("a-type").value = same[0];
    else {
      if (!can()) return;
      const k = "own-" + nid();
      set = { ...set, own: [...set.own || [], [k, n]] };
      syncOwn();
      $("a-type").value = k;
      const s = set;
      q = q.then(() => put("/settings", s, "Activity added."));
    }
    $("own-n").value = "";
    $("own").hidden = true;
    drawPlan();
  };
  $("own-n").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      $("own-b").click();
    }
  });
  $("a-date").value = today();
  $("b-lvl").innerHTML = [1, 2, 3].map((l) => '<option value="' + l + '">' + LN[l] + ", " + mins(DAY, l) + " min a day</option>").join("");
  const can = () => {
    if (ready) return true;
    say("Not saved: this browser is blocking storage. Open the app from its Home Screen icon.");
    return false;
  };
  async function put(path, val, msg, act) {
    if (!can()) return false;
    try {
      val === null ? await db.doc(root + path).delete() : await db.doc(root + path).set(val);
      say(msg, act);
      return true;
    } catch (e) {
      say("Not saved. Your phone may be out of storage.");
      return false;
    }
  }
  $("ci").addEventListener("input", () => {
    touched = true;
    drawToday();
  });
  $("ci").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (await put("/lists/checkins/" + today(), { ...form(), date: today() }, "Check-in saved.")) {
      touched = false;
      drawToday();
    }
  });
  $("s-pick").onchange = (e) => {
    pick = e.target.value;
    drawToday();
  };
  const afShow = (type) => {
    stopEdit();
    if (type) $("a-type").value = type;
    afOn = true;
    drawLog();
    go("log");
    $("af").scrollIntoView();
  }, afHide = () => {
    stopEdit();
    afOn = false;
    drawLog();
  };
  $("s-log").onclick = () => {
    const f = focus();
    if (P[f].x) wkStart(f);
    else afShow(P[f].a);
  };
  $("lw").onclick = () => go("log");
  $("wk-pick").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id === "af-open") afShow();
    else wkStart(b.dataset.tpl);
  };
  const wkI = (t) => +t.closest(".ex").dataset.i;
  $("wk-x").addEventListener("input", (ev) => {
    const t = ev.target, i = wkI(t), e = lift.x[i], j = +t.dataset.j, s = e.s[j], f = t.dataset.k, v = t.value.replace(f === "r" ? /[^\d]/g : /[^\d.,]/g, "");
    if (v !== t.value) t.value = v;
    s[f] = v;
    s.off = 0;
    if (f === "kg") {
      s.bw = v ? 0 : 1;
      s.auto = 0;
      if (!num(v) && !num(s.r)) s.ok = 0;
    } else {
      s.ok = num(v) ? 1 : 0;
      const g = s.ok && !s.kg && !s.bw ? ghost(e, j).kg : null;
      if (g) {
        s.kg = nf(g);
        s.auto = 1;
      } else if (!s.ok && s.auto) {
        s.kg = "";
        s.auto = 0;
      }
    }
    wkFill(i);
    wkCh();
  });
  $("wk-x").addEventListener("focusin", (ev) => {
    const t = ev.target;
    if (t.tagName === "INPUT") setTimeout(() => {
      if (t === document.activeElement) t.setSelectionRange(0, t.value.length);
    });
  });
  $("wk-x").addEventListener("keydown", (ev) => {
    if (ev.key !== "Enter" || ev.target.tagName !== "INPUT") return;
    ev.preventDefault();
    const a = [...$("wk-x").querySelectorAll("input")], n = a[a.indexOf(ev.target) + 1];
    if (n) n.focus();
    else ev.target.blur();
  });
  $("wk-x").onclick = (ev) => {
    const b = ev.target.closest("button");
    if (!b) return;
    const L = lift, i = wkI(b), e = L.x[i], undo = (f) => () => {
      if (lift !== L) return;
      f();
      wkCh(true);
    };
    if (b.dataset.ok) return wkTick(i, +b.dataset.ok);
    if ("how" in b.dataset) {
      const p = b.parentElement.nextElementSibling;
      p.hidden = !p.hidden;
      b.setAttribute("aria-expanded", String(!p.hidden));
      return;
    }
    if ("more" in b.dataset) e.s.push({ kg: "", r: "" });
    else if ("less" in b.dataset) {
      const s = e.s.pop();
      if (cnt(s)) say("Set removed.", undo(() => e.s.push(s)));
    } else {
      wkOut(i);
      say(e.n + " removed.", undo(() => {
        L.x.splice(i, 0, e);
        if (L.gone) L.gone = L.gone.filter((n) => n !== e.o);
      }));
    }
    wkCh(true);
  };
  $("wk-add").onclick = pkOpen;
  $("wk-save").onclick = wkSave;
  $("wk-drop").onclick = $("wk-no").onclick = () => {
    const L = lift, used = L.id || L.x.some((e) => e.s.some(cnt));
    lift = null;
    keep();
    drawToday();
    go("log");
    say(L.id ? "Edit cancelled." : "Workout discarded.", used ? () => {
      if (lift) return;
      lift = L;
      wkCh(true);
    } : null);
  };
  $("wk-min").oninput = () => {
    lift.min = Math.min(900, Math.round(num($("wk-min").value))) || 0;
    wkCh();
  };
  $("wk-date").onchange = () => {
    lift.date = $("wk-date").value || lift.date;
    wkCh(true);
  };
  $("wk-eff").oninput = () => {
    lift.eff = +$("wk-eff").value;
    tx("o-wk-eff", $("wk-eff").value);
    wkCh();
  };
  $("wk-type").onchange = () => {
    lift.type = $("wk-type").value;
    wkCh();
  };
  $("wk-note").oninput = () => {
    lift.note = $("wk-note").value;
    wkCh();
  };
  $("pk-x").onclick = pkClose;
  $("pk-q").oninput = pkDraw;
  const pkOwn = () => {
    const t = $("pk-q").value.trim().replace(/\s+/g, " ");
    pkAdd(t.charAt(0).toUpperCase() + t.slice(1));
    $("pk-q").value = "";
    pkDraw();
  };
  $("pk-q").addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const b = $("pk-l").querySelectorAll("button");
    if (b.length === 1) b[0].click();
    $("pk-q").blur();
  });
  $("pk-l").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id === "pk-own") return pkOwn();
    pkAdd(b.dataset.n);
    pkDraw();
  };
  $("lf-n").onchange = () => {
    lfN = $("lf-n").value;
    lfI = -1;
    $("lf-n").blur();
    drawLifts();
  };
  const lfAt = (e) => {
    const sv = $("lf-c"), i = sv.near(e.clientX - sv.getBoundingClientRect().left);
    if (i !== sv.sel) {
      lfI = i;
      drawLifts();
    }
  };
  $("lf-c").addEventListener("pointerdown", lfAt);
  $("lf-c").addEventListener("pointermove", lfAt);
  $("lf-c").addEventListener("keydown", (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!d) return;
    e.preventDefault();
    lfI = Math.max(0, Math.min($("lf-c").len - 1, $("lf-c").sel + d));
    drawLifts();
  });
  document.querySelectorAll("#tabs a").forEach((a) => a.onclick = (e) => {
    e.preventDefault();
    go(a.getAttribute("href").slice(1));
  });
  addEventListener("hashchange", () => {
    const v = location.hash.slice(1);
    if ((VW.includes(v) ? v : "today") !== document.body.dataset.v) {
      view(v);
      if (!wide.matches) scrollTo(0, 0);
    }
  });
  $("b-open").onclick = () => go("back");
  $("b-go").onclick = () => {
    if (goId) openRun(goId);
  };
  $("b-list").addEventListener("click", (e) => {
    const b = e.target.closest("[data-t]");
    if (b) openRun(b.dataset.t, { time: true });
  });
  document.addEventListener("click", (e) => {
    const d = e.target.closest(".demo");
    if (d) d.setAttribute("aria-pressed", d.getAttribute("aria-pressed") !== "true");
    if (e.target.closest('#ex a[href="#back"]')) {
      e.preventDefault();
      go("back");
    }
  });
  let brief = false;
  try {
    brief = localStorage.getItem("brief") === "1";
  } catch {
  }
  const setBrief = () => {
    $("b-list").className = brief ? "brief" : "";
    $("b-brief").textContent = brief ? "Show the steps" : "Hide the steps";
  };
  setBrief();
  $("b-brief").onclick = () => {
    brief = !brief;
    try {
      localStorage.setItem("brief", brief ? "1" : "0");
    } catch {
    }
    setBrief();
  };
  $("b-key").textContent = (still.matches ? "The drawings show each position in order." : "The drawings move the way you should. Tap one to pause it.") + " A green line marks where you should feel it.";
  $("b-list").addEventListener("change", (e) => {
    if (e.target.dataset.x) mark(e.target.dataset.x, e.target.checked);
  });
  const level = (l) => {
    if (!can()) {
      drawBack();
      return;
    }
    set = { ...set, lvl: l, lvlAt: today() };
    const s = set;
    drawToday();
    q = q.then(() => put("/settings", s, "Level set to " + LN[l] + "."));
  };
  $("b-lvl").onchange = (e) => level(+e.target.value);
  $("b-upb").onclick = () => level(Math.min(3, set.lvl + 1));
  $("w-add").onclick = async (e) => {
    const b = e.target.closest("[data-w]");
    if (!b) return;
    const p = "/lists/activities/" + nid();
    await put(p, { type: "walk", date: today(), min: +b.dataset.w, eff: 2, note: "", lifts: [], at: Date.now() }, b.dataset.w + "-minute walk logged.", () => put(p, null, "Walk removed."));
  };
  $("r-x").onclick = closeRun;
  $("r-a").onclick = () => {
    if (run.mode === "end") closeRun();
    else if (run.mode === "learn") {
      if (run.st) begin();
      else finish();
    } else if (run.on) pause();
    else {
      play();
      drawRun();
    }
  };
  $("r-b").onclick = () => {
    if (run.mode === "time") {
      run.left = 0;
      run.t = performance.now();
      beat();
    } else {
      const n = after(run.i);
      if (n) openRun(n);
      else closeRun();
    }
  };
  $("r-s").onclick = () => {
    if (run.mode === "learn") {
      if (reading) {
        reading = false;
        hush();
      } else read();
    } else {
      snd = SND[(SND.indexOf(snd) + 1) % SND.length];
      try {
        localStorage.setItem("sound", snd);
      } catch {
      }
      if (snd !== "voice") hush();
    }
    drawRun();
  };
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("pk").hidden) pkClose();
    else if (e.key === "Escape" && run) closeRun();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (run == null ? void 0 : run.on) pause();
      else if (reading) {
        reading = false;
        hush();
        drawRun();
      }
    } else if (run) awake(true);
  });
  $("a-eff").oninput = () => $("o-eff").textContent = $("a-eff").value;
  function stopEdit() {
    edit = null;
    $("af-h").textContent = "Log an activity";
    $("a-save").textContent = "Save activity";
    $("a-cancel").textContent = "Cancel";
    $("a-date").value = today();
    $("a-note").value = "";
  }
  $("a-cancel").onclick = afHide;
  $("af").addEventListener("submit", async (e) => {
    e.preventDefault();
    if ($("a-type").value === "+") {
      $("own").hidden = false;
      $("own-n").focus();
      say("Not saved yet. Name your activity first.");
      return;
    }
    const old = edit && acts.find((a) => a.id === edit), type = $("a-type").value, date = $("a-date").value;
    if (date > today()) {
      say("");
      $("a-date").setCustomValidity("Pick today or an earlier date");
      $("a-date").reportValidity();
      $("a-date").setCustomValidity("");
      return;
    }
    const id = edit || nid();
    $("a-save").disabled = true;
    if (await put("/lists/activities/" + id, { type, date, min: +$("a-min").value, eff: +$("a-eff").value, note: $("a-note").value.trim(), lifts: [], at: (old == null ? void 0 : old.at) || Date.now() }, "Activity saved.")) {
      afHide();
      go("log");
    } else $("a-save").textContent = "Not saved, try again";
    $("a-save").disabled = false;
  });
  $("hist").onclick = async (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const a = acts.find((a2) => a2.id === (b.dataset.e || b.dataset.d || b.dataset.r));
    if (!a) return;
    if (b.dataset.r) wkAgain(a);
    else if (b.dataset.e && isLift(a)) wkEdit(a);
    else if (b.dataset.e) {
      afOn = true;
      drawLog();
      edit = a.id;
      $("a-type").value = a.type;
      $("a-min").value = a.min;
      $("a-date").value = a.date;
      $("a-eff").value = a.eff;
      fillSlides();
      $("o-eff").textContent = a.eff;
      $("a-note").value = a.note || "";
      $("af-h").textContent = "Edit activity";
      $("a-save").textContent = "Save changes";
      $("a-cancel").textContent = "Cancel edit";
      $("af").scrollIntoView();
    } else {
      const { id, ...v } = a;
      if (await put("/lists/activities/" + id, null, "Deleted.", () => put("/lists/activities/" + id, v, "Restored.")) && edit === id) afHide();
    }
  };
  $("bk-out").onclick = async () => {
    const name = "training-log-" + today() + ".json", f = new File([JSON.stringify({ app: "training-log", v: 1, data: LOG.dump() })], name, { type: "application/json" });
    try {
      if (navigator.canShare && navigator.canShare({ files: [f] })) {
        await navigator.share({ files: [f] });
        return;
      }
    } catch (e) {
      if (e.name === "AbortError") return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(f);
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
  };
  $("bk-in").onclick = () => $("bk-f").click();
  $("bk-f").onchange = async () => {
    const f = $("bk-f").files[0];
    $("bk-f").value = "";
    if (!f) return;
    let b;
    try {
      b = JSON.parse(await f.text());
    } catch {
    }
    if (!b || b.app !== "training-log" || !b.data) {
      say("Not restored. That file isn't a backup from this app.");
      return;
    }
    const before = LOG.dump();
    try {
      await LOG.load(b.data);
      say("Backup restored: " + LOG.count(b.data) + " entries.", () => LOG.load(before));
    } catch {
      say("Not restored. Your phone may be out of storage.");
    }
  };
  $("more").onclick = () => {
    shown += 20;
    drawHist();
  };
  $("range").onchange = drawTrends;
  $("plan").addEventListener("change", () => {
    if (!can()) {
      drawPlan();
      return;
    }
    const w = {};
    for (const k in T) {
      const v = parseFloat($("w-" + k).value);
      w[k] = v >= 0 && v <= 3 ? v : wt(k);
    }
    set = { ...set, week: [0, 1, 2, 3, 4, 5, 6].map((i) => $("d" + i).value), trig: Object.keys(TR).filter((k) => $("t-" + k).checked), stop: +$("stop").value, w };
    const s = set;
    drawToday();
    drawHist();
    drawTrends();
    q = q.then(() => put("/settings", s, "Plan saved."));
  });
  const chartRO = new ResizeObserver(() => drawTrends());
  chartRO.observe($("range").parentElement);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && day !== today()) draw();
  });
  LOG.idle = () => !touched && !run && !edit && !afOn && $("pk").hidden && !/^(INPUT|SELECT)$/.test((document.activeElement || {}).tagName);
  const FI = ["pain", "sleep", "energy", "a-type", "a-min", "a-date", "a-eff", "a-note"];
  const start = (h) => {
    if (h && h.f && h.day === today()) {
      touched = h.touched;
      edit = h.edit;
      pick = h.pick || "";
      FI.forEach((i) => $(i).value = h.f[i]);
      $("leg").checked = h.leg;
      $("er").checked = h.er;
      $("s-pick").value = pick;
      $("o-eff").textContent = $("a-eff").value;
      if (edit) {
        $("af-h").textContent = "Edit activity";
        $("a-save").textContent = "Save changes";
        $("a-cancel").textContent = "Cancel edit";
        afOn = true;
      }
    }
    view(location.hash.slice(1) || (h == null ? void 0 : h.v));
    draw();
  };
  (_c = (_b = (_a = window.claude) == null ? void 0 : _a.hot) == null ? void 0 : _b.snapshot) == null ? void 0 : _c.call(_b, () => ({ v: document.body.dataset.v, day, touched, edit, pick, leg: $("leg").checked, er: $("er").checked, f: Object.fromEntries(FI.map((i) => [i, $(i).value])) }));
  ((_e = (_d = window.claude) == null ? void 0 : _d.hot) == null ? void 0 : _e.ready) ? window.claude.hot.ready(start) : start((_g = (_f = window.claude) == null ? void 0 : _f.hot) == null ? void 0 : _g.data);
  (async () => {
    var _a2;
    const fail = () => net("This browser is blocking storage, so nothing will save. Turn off Private Browsing, or open the app from its Home Screen icon.");
    const tm = setTimeout(() => {
      if (!ready) net("Still connecting to your log. You can use the app, but it can't save yet.");
    }, 1e4);
    try {
      if (!((_a2 = window.claude) == null ? void 0 : _a2.use)) throw 0;
      const u = await claude.use("user");
      db = await claude.use("db");
      const id = u && await u.id();
      if (!db || !id) throw 0;
      root = "data/users/" + id;
      const got = {};
      const seen = (k, s) => {
        var _a3;
        if (!((_a3 = s.metadata) == null ? void 0 : _a3.fromCache)) got[k] = 1;
        if (!ready && got.s && got.c && got.a) {
          ready = true;
          clearTimeout(tm);
          net("Saved only on this phone. Keep a backup now and then, under Plan.");
        }
        draw();
      };
      const err = () => {
        clearTimeout(tm);
        ready = false;
        fail();
      };
      db.doc(root + "/settings").onSnapshot((s) => {
        if (s.exists) {
          const d = s.data();
          set = { ...DEF, ...d };
        }
        seen("s", s);
      }, err);
      db.collection(root + "/lists/checkins").onSnapshot((s) => {
        cks = {};
        s.docs.forEach((d) => cks[d.id] = d.data());
        seen("c", s);
      }, err);
      db.collection(root + "/lists/activities").onSnapshot((s) => {
        acts = s.docs.map((d) => ({ ...d.data(), id: d.id })).sort(newest);
        seen("a", s);
      }, err);
    } catch (e) {
      clearTimeout(tm);
      fail();
    }
  })();
})();
(() => {
  const ua = navigator.userAgent, ios = /iP(hone|ad|od)/.test(ua) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1, box = document.getElementById("inst");
  box.hidden = !ios || navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
  if (!box.hidden) {
    // Safari moved this button in iOS 26 and again in iOS 27
    const v = +(/Version\/(\d+)/.exec(ua) || [])[1] || 0, K = (d, t) => '<span class="k"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>' + t + "</span>";
    const share = K("M12 15V3.5M8 7.2l4-3.9 4 3.9M8 10.5H5.5v10h13v-10H16", "Share"), add = K("M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4ZM12 8.5v7M8.5 12h7", "Add to Home Screen"), menu = '<b class="k" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h11"/></svg></b>', dots = '<b class="k" aria-hidden="true">•••</b>';
    const last = (v >= 26 ? "Leave <b>Open as Web App</b> on and tap <b>Add</b>. Then open" : "Tap <b>Add</b>, then open") + " <b>Training</b> from your Home Screen.", find = "Tap " + add + "<br>Not there? Tap <b>View More</b> or scroll down.";
    const S = v >= 27 ? ["Tap the three lines " + menu + " at the left end of the address bar.", "Tap " + share, find, last] : v === 26 ? ["Tap the three dots " + dots + " at the right end of the address bar.", "Tap " + share, find, last] : v ? ["Tap " + share + " at the bottom of the screen.", "Scroll down and tap " + add, last] : ["Open this page in <b>Safari</b>.", "Tap " + share + "<br>It may be behind " + menu + " or " + dots + " by the address bar.", find, last];
    document.getElementById("inst-s").innerHTML = S.map((t) => "<li>" + t + "</li>").join("");
    document.getElementById("inst-n").textContent = v >= 26 ? "No such button? If Share is already next to the address bar, start with that. If this page opened inside another app, open it in Safari first." : "If this page opened inside another app, open it in Safari first.";
  }
  if (!("serviceWorker" in navigator)) return;
  // a new version takes over by itself, once nothing is half-typed
  const sw = navigator.serviceWorker, had = !!sw.controller;
  let due = 0;
  const swap = () => {
    if (!LOG.idle()) return;
    clearInterval(due);
    location.reload();
  };
  sw.addEventListener("controllerchange", () => {
    if (!had || due) return;
    due = setInterval(swap, 4e3);
    swap();
  });
  addEventListener("load", () => sw.register("sw.js").then((r) => document.addEventListener("visibilitychange", () => {
    if (!document.hidden) r.update().catch(() => {
    });
  })).catch(() => {
  }));
})();
