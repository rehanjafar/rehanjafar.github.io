/* Fixed-stage scene transport. Works with native links and controls; JS only
   enhances a #experience with direct chapter panels .scene[data-scene].
   Integration: [data-go="next|prev|0|scene-name"], [data-scene-status].
   Per-scene CSS: --local -1..1; --enter 0..1; --exit 0..1; --opacity 0..1.
   #experience: --timeline, --progress, --hero-zoom, --look-x/y and
   --pointer-x/y, plus data-current-scene. Applies no transform to artwork. */
(() => {
  'use strict';
  const boot = () => {
    const stage = document.querySelector('#experience');
    if (!stage || stage.dataset.motionReady === 'true') return;
    const scenes = [...stage.querySelectorAll('.scene[data-scene]')];
    if (!scenes.length) return;
    const last = scenes.length - 1;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const nav = [...document.querySelectorAll('[data-go]')];
    const status = document.querySelector('[data-scene-status]');
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const unit = v => clamp(v, 0, 1);
    const smooth = v => { const x = unit(v); return x * x * (3 - 2 * x); };
    const format = n => String(Math.round(n * 10000) / 10000);
    const fixed = document.documentElement;
    fixed.classList.add('motion-enabled');
    if (!stage.hasAttribute('tabindex')) stage.tabIndex = -1;
    stage.dataset.motionReady = 'true';
    const keys = scenes.map(s => s.dataset.scene);
    const indexOf = v => {
      if (v == null) return -1;
      const n = keys.indexOf(v);
      return n !== -1 ? n : (/^\d+$/.test(v) && Number(v) <= last ? Number(v) : -1);
    };
    let active = -1, position = 0, target = 0, tx = 0, ty = 0, px = 0, py = 0;
    let frame = 0, lastTime = 0, renderedPos = NaN, renderedX = NaN, renderedY = NaN;
    let drag = null, gesture = null, clampUntil = 0;
    const ignored = e => !!(e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented ||
      e.target instanceof Element && e.target.closest('input,textarea,select,[contenteditable="true"],[role="slider"],[data-native-scroll],dialog[open]'));
    // Do not hide an element while keyboard focus is still inside it.
    const focusStage = () => { try { stage.focus({preventScroll:true}); } catch { stage.focus(); } };
    function activate(i) {
      if (active === i) return;
      const prior = active;
      if (prior >= 0 && scenes[prior].contains(document.activeElement)) focusStage();
      active = i; stage.dataset.currentScene = keys[i]; stage.dataset.sceneIndex = String(i);
      scenes.forEach((s,k) => {
        const current = k === i;
        s.inert = !current;
        s.setAttribute('aria-hidden', String(!current));
        s.toggleAttribute('data-active', current);
        s.classList.toggle('is-active', current);
      });
      nav.forEach(a => {
        const to = indexOf(a.dataset.go);
        if (to < 0) return;
        if (to === i) a.setAttribute('aria-current', 'step');
        else a.removeAttribute('aria-current');
      });
      if (status) {
        status.textContent = scenes[i].dataset.title || scenes[i].dataset.label ||
          scenes[i].getAttribute('aria-label') || keys[i];
      }
      stage.dispatchEvent(new CustomEvent('studio:chapter', {bubbles:true, detail:{index:i,name:keys[i],previous:prior}}));
    }
    function render(force=false) {
      if (force || position !== renderedPos) {
        const base = Math.min(last, Math.floor(position)), incoming = Math.min(last,base+1);
        const f = unit(position-base);
        // The first shot remains intact while pushing into the laptop. Only
        // at the glass do we dissolve to the paragraph on its display.
        // The physical laptop copy has already reached viewport size by .90.
        // Do not dissolve two text layers over each other (which creates a
        // doubled paragraph). Desktop swaps the optical layer after alignment;
        // portrait uses a short dissolve, but only one copy is visible.
        const portrait = stage.clientWidth < stage.clientHeight;
        const mix = base===0 ? (portrait ? smooth((f-.72)/.24) : (f>=.94 ? 1 : 0)) : smooth((f-(base===1?.64:.16))/(base===1?.31:.65));
        stage.style.setProperty('--portal-text',base===0 && (!portrait || mix<.5) ? '1':'0');
        stage.style.setProperty('--passage-text',base!==0 || mix>=.5 ? '1':'0');
        const portal = scenes[0].querySelector('.portal');
        // Zoom through the physical glass, not past it: choose the smallest
        // scale that covers the viewport. On portrait screens the display
        // still fills horizontally before the responsive passage takes over.
        const ratioW = portal?.offsetWidth ? stage.clientWidth / portal.offsetWidth : 4.6;
        const ratioH = portal?.offsetHeight ? stage.clientHeight / portal.offsetHeight : 4.6;
        const zoomLimit = clamp(stage.clientWidth < stage.clientHeight ? Math.min(ratioH,ratioW*1.45) : Math.max(ratioW,ratioH)*1.012,2,6.5);
        stage.style.setProperty('--hero-zoom-end',format(zoomLimit));
        const zoom = reduce.matches ? 1 : Math.exp(Math.log(zoomLimit) * smooth(unit(position/.90)));
        stage.style.setProperty('--hero-zoom', format(zoom));
        stage.style.setProperty('--timeline', format(position));
        stage.style.setProperty('--ink',format(reduce.matches?1:unit((position-1)/.55)));
        stage.style.setProperty('--progress', format(last ? position/last : 0));
        for (let i=0; i<scenes.length; i++) {
          const scene = scenes[i], local = clamp(position-i,-1,1);
          let alpha = i===base ? 1-mix : i===incoming ? mix : 0;
          if (base===incoming && i===base) alpha=1;
          scene.style.setProperty('--local',format(local));
          scene.style.setProperty('--exit',format(unit(local)));
          scene.style.setProperty('--enter',format(unit(1+local)));
          scene.style.setProperty('--opacity',format(alpha));
          scene.style.visibility = alpha<.0001 ? 'hidden' : 'visible';
        }
        activate(mix < .5 ? base : incoming);
        renderedPos=position;
      }
      if (force || px!==renderedX || py!==renderedY) {
        const x=format(px),y=format(py);
        stage.style.setProperty('--look-x',x); stage.style.setProperty('--look-y',y);
        stage.style.setProperty('--pointer-x',x); stage.style.setProperty('--pointer-y',y);
        renderedX=px; renderedY=py;
      }
      stage.dispatchEvent(new CustomEvent('studio:frame', {bubbles:true, detail:{position,index:active,lookX:px,lookY:py,reduced:reduce.matches}}));
    }
    function tick(time) {
      frame=0;
      const dt=clamp(lastTime ? time-lastTime : 16.7,1,64); lastTime=time;
      const a=reduce.matches ? 1 : 1-Math.exp(-dt/(drag ? 25 : 90));
      const b=reduce.matches ? 1 : 1-Math.exp(-dt/65);
      position += (target-position)*a; px+=(tx-px)*b; py+=(ty-py)*b;
      if (Math.abs(position-target)<.00035) position=target;
      if (Math.abs(px-tx)<.001) px=tx; if (Math.abs(py-ty)<.001) py=ty;
      render();
      if (position!==target || px!==tx || py!==ty) request(); else lastTime=0;
    }
    function request(){ if (!frame && !document.hidden) frame=requestAnimationFrame(tick); }
    const resetWheel=()=>{gesture=null;clampUntil=0;};
    function go(index) {
      if (index < 0 || !Number.isFinite(index)) return;
      target=clamp(index,0,last); drag=null; resetWheel();
      // Consume the tail of the current physical gesture after click/key jumps.
      clampUntil=performance.now()+240;
      if(reduce.matches) {position=target;render();} else request();
    }
    function adjacent(dir) {
      // A second key or click during travel advances from the destination.
      return clamp(dir>0 ? Math.floor(target+.008)+1 : Math.ceil(target-.008)-1,0,last);
    }
    nav.forEach(a=>a.addEventListener('click',e=>{
      const val=a.dataset.go, n=val==='next'?adjacent(1):val==='prev'?adjacent(-1):indexOf(val);
      if(n>=0) { e.preventDefault(); go(n); }
    }));
    const viewport=()=>Math.max(260, stage.clientHeight || innerHeight || 700);
    const wheelBudget=()=>clamp(viewport()*.84,470,820);
    function wheel(e) {
      // Preserve browser zoom (including precision-trackpad pinch) and native controls.
      if(ignored(e)||Math.abs(e.deltaY)<.05||Math.abs(e.deltaX)>Math.abs(e.deltaY)*1.4) return;
      e.preventDefault();
      const t=performance.now(), dir=Math.sign(e.deltaY);
      if(t<clampUntil) return;
      const unitPx=e.deltaMode===1?18:e.deltaMode===2?viewport():1;
      const delta=clamp(e.deltaY*unitPx/wheelBudget(),-.42,.42);
      if(!gesture || t-gesture.time>155 || dir!==gesture.dir) {
        gesture={dir, time:t, edge:adjacent(dir)};
      }
      // One physical flick can finish a chapter, never skip readable chapters.
      // On an opposite-direction change the new edge is immediately available.
      gesture.time=t;
      target = dir>0 ? Math.min(gesture.edge,target+delta) : Math.max(gesture.edge,target+delta);
      target=clamp(target,0,last); request();
    }
    window.addEventListener('wheel',wheel,{passive:false});
    const xy=(x,y)=>{if(reduce.matches) return;const r=stage.getBoundingClientRect();
      tx=clamp((x-r.left)/Math.max(1,r.width)*2-1,-1,1);
      ty=clamp((y-r.top)/Math.max(1,r.height)*2-1,-1,1); request();};
    window.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')xy(e.clientX,e.clientY);},{passive:true});
    document.documentElement.addEventListener('pointerleave',()=>{if(!drag){tx=ty=0;request();}});
    function touchStart(e){
      if(ignored(e)||e.touches.length!==1||e.target.closest?.('button,a,[data-no-gesture]')) { drag=null; return; }
      const t=e.touches[0];resetWheel();target=position;
      drag={id:t.identifier,x:t.clientX,y:t.clientY,start:position,axis:null};
      xy(t.clientX,t.clientY);
    }
    function touchMove(e) {
      if(!drag||e.touches.length!==1) {drag=null;return;}
      const t=e.touches[0];if(t.identifier!==drag.id){drag=null;return;}
      const dx=t.clientX-drag.x,dy=drag.y-t.clientY;
      xy(t.clientX,t.clientY);
      if(!drag.axis && Math.max(Math.abs(dx),Math.abs(dy))>5) drag.axis=Math.abs(dy)>=Math.abs(dx)*.8?'y':'x';
      if(drag.axis!=='y')return;
      if(e.cancelable)e.preventDefault();
      const lower=Math.max(0,Math.ceil(drag.start-.008)-1),upper=Math.min(last,Math.floor(drag.start+.008)+1);
      target=clamp(drag.start+dy/clamp(viewport()*.60,260,510),lower,upper);
      // Touch follows the finger 1:1 in timeline space rather than accumulating
      // after lift. Smoothing is reserved for pointer gaze and wheel devices.
      position=target;render();request();
    }
    function touchEnd(e){if(!drag)return;
      if(e.touches.length && [...e.touches].some(t=>t.identifier===drag.id))return;
      drag=null;tx=ty=0;request();}
    stage.addEventListener('touchstart',touchStart,{passive:true});
    stage.addEventListener('touchmove',touchMove,{passive:false});
    stage.addEventListener('touchend',touchEnd,{passive:true});
    stage.addEventListener('touchcancel',()=>{drag=null;tx=ty=0;request();},{passive:true});
    window.addEventListener('keydown',e=>{
      if(ignored(e)||e.shiftKey&&e.key!==' ')return;
      const k=e.key;
      if(k===' '&&e.target instanceof Element&&e.target.closest('button,a,summary,[role="button"]'))return;
      const to=k==='Home'?0:k==='End'?last:['ArrowDown','ArrowRight','PageDown'].includes(k)?adjacent(1):
        ['ArrowUp','ArrowLeft','PageUp'].includes(k)?adjacent(-1):k===' '?adjacent(e.shiftKey?-1:1):-1;
      if(to>=0){e.preventDefault();if(!e.repeat)go(to);}
    });
    function suspend(){
      drag=null;resetWheel();tx=ty=0;lastTime=0;if(frame){cancelAnimationFrame(frame);frame=0;}
    }
    addEventListener('blur',()=>{suspend();request();});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();else request();});
    window.addEventListener('resize',()=>{drag=null;resetWheel();render(true);request();},{passive:true});
    reduce.addEventListener('change',()=>{tx=ty=px=py=0;position=target;render(true);request();});
    // Optional public, bounded transport for specialised scene controls.
    stage.studioTransport=Object.freeze({go:(v)=>go(typeof v==='number'?v:indexOf(v)),next:()=>go(adjacent(1)),previous:()=>go(adjacent(-1)),get position(){return position;}});
    render(true);
  };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
