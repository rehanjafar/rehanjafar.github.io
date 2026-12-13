function mini(host, id, win) {
  const frame = document.createElement('div');
  frame.style.cssText = 'width:100%;max-width:450px;margin:auto';
  host.replaceChildren(frame);
  const root = frame.attachShadow({mode:'open'});
  root.innerHTML = `<style>
    *{box-sizing:border-box}
    section{--ink:#42213f;--red:#ff816d;--milk:#fff7e7;background:var(--milk);
      color:var(--ink);font:600 14px/1.2 system-ui,sans-serif;border:2px solid;
      border-radius:20px;padding:10px;display:grid;gap:7px;grid-template-rows:32px 36px 140px}
    header{display:flex;align-items:center;gap:7px}
    strong{font-size:17px;letter-spacing:-.5px;flex:1}
    output{font-size:12px;border-radius:20px;background:#ffdfcd;padding:5px 9px}
    p{margin:0;align-self:center}
    main{display:grid;gap:6px;grid-auto-rows:1fr;grid-auto-columns:1fr}
    button{font:inherit;color:inherit;background:#fffdf6;border:1.5px solid;
      border-radius:12px;box-shadow:0 2px var(--ink);padding:0;min-width:0;
      cursor:pointer;touch-action:manipulation;transition:transform .12s,background .15s}
    header button{width:34px;height:31px;font-size:20px}
    button:active{transform:translateY(2px);box-shadow:none}
    button:focus-visible{outline:3px solid #14786d;outline-offset:1px}
    @media(hover:hover){button:hover{background:#ffd5bd;color:var(--ink)}}
    .hot{background:var(--red)}
    .dark,.scene{color:var(--milk);background:var(--ink)}
    .scene{grid-column:1/-1;display:grid;place-items:center;border-radius:14px;
      position:relative;overflow:hidden;font-size:18px}
    .court{display:flex;justify-content:space-around;background:linear-gradient(90deg,
      #61405b 33%,#fff7e7 33% 33.6%,#61405b 33.6% 66%,#fff7e7 66% 66.6%,#61405b 66.6%)}
    .court span{width:33%;text-align:center;font-size:24px}
    b{color:#ffe586}
    .big{font-size:22px}
    .sky{background:radial-gradient(circle,#ffffff59 1px,transparent 1.4px) 0 0/31px 25px,var(--ink)}
    i{position:absolute;left:var(--x);transform:translateX(-50%);font-style:normal;
      font-size:24px;transition:left .3s}
    .finish{height:100%;background:var(--ink);color:var(--milk);border-radius:15px;
      display:grid;place-content:center;text-align:center;font-size:20px}
    .finish b{font-size:33px}
    @media(prefers-reduced-motion:reduce){*{transition:none}}
  </style><section><header><strong></strong><output></output>
    <button type="button" aria-label="Restart game" title="Restart">↻</button></header>
    <p role="status"></p><main></main></section>`;
  const get = s => root.querySelector(s);
  const board = get('main'), reset = get('button');
  let done = false;
  function draw(title, score, hint, columns, rows = 'repeat(3,1fr)') {
    get('strong').textContent = title;
    get('output').textContent = score;
    get('p').textContent = hint;
    board.style.gridTemplateColumns = 'repeat(' + columns + ',1fr)';
    board.style.gridTemplateRows = rows;
    board.replaceChildren();
  }
  function key(label, action, style = '', name = label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.className = style;
    button.setAttribute('aria-label', name);
    button.onclick = () => {
      if (done || !host.contains(frame) || !board.contains(button)) return;
      const index = [...board.children].indexOf(button);
      const focused = root.activeElement === button;
      action();
      if (focused && !done) board.children[index]?.focus({preventScroll:true});
    };
    board.append(button);
  }
  function scene(html, style = '') {
    const panel = document.createElement('div');
    panel.className = 'scene ' + style;
    panel.innerHTML = html;
    board.append(panel);
  }
  function finish(message) {
    if (done) return;
    done = true;
    reset.hidden = true;
    get('output').textContent = '✓ Won';
    get('p').textContent = message;
    board.style.display = 'block';
    board.innerHTML = '<div class="finish"><b>✧ ★ ✧</b>Nicely played!</div>';
    win(message);
  }
  const random = n => Math.floor(Math.random() * n);
  function start() {
    if (done) return;
    let count = 0;
    if (id === 'tennis') {
      let lane = random(3);
      const sides = ['Left','Middle','Right'];
      function rally(note = '') {
        draw('Match point', count + ' / 5', note + 'Return the ball in its lane five times.', 3, '1fr 44px');
        scene(sides.map((s,i) => '<span>' + (i === lane ? '<b>🎾</b>' : '·') + '</span>').join(''), 'court');
        board.firstChild.setAttribute('aria-label','Ball on ' + sides[lane]);
        board.firstChild.setAttribute('role','img');
        sides.forEach((s,i) => key(s, () => {
          if (i !== lane) { count = 0; return rally('Miss! '); }
          if (++count === 5) return finish('Five clean returns!');
          lane = (lane + 1 + random(2)) % 3;
          rally();
        }, 'hot'));
      }
      rally();
    } else if (id === 'manhunt') {
      const target = random(9), clues = {};
      function hunt() {
        draw('Hide & seek', 'Tries ' + count, 'Find the hidden fox. Each arrow points toward it.', 3);
        for (let i = 0; i < 9; i++) {
          const x = Math.sign(target % 3 - i % 3);
          const y = Math.sign(Math.floor(target / 3) - Math.floor(i / 3));
          const direction = (y + 1) * 3 + x + 1;
          const name = ['up left','up','up right','left','','right','down left','down','down right'][direction];
          key(clues[i] || '🌿', () => {
            if (target === i) return finish('Fox found in ' + (count + 1) + '!');
            if (!clues[i]) count++;
            clues[i] = '↖↑↗←•→↙↓↘'[direction];
            hunt();
          }, clues[i] ? 'big hot' : 'big', 'Patch ' + (i+1) + (clues[i] ? ', go ' + name : ''));
        }
      }
      hunt();
    } else if (id === 'ipad') {
      const tiles = Array(9).fill(false);
      function flip(i) {
        tiles.forEach((_,j) => {
          if (Math.abs(i%3-j%3) + Math.abs(Math.floor(i/3)-Math.floor(j/3)) <= 1) tiles[j] = !tiles[j];
        });
      }
      [0,4,8].forEach(flip);
      function sleep() {
        draw('Sleep mode', count + ' taps', 'Turn all suns to moons. Taps flip a tile and its direct neighbors.', 3);
        tiles.forEach((on,i) => key(on ? '☀' : '☾', () => {
          flip(i); count++;
          if (!tiles.some(Boolean)) return finish('Screen asleep in ' + count + ' taps!');
          sleep();
        }, on ? 'hot big' : 'dark big', 'Tile ' + (i+1) + (on ? ', sun' : ', moon')));
      }
      sleep();
    } else if (id === 'pedot') {
      const bonds = [1,2,3,0,2,1];
      const shapes = ['━','╱','┃','╲'];
      function connect() {
        draw('PEDOT lab', bonds.filter(v => !v).length + ' / 6', 'Tap to rotate each link. Make a straight horizontal chain.', 6, '50px 1fr');
        scene('−　 · · ·　<b>Charge path</b>　 · · ·　+');
        bonds.forEach((v,i) => key(shapes[v], () => {
          bonds[i] = (v + 1) % 4;
          if (!bonds.some(Boolean)) return finish('Chain connected. Current flowing!');
          connect();
        }, v ? 'big' : 'big hot', 'Link ' + (i+1) + ', ' + ['horizontal','rising','vertical','falling'][v]));
      }
      connect();
    } else if (id === 'transit') {
      const stops = ['Park','Pier','Hill','Lake','Market','Home'];
      const routes = [[1,2],[0,3],[0,4],[1,4],[2,3,5],[4]];
      let at = 0;
      function ride() {
        draw('Last train', count + ' stops', 'Reach Home from Park in 3 stops. Pick the next station.', 3, '1fr 45px');
        scene('<div style="text-align:center;font-size:15px">Park — Pier — Lake<br>Park — Hill — Market — Home<br>Lake — Market</div><b>At ' + stops[at] + '</b>');
        routes[at].forEach(j => key(stops[j], () => {
          at = j; count++;
          if (at === 5) return finish('Home in three stops!');
          if (count === 3) {
            at = count = 0;
            ride();
            get('p').textContent = 'Out of stops! Back at Park. Try going via Hill.';
          } else ride();
        }, 'hot'));
      }
      ride();
    } else if (id === 'space') {
      let pos = 0;
      function dock() {
        draw('Orbital drift', pos + ' / 7', 'Dock exactly at 7. Stay between 0 and 10.', 2, '1fr 44px');
        scene('<i style="--x:64%;bottom:4px">🪐</i><i style="--x:' + (7+pos*8.2) + '%;top:10px">🚀</i>', 'sky');
        [-2,3].forEach(step => key(step < 0 ? '← Brake 2' : 'Boost 3 →', () => {
          if (pos + step < 0 || pos + step > 10) {
            get('p').textContent = 'Outside orbit! Try the other thruster. Aim for 7.';
            return;
          }
          pos += step;
          if (pos === 7) return finish('Docked at station 7!');
          dock();
        }, step > 0 ? 'hot' : ''));
      }
      dock();
    }
  }
  reset.onclick = start;
  start();
}
